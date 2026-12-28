# ============================
# WINNER MODEL (PRE-GAME) — SAVE PREDICTIONS
# ============================

# setwd("~/Desktop/Esports")  # <-- OPTIONAL: set your working dir

suppressPackageStartupMessages({
  library(dplyr)
  library(tidyr)
  library(lubridate)
  library(data.table)
  library(pROC)   # AUC for dev check
  # library(glmnet)      # (optional)
  # library(randomForest) # (optional)
  # library(gbm)          # (optional)
})

set.seed(42)

# ---- Hyperparams for rolling stats / Elo ----
WIN_PLAYER  <- 20    # per-player rolling window
WIN_LEAGUE  <- 30    # league × side rolling window
WIN_TEAM    <- 20    # team rolling window
ELO_K       <- 24L
ELO_START   <- 1500

# ---------------------------
# 1) LOAD TRAIN (player rows)
# ---------------------------
train <- read.csv("train.csv") %>% mutate(date = ymd(date))
stopifnot(all(c("gid","pid","tid","side","lid","date","k","d","a","gpm","dpm","result") %in% names(train)))
setDT(train)
setkey(train, pid, date, gid)

# ---------------------------------------------
# 2) PLAYER ROLLING (PRE-GAME; shift keeps them pre-match)
# ---------------------------------------------
train[, `:=`(
  k_mean_b     = shift(frollmean(k,   WIN_PLAYER, align="right", na.rm=TRUE)),
  d_mean_b     = shift(frollmean(d,   WIN_PLAYER, align="right", na.rm=TRUE)),
  a_mean_b     = shift(frollmean(a,   WIN_PLAYER, align="right", na.rm=TRUE)),
  gpm_mean_b   = shift(frollmean(gpm, WIN_PLAYER, align="right", na.rm=TRUE)),
  dpm_mean_b   = shift(frollmean(dpm, WIN_PLAYER, align="right", na.rm=TRUE)),
  wr_b         = shift(frollmean(result, WIN_PLAYER, align="right", na.rm=TRUE)),
  games_before = shift(seq_len(.N))
), by = pid]

for (col in c("k_mean_b","d_mean_b","a_mean_b","gpm_mean_b","dpm_mean_b")) {
  train[is.na(get(col)), (col) := 0]
}
train[is.na(wr_b), wr_b := 0.5]
train[is.na(games_before), games_before := 0L]

# ---------------------------------------------
# 3) TEAM PRE-GAME AGGREGATES (1 row per gid×side)
# ---------------------------------------------
team_pre <- train[, .(
  p_games = sum(as.integer(games_before), na.rm=TRUE),
  p_k     = mean(k_mean_b,   na.rm=TRUE),
  p_d     = mean(d_mean_b,   na.rm=TRUE),
  p_a     = mean(a_mean_b,   na.rm=TRUE),
  p_gpm   = mean(gpm_mean_b, na.rm=TRUE),
  p_dpm   = mean(dpm_mean_b, na.rm=TRUE),
  p_wr    = mean(wr_b,       na.rm=TRUE),
  result  = first(result)  # 0/1 outcome for this side
), by = .(gid, tid, side, lid, date)]

# 3a) league×side historical winrate (pre-game)
setkey(team_pre, lid, side, date, gid)
team_pre[, l_side_wr_b := shift(frollmean(result, WIN_LEAGUE, align="right", na.rm=TRUE)),
         by = .(lid, side)]
team_pre[is.na(l_side_wr_b), l_side_wr_b := 0.5]

# 3b) team historical winrate (pre-game)
setkey(team_pre, tid, date, gid)
team_pre[, t_wr_b := shift(frollmean(result, WIN_TEAM, align="right", na.rm=TRUE)), by = tid]
team_pre[is.na(t_wr_b), t_wr_b := 0.5]

# ---------------------------------------------
# 4) ELO (per-league, pre-game rating stored; then updated)
# ---------------------------------------------
games_tmp  <- team_pre[, .(gid, lid, date, side, tid, result)]
games_wide <- dcast(games_tmp, gid + lid + date ~ side, value.var = c("tid","result"))
setnames(games_wide, c("tid_Blue","tid_Red","result_Blue","result_Red"),
         c("tid_Blue","tid_Red","res_Blue","res_Red"))
