# Brick Kiln Detection

**1st place winner, SFU master's ML competition.** December 2025.

## The problem

Brick kilns are one of the top sources of air pollution in Bangladesh, and air pollution is one of the country's leading causes of death. Bangladesh has asked for polluting fixed-chimney kilns to be replaced with cleaner zigzag kilns, but first you have to find out which is which.

## What it does

Given a satellite photo of a kiln, the model predicts how likely it is to be a cleaner zigzag kiln rather than a polluting fixed-chimney one.

## How it works

We had 1,617 labelled satellite photos (64% zigzag), and the model was scored on AUC over 724 unseen test photos.

This script fine-tunes a pretrained **ResNet-50**. The biggest gains came from how the images were prepared:

- normalizing colour and brightness so every photo is comparable
- training at a higher 384px resolution to keep fine detail
- heavy augmentation (rotations, flips, crops, colour and lighting changes) so the model handles any angle or weather
- class weighting and balanced sampling to deal with the imbalanced labels

That feature engineering took our score from **56.9% to 97.8% AUC**. The team's final 5-fold EfficientNetV2-S ensemble reached **99.95% AUC** and first place.

## What's in this folder

- `train_model.py` trains the ResNet-50, tracks validation AUC and writes predictions for the test photos.
