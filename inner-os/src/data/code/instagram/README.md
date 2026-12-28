# Instagram Creators Platform

**Engagement analytics for Meta Digital Creators.** February 2024.

## The problem

What actually makes a post take off? Creators get endless advice about hashtags, caption length and posting times, but very little of it is backed by data.

## What it does

It takes a creator's exported Instagram data, cleans it, and tests which features of a post are linked to high engagement.

## How it works

1. **Cleaning.** Raw Instagram JSON exports are turned into a tidy table, one row per post and reel, with engagement numbers and features like caption length, hashtag count, content type (transformations, recipes, workouts) and whether a reel was a trial reel.
2. **Exploring.** Charts of the audience (age, gender, location, most active days) and of the posts themselves: top performers, caption habits, and the most common hours and days for posting.
3. **Modelling.** Posts are labelled high-view (100K+ plays), then statistical tests (Mann-Whitney U, t-tests, chi-squared), clustering, PCA, logistic regression and a random forest look for what separates them.

The strongest signal: **shares per view**. Posts that people send to friends are the ones that go on to get the most views.

## What's in this folder

- `make_post_cleandata.py` cleans the raw export into a table of posts.
- `EDA_cleandata.py` explores the cleaned data with charts.
- `analyze_cleandata.py` runs the statistical tests and models.

The creator's personal Instagram data isn't included here, only the code.