setorder(games_wide, lid, date, gid)

# init ratings
elo <- unique(rbind(
  games_wide[, .(lid, tid = tid_Red)],
  games_wide[, .(lid, tid = tid_Blue)]
))
elo[, rating := ELO_START]
setkey(elo, lid, tid)

# compute/store pre-game Elo, then update sequentially
games_wide[, `:=`(elo_Red = NA_real_, elo_Blue = NA_real_)]
for (i in seq_len(nrow(games_wide))) {
  L  <- games_wide$lid[i]; tR <- games_wide$tid_Red[i]; tB <- games_wide$tid_Blue[i]
  rR <- elo[.(L, tR), rating]; if (is.na(rR)) rR <- ELO_START
  rB <- elo[.(L, tB), rating]; if (is.na(rB)) rB <- ELO_START
  games_wide$elo_Red[i]  <- rR
  games_wide$elo_Blue[i] <- rB
  expR <- 1/(1 + 10^((rB - rR)/400))
  sR   <- games_wide$res_Red[i] * 1.0
  sB   <- 1 - sR
  elo[.(L, tR), rating := rR + ELO_K * (sR - expR)]
  elo[.(L, tB), rating := rB + ELO_K * (sB - (1 - expR))]
}

# long Elo to merge back to team_pre
elo_long <- melt(
  games_wide[, .(gid, lid, date, tid_Red, tid_Blue, elo_Red, elo_Blue)],
  id.vars = c("gid","lid","date"),
  measure.vars = list(tid = c("tid_Red","tid_Blue"), elo = c("elo_Red","elo_Blue")),
  variable.name = "side_idx"
)
elo_long[, side := c("Red","Blue")[side_idx]]
elo_long <- elo_long[, .(gid, lid, date, side, tid, t_elo_b = elo)]

team_pre <- merge(team_pre, elo_long,
                  by = c("gid","lid","date","side","tid"), all.x = TRUE)
team_pre[is.na(t_elo_b), t_elo_b := ELO_START]

# ---------------------------------------------
# 5) GAME-LEVEL (wide) + DIFF FEATURES for TRAIN
# ---------------------------------------------
game_pre <- as.data.frame(team_pre) %>%
  select(gid, lid, date, side, tid, result,
         p_games, p_k, p_d, p_a, p_gpm, p_dpm,
         p_wr, l_side_wr_b, t_wr_b, t_elo_b) %>%
  tidyr::pivot_wider(
    id_cols   = c(gid, lid, date),
    names_from = side,
    values_from = c(tid, result, p_games, p_k, p_d, p_a, p_gpm, p_dpm,
                    p_wr, l_side_wr_b, t_wr_b, t_elo_b),
    names_sep = "_"
  ) %>%
  mutate(
    winner_Red       = result_Red,  # label
    diff_t_elo       = t_elo_b_Red     - t_elo_b_Blue,
    diff_p_wr        = p_wr_Red        - p_wr_Blue,
    diff_p_gpm       = p_gpm_Red       - p_gpm_Blue,
    diff_p_dpm       = p_dpm_Red       - p_dpm_Blue,
    diff_p_k         = p_k_Red         - p_k_Blue,
    diff_p_d         = p_d_Red         - p_d_Blue,
    diff_p_a         = p_a_Red         - p_a_Blue,
    diff_l_side_wr_b = l_side_wr_b_Red - l_side_wr_b_Blue,
    diff_t_wr_b      = t_wr_b_Red      - t_wr_b_Blue,
    diff_p_games     = p_games_Red     - p_games_Blue
  ) %>%
  tidyr::drop_na()

feat_names <- grep("^diff_", names(game_pre), value = TRUE)
# ---------------------------------------------
# 6) DEV AUC (≤2021 → 2022) — try multiple models
# ---------------------------------------------
suppressPackageStartupMessages({
  library(pROC)
  ok_glmnet <- requireNamespace("glmnet", quietly = TRUE)
  ok_ranger <- requireNamespace("ranger", quietly = TRUE)   # faster RF
  ok_gbm    <- requireNamespace("gbm", quietly = TRUE)
  ok_xgb    <- requireNamespace("xgboost", quietly = TRUE)
})

