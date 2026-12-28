# Esports Match Prediction

**1st place winner, SFU master's ML competition.** November 2025.

## The problem

Predict the results of 2023 professional League of Legends matches before they happen: who wins, how many kills, and how long the game lasts.

## What it does

Using only what's known before a match starts, it builds a picture of each team's form and estimates their chance of winning.

## How it works

The training data covered **41,333 games** from 2018 to 2022. This script engineers pre-game features:

- **Elo ratings** for every team, updated game by game
- **rolling stats** for each player, team and league over their recent games
- **differences** between the two sides, so the model compares the matchup directly

It then benchmarks nine approaches (ridge, elastic net, LASSO, logistic regression, gradient boosting, XGBoost, random forest, plus Elo-only and win-rate-only baselines) on a held-out 2022 season. Ridge came out on top at **0.715 AUC**, well above the 0.5 of a coin flip.

## What's in this folder

- `pregame.R` builds the pre-game features, compares the models and saves winner predictions.
