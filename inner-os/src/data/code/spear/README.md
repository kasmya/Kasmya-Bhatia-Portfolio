# SPEAR

**Seizure Prediction via EEG Analysis and Recognition.** A team project, November 2025.

[Watch the demo](/inner-os/videos/spear-demo.mp4)

## The problem

Epileptic seizures can be spotted in EEG brain-wave recordings, but reading those signals by hand is slow and takes a trained specialist. We wanted to see how well machine learning could flag a seizure from a single short EEG window.

## What it does

SPEAR takes a one-second window of EEG data (178 readings) and predicts whether it shows seizure activity, along with how confident it is. A small Flask web app lets you paste in a recording and get a prediction back instantly.

## How it works

We trained and compared six models on 11,500 labelled EEG recordings: Random Forest, Naive Bayes, K-Nearest Neighbours, a neural network, a linear SVM and logistic regression. Each was scored on accuracy, precision, recall, F1 and ROC AUC on a held-out test set.

Random Forest came out on top with **97% accuracy** and a **0.997 ROC AUC**, so that model powers the web app.

## What's in this folder

- `pipeline.py` trains every model, compares them and saves the charts and results.
- `app.py` is the Flask web app that serves live predictions from the Random Forest.