# Split: train <= 2021, valid == 2022
train_df <- game_pre %>%
  dplyr::filter(lubridate::year(date) <= 2021) %>%
  dplyr::select(gid, date, winner_Red, dplyr::all_of(feat_names))

valid_df <- game_pre %>%
  dplyr::filter(lubridate::year(date) == 2022) %>%
  dplyr::select(gid, date, winner_Red, dplyr::all_of(feat_names))

# Matrices for ML libs
x_tr <- as.matrix(train_df[, feat_names])
y_tr <- as.numeric(train_df$winner_Red)
x_va <- as.matrix(valid_df[, feat_names])
y_va <- as.numeric(valid_df$winner_Red)

# Utility: safe AUC
auc_of <- function(y_true, y_prob) {
  pROC::auc(pROC::roc(y_true, y_prob, quiet = TRUE)) |> as.numeric()
}

preds <- list()
aucs  <- list()

# 1) Logistic (all diffs)
m_logit <- glm(winner_Red ~ ., data = train_df[, c("winner_Red", feat_names)], family = "binomial")
p_logit <- predict(m_logit, newdata = valid_df[, feat_names, drop = FALSE], type = "response")
preds$logit <- p_logit
aucs$logit  <- auc_of(y_va, p_logit)

# 2) Elo-only baseline (single feature)
if ("diff_t_elo" %in% feat_names) {
  m_elo <- glm(winner_Red ~ diff_t_elo, data = train_df[, c("winner_Red","diff_t_elo")], family = "binomial")
  p_elo <- predict(m_elo, newdata = valid_df[, "diff_t_elo", drop = FALSE], type = "response")
  preds$elo_only <- p_elo
  aucs$elo_only  <- auc_of(y_va, p_elo)
}

# 3) Mean WR-only baseline (another simple feature if present)
if ("diff_p_wr" %in% feat_names) {
  m_wr <- glm(winner_Red ~ diff_p_wr, data = train_df[, c("winner_Red","diff_p_wr")], family = "binomial")
  p_wr <- predict(m_wr, newdata = valid_df[, "diff_p_wr", drop = FALSE], type = "response")
  preds$wr_only <- p_wr
  aucs$wr_only  <- auc_of(y_va, p_wr)
}

# 4) L2-regularized (Ridge) via glmnet
if (ok_glmnet) {
  set.seed(42)
  cv_ridge <- glmnet::cv.glmnet(x_tr, y_tr, family = "binomial", alpha = 0, nfolds = 5)
  p_ridge  <- as.numeric(predict(cv_ridge, newx = x_va, s = "lambda.min", type = "response"))
  preds$ridge <- p_ridge
  aucs$ridge  <- auc_of(y_va, p_ridge)
  
  # 5) L1-regularized (Lasso)
  set.seed(42)
  cv_lasso <- glmnet::cv.glmnet(x_tr, y_tr, family = "binomial", alpha = 1, nfolds = 5)
  p_lasso  <- as.numeric(predict(cv_lasso, newx = x_va, s = "lambda.min", type = "response"))
  preds$lasso <- p_lasso
  aucs$lasso  <- auc_of(y_va, p_lasso)
  
  # 6) Elastic Net (alpha = 0.5)
  set.seed(42)
  cv_en <- glmnet::cv.glmnet(x_tr, y_tr, family = "binomial", alpha = 0.5, nfolds = 5)
  p_en  <- as.numeric(predict(cv_en, newx = x_va, s = "lambda.min", type = "response"))
  preds$elastic_net <- p_en
  aucs$elastic_net  <- auc_of(y_va, p_en)
}

# 7) Random Forest (ranger)
if (ok_ranger) {
  set.seed(42)
  m_rf <- ranger::ranger(
    dependent.variable.name = "winner_Red",
    data     = data.frame(winner_Red = factor(y_tr), train_df[, feat_names, drop = FALSE]),
    num.trees = 800,
    mtry       = max(1, floor(sqrt(ncol(x_tr)))),
    min.node.size = 5,
    probability   = TRUE,
    classification = TRUE,
    seed = 42
  )
  p_rf <- predict(m_rf, data = valid_df[, feat_names, drop = FALSE])$predictions[, "1"]
  preds$rf <- p_rf
  aucs$rf  <- auc_of(y_va, p_rf)
}

# 8) Gradient Boosted Trees (gbm)
if (ok_gbm) {
  set.seed(42)
  m_gbm <- gbm::gbm(
    formula = winner_Red ~ .,
    data    = data.frame(winner_Red = y_tr, train_df[, feat_names, drop = FALSE]),
    distribution = "bernoulli",
    n.trees = 3000,
    interaction.depth = 3,
    shrinkage = 0.01,
    bag.fraction = 0.8,
    n.minobsinnode = 10,
    verbose = FALSE
  )
  best_iter <- gbm::gbm.perf(m_gbm, method = "OOB", plot.it = FALSE)
  p_gbm <- predict(m_gbm, newdata = valid_df[, feat_names, drop = FALSE], n.trees = best_iter, type = "response")
  preds$gbm <- as.numeric(p_gbm)
  aucs$gbm  <- auc_of(y_va, preds$gbm)
}

# 9) XGBoost (tree booster)
if (ok_xgb) {
  set.seed(42)
  dtr <- xgboost::xgb.DMatrix(data = x_tr, label = y_tr)
  dva <- xgboost::xgb.DMatrix(data = x_va, label = y_va)
  
  params <- list(
    objective = "binary:logistic",
    eval_metric = "auc",
    max_depth = 4,
    eta = 0.05,
    subsample = 0.8,
    colsample_bytree = 0.8,
    min_child_weight = 5,
    lambda = 1.0,
    alpha  = 0.0
  )
  
  m_xgb <- xgboost::xgb.train(
    params = params,
    data   = dtr,
    nrounds = 1000,
    watchlist = list(train = dtr),
    verbose = 0,
    early_stopping_rounds = 50
  )
  
  p_xgb <- as.numeric(predict(m_xgb, newdata = dva))
  preds$xgb <- p_xgb
  aucs$xgb  <- auc_of(y_va, p_xgb)
}

# 10) Dumb baseline (constant 0.5)
preds$coinflip <- rep(0.5, length(y_va))
aucs$coinflip  <- auc_of(y_va, preds$coinflip)

# ---- Report AUCs (sorted) ----
auc_tbl <- data.frame(
  Model = names(aucs),
  AUC   = round(unlist(aucs), 6),
  row.names = NULL
) %>% dplyr::arrange(dplyr::desc(AUC))

print(auc_tbl)

# ---- Save predictions (ridge only) ----
meta <- valid_df[, c("gid","date")]
if ("ridge" %in% names(preds)) {
  out <- cbind(meta, prob = preds$ridge)
  write.csv(out, "preds_2022_ridge.csv", row.names = FALSE)
}

# Also save the leaderboard table
write.csv(auc_tbl, "model_auc_2022.csv", row.names = FALSE)

# ============================
# PART 2 — BUILD 2023 SUBMISSION (RIDGE MODEL)
# ============================

# 0) Safety checks
stopifnot(exists("cv_ridge"))
stopifnot(exists("feat_names"))
stopifnot(exists("elo_long"), exists("team_pre"), exists("train"))
Xte <- read.csv("Xte.csv") %>% mutate(date = lubridate::ymd(date))
n_te <- nrow(Xte)

# ---- Snapshots from training (through 2022)
elo_snapshot <- elo_long[, .SD[.N], by = .(lid, tid)]        # last team Elo per league
setnames(elo_snapshot, "t_elo_b", "elo_last")

twr_snapshot <- team_pre[, .SD[.N], by = .(tid)]
twr_snapshot <- twr_snapshot[, .(tid, t_wr_b_last = t_wr_b)]

lside_wr_snapshot <- team_pre[, .SD[.N], by = .(lid, side)]
lside_wr_snapshot <- lside_wr_snapshot[, .(lid, side, l_side_wr_b_last = l_side_wr_b)]

# Per-player last rolling means (used for team aggregates & kills)
player_summ <- train[, .(
  k_mean_b   = last(na.omit(k_mean_b)),
  d_mean_b   = last(na.omit(d_mean_b)),
  a_mean_b   = last(na.omit(a_mean_b)),
  gpm_mean_b = last(na.omit(gpm_mean_b)),
  dpm_mean_b = last(na.omit(dpm_mean_b)),
  wr_b       = last(na.omit(wr_b))
), by = pid]

# Global fallbacks
global_k_mean  <- mean(train$k,  na.rm = TRUE)
global_d_mean  <- mean(train$d,  na.rm = TRUE)
global_a_mean  <- mean(train$a,  na.rm = TRUE)
global_gpm     <- mean(train$gpm,na.rm = TRUE)
global_dpm     <- mean(train$dpm,na.rm = TRUE)

# ---- Helpers
get_side_agg <- function(row, side) {
  lid <- row[["lid"]]
  tid <- row[[paste0("tid_", side)]]
  
  # pull 5 pids for this side
  pid_cols <- paste0("pid", 1:5, "_", side)
  pids_chr <- as.character(unlist(row[, ..pid_cols]))
  pids <- suppressWarnings(as.integer(pids_chr))
  
  # look up player means
  pm <- data.table(pid = pids)
  pm <- merge(pm, player_summ, by = "pid", all.x = TRUE)
  
  # fill NAs with globals
  for (col in c("k_mean_b","d_mean_b","a_mean_b","gpm_mean_b","dpm_mean_b")) {
    if (col == "k_mean_b") pm[is.na(k_mean_b), k_mean_b := global_k_mean] else
      if (col == "d_mean_b") pm[is.na(d_mean_b), d_mean_b := global_d_mean] else
        if (col == "a_mean_b") pm[is.na(a_mean_b), a_mean_b := global_a_mean] else
          if (col == "gpm_mean_b") pm[is.na(gpm_mean_b), gpm_mean_b := global_gpm] else
            if (col == "dpm_mean_b") pm[is.na(dpm_mean_b), dpm_mean_b := global_dpm]
  }
  pm[is.na(wr_b), wr_b := 0.5]
  
  # aggregate to team pre-game stats (like team_pre)
  agg <- pm[, .(
    p_games = 0L,  # unknown for 2023; baseline 0
    p_k     = mean(k_mean_b),
    p_d     = mean(d_mean_b),
    p_a     = mean(a_mean_b),
    p_gpm   = mean(gpm_mean_b),
    p_dpm   = mean(dpm_mean_b),
    p_wr    = mean(wr_b)
  )]
  
  # (do this once somewhere above, after you build the snapshots)
  setkey(elo_snapshot, lid, tid)
  setkey(twr_snapshot, tid)
  setkey(lside_wr_snapshot, lid, side)
  
  # --- inside get_side_agg(), replace the three blocks with:
  elo_val <- elo_snapshot[.(lid, tid), on = .(lid, tid), mult = "last"]$elo_last
  if (length(elo_val) == 0L || is.na(elo_val[1])) elo_val <- ELO_START else elo_val <- elo_val[1]
  
  t_wr_last <- twr_snapshot[.(tid), on = .(tid), mult = "last"]$t_wr_b_last
  if (length(t_wr_last) == 0L || is.na(t_wr_last[1])) t_wr_last <- 0.5 else t_wr_last <- t_wr_last[1]
  
  lside_wr_last <- lside_wr_snapshot[.(lid, side), on = .(lid, side), mult = "last"]$l_side_wr_b_last
  if (length(lside_wr_last) == 0L || is.na(lside_wr_last[1])) lside_wr_last <- 0.5 else lside_wr_last <- lside_wr_last[1]
  
  
  cbind(
    data.table(lid = lid, tid = tid, side = side,
               t_elo_b = elo_val, t_wr_b = t_wr_last, l_side_wr_b = lside_wr_last),
    agg
  )
}

# ---- Build both sides for every 2023 row → wide game frame with diffs
test_sides <- rbindlist(lapply(seq_len(n_te), function(i) {
  row <- as.data.table(Xte[i,])
  rbind(get_side_agg(row, "Red"),
        get_side_agg(row, "Blue"))
}), fill = TRUE)

game_te_2023 <- as.data.frame(test_sides) %>%
  mutate(gid = rep(Xte$gid, each = 2),
         date = rep(Xte$date, each = 2)) %>%
  select(gid, lid, date, side, tid, p_games, p_k, p_d, p_a, p_gpm, p_dpm, p_wr, l_side_wr_b, t_wr_b, t_elo_b) %>%
  tidyr::pivot_wider(
    id_cols = c(gid, lid, date),
    names_from = side,
    values_from = c(tid, p_games, p_k, p_d, p_a, p_gpm, p_dpm, p_wr, l_side_wr_b, t_wr_b, t_elo_b),
    names_sep = "_"
  ) %>%
  mutate(
    diff_t_elo       = t_elo_b_Red     - t_elo_b_Blue,
    diff_p_wr        = p_wr_Red        - p_wr_Blue,
    diff_p_gpm       = p_gpm_Red       - p_gpm_Blue,
    diff_p_dpm       = p_dpm_Red       - p_dpm_Blue,
    diff_p_k         = p_k_Red         - p_k_Blue,
    diff_p_d         = p_d_Red         - p_d_Blue,
    diff_p_a         = p_a_Red         - p_a_Blue,
    diff_l_side_wr_b = l_side_wr_b_Red - l_side_wr_b_Blue,
    diff_t_wr_b      = t_wr_b_Red      - t_wr_b_Blue,
    diff_p_games     = p_games_Red     - p_games_Blue
  )

# ---- Score ridge on 2023 features (length == nrow(Xte))
x_te <- as.matrix(game_te_2023[, feat_names])
p_win_red <- as.numeric(predict(cv_ridge, newx = x_te, s = "lambda.min", type = "response"))
stopifnot(length(p_win_red) == n_te)  # sanity

# ---- Kills per player: use per-player rolling means as predictions
get_k5 <- function(row, side) {
  pid_cols <- paste0("pid", 1:5, "_", side)
  pids <- suppressWarnings(as.integer(unlist(row[, ..pid_cols])))
  pm <- data.table(pid = pids)
  pm <- merge(pm, player_summ[, .(pid, k_mean_b)], by = "pid", all.x = TRUE)
  pm[is.na(k_mean_b), k_mean_b := global_k_mean]
  as.numeric(pm$k_mean_b)
}
k_red  <- t(sapply(seq_len(n_te), function(i) get_k5(as.data.table(Xte[i,]), "Red")))
k_blue <- t(sapply(seq_len(n_te), function(i) get_k5(as.data.table(Xte[i,]), "Blue")))
colnames(k_red)  <- paste0("k", 1:5, "_Red")
colnames(k_blue) <- paste0("k", 1:5, "_Blue")

# ---- Game length: league mean fallback
league_gl_mean <- train[, .(gl_mean = mean(gamelength, na.rm=TRUE)), by = lid]
global_gl_mean <- mean(train$gamelength, na.rm=TRUE)
gl_pred <- league_gl_mean[.(Xte$lid), on="lid"]$gl_mean
gl_pred[is.na(gl_pred)] <- global_gl_mean

# ---- Assemble submission (ALL vectors length n_te)
submit <- data.frame(
  gid = Xte$gid,
  winner_Red = p_win_red,
  k1_Red = k_red[,1], k2_Red = k_red[,2], k3_Red = k_red[,3], k4_Red = k_red[,4], k5_Red = k_red[,5],
  k1_Blue = k_blue[,1], k2_Blue = k_blue[,2], k3_Blue = k_blue[,3], k4_Blue = k_blue[,4], k5_Blue = k_blue[,5],
  gamelength = as.numeric(gl_pred),
  check.names = FALSE
)

write.csv(submit, "submission_2023_ridge_baseline.csv", row.names = FALSE)
cat("✅ Wrote submission_2023_ridge_baseline.csv with", nrow(submit), "rows.\n")
