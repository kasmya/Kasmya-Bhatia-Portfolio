print(f"{'>'*70}")
import torch
import torch.nn as nn
from torchvision import transforms, models
from torch.utils.data import Dataset, DataLoader, random_split, WeightedRandomSampler
from PIL import Image
import pandas as pd
import os
import numpy as np
from pathlib import Path
from sklearn.metrics import roc_auc_score, classification_report

# data and parameter setup ---->
# point these at your own train/ and test/ folders
DATA_DIR = './train'
TEST_DIR = './test'
CSV_FILE = os.path.join(DATA_DIR, 'data.csv')
BATCH_SIZE = 32  # worked on 8gb vram for me
EPOCHS = 40
LEARNING_RATE = 0.0001
VALIDATION_SPLIT = 0.2  # 5f
IMG_SIZE = 384  # enhance resolution? (idk if it works actually)
SEED = 42
torch.manual_seed(SEED)
np.random.seed(SEED)
if torch.cuda.is_available():
    torch.cuda.manual_seed(SEED)

device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
print(f"Running on: {device}")
#-----



class KilnDataset(Dataset):
    def __init__(self, csv_file, img_dir, transform=None):
        self.data = pd.read_csv(csv_file)
        self.img_dir = img_dir
        self.transform = transform

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx):
        img_name = self.data.iloc[idx]['index'] + '.png'
        img_path = os.path.join(self.img_dir, img_name)
        image = Image.open(img_path).convert('RGB')
        label = int(self.data.iloc[idx]['label'])

        if self.transform:
            image = self.transform(image)

        return image, label

# add variation 
train_transforms = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),

    # angle variation
    transforms.RandomRotation(180),
    transforms.RandomHorizontalFlip(p=0.5),
    transforms.RandomVerticalFlip(p=0.5),
    transforms.RandomAffine(degrees=0, translate=(0.1, 0.1), scale=(0.9, 1.1), shear=10),

    # light variation
    transforms.ColorJitter(brightness=0.4, contrast=0.4, saturation=0.3, hue=0.1),

    # crop variation
    transforms.RandomResizedCrop(IMG_SIZE, scale=(0.85, 1.0)),

    # try greyscale
    transforms.RandomGrayscale(p=0.1),

    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

val_transforms = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])
#<----



# Data ---->
df = pd.read_csv(CSV_FILE)
total_size = len(df)
val_size = int(total_size * VALIDATION_SPLIT)
train_size = total_size - val_size

print(f"\n{'-'*60}")
print(f"Data")
print(f"Images: {total_size}")
print(f"Training: {train_size}, Validation: {val_size}")
print(f"\nclass distribution:")
class_counts = df['label'].value_counts().sort_index()
print(class_counts)
for cls in [0, 1]:
    print(f"  Class {cls}: {class_counts[cls]/len(df)*100:.1f}%")

# fix class imbalance ^^ i mean in case distibution shows imbalance: correct using weights
class_weights = torch.FloatTensor([1.0 / class_counts[i] for i in range(len(class_counts))])
class_weights = class_weights / class_weights.sum() * len(class_weights)
print(f"\nClass weights: {class_weights.numpy()}")

# create new datasets
full_dataset = KilnDataset(CSV_FILE, DATA_DIR, transform=None)

# use stratified sampling split
train_indices, val_indices = random_split(
    range(total_size),
    [train_size, val_size],
    generator=torch.Generator().manual_seed(SEED)
)

train_dataset_full = KilnDataset(CSV_FILE, DATA_DIR, transform=train_transforms)
val_dataset_full = KilnDataset(CSV_FILE, DATA_DIR, transform=val_transforms)

train_dataset = torch.utils.data.Subset(train_dataset_full, train_indices.indices)
val_dataset = torch.utils.data.Subset(val_dataset_full, val_indices.indices)

# apply weights calculated earlier for imbalance
train_labels = [df.iloc[i]['label'] for i in train_indices.indices]
sample_weights = [class_weights[label] for label in train_labels]
sampler = WeightedRandomSampler(sample_weights, len(sample_weights), replacement=True)

train_loader = DataLoader(train_dataset, batch_size=BATCH_SIZE, sampler=sampler, num_workers=0)
val_loader = DataLoader(val_dataset, batch_size=BATCH_SIZE, shuffle=False, num_workers=0)
#<----



# model spec ---->
print(f"\n{'-'*60}")
print("Building Meowdel...")


model = models.resnet50(pretrained=True)

for param in model.parameters():
    param.requires_grad = False # stop early for features like edges and texture

for param in model.layer4.parameters():
    param.requires_grad = True

num_features = model.fc.in_features
model.fc = nn.Sequential(
    nn.Dropout(0.5),
    nn.Linear(num_features, 512),
    nn.ReLU(),
    nn.BatchNorm1d(512),
    nn.Dropout(0.4),
    nn.Linear(512, 128),
    nn.ReLU(),
    nn.BatchNorm1d(128),
    nn.Dropout(0.3),
    nn.Linear(128, 2)
)

model = model.to(device)

# account for class imbalance weight
criterion = nn.CrossEntropyLoss(weight=class_weights.to(device))
optimizer = torch.optim.AdamW(model.parameters(), lr=LEARNING_RATE, weight_decay=0.01)

# Learning rate scheduler - reduce LR when val AUC see no improvment
scheduler = torch.optim.lr_scheduler.ReduceLROnPlateau(
    optimizer, mode='max', factor=0.5, patience=5, verbose=True, min_lr=1e-7
)

# train
print(f"\n{'-'*60}")
print("Starting Training...")


best_val_auc = 0.0
best_val_acc = 0.0
patience_counter = 0
early_stop_patience = 15

for epoch in range(EPOCHS):
    # trainig...
    model.train()
    train_loss = 0.0
    train_correct = 0
    train_probs = []
    train_labels_list = []

    for images, labels in train_loader:
        images, labels = images.to(device), labels.to(device)

        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()

        torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)

        optimizer.step()

        train_loss += loss.item()
        _, predicted = torch.max(outputs, 1)
        train_correct += (predicted == labels).sum().item()

        # save probabilities for AUC 
        probs = torch.softmax(outputs, dim=1)[:, 1].detach().cpu().numpy()
        train_probs.extend(probs)
        train_labels_list.extend(labels.cpu().numpy())

    train_acc = 100 * train_correct / len(train_dataset)
    train_auc = roc_auc_score(train_labels_list, train_probs)

    # Validation...
    model.eval()
    val_loss = 0.0
    val_correct = 0
    val_probs = []
    val_labels_list = []

    with torch.no_grad():
        for images, labels in val_loader:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            loss = criterion(outputs, labels)

            val_loss += loss.item()
            _, predicted = torch.max(outputs, 1)
            val_correct += (predicted == labels).sum().item()

            probs = torch.softmax(outputs, dim=1)[:, 1].cpu().numpy()
            val_probs.extend(probs)
            val_labels_list.extend(labels.cpu().numpy())

    val_acc = 100 * val_correct / len(val_dataset)
    val_auc = roc_auc_score(val_labels_list, val_probs)

    # adjust learning rate based on val AUC
    scheduler.step(val_auc)

    # metric result
    print(f"Epoch [{epoch+1}/{EPOCHS}]")
    print(f"  Train - Loss: {train_loss/len(train_loader):.4f}, Acc: {train_acc:.2f}%, AUC: {train_auc:.4f}")
    print(f"  Val   - Loss: {val_loss/len(val_loader):.4f}, Acc: {val_acc:.2f}%, AUC: {val_auc:.4f}")

    # save best model and update the prev saved ones if new one better
    if val_auc > best_val_auc:
        best_val_auc = val_auc
        best_val_acc = val_acc
        patience_counter = 0
        torch.save({
            'epoch': epoch,
            'model_state_dict': model.state_dict(),
            'optimizer_state_dict': optimizer.state_dict(),
            'val_auc': val_auc,
            'val_acc': val_acc,
        }, 'best_kiln_model_v3.pth')
        print(f"  new best model saved with (AUC: {val_auc:.4f}, Acc: {val_acc:.2f}%)")
    else:
        patience_counter += 1
        print(f"  Patience: {patience_counter}/{early_stop_patience}")

    print()

    if patience_counter >= early_stop_patience:
        print(f"Early stopping triggered after {epoch+1} epochs")
        break

print(f"\n{'='*60}")
print("Training Complete!")
print(f"Best validation AUC: {best_val_auc:.4f}")
print(f"Best validation Accuracy: {best_val_acc:.2f}%")

# final validation
print(f"\n{'='*60}")
print("Final run on validation data")
checkpoint = torch.load('best_kiln_model_v3.pth')
model.load_state_dict(checkpoint['model_state_dict'])
model.eval()

val_probs = []
val_labels_list = []
val_preds = []

with torch.no_grad():
    for images, labels in val_loader:
        images = images.to(device)
        outputs = model(images)
        probs = torch.softmax(outputs, dim=1)[:, 1].cpu().numpy()
        _, predicted = torch.max(outputs, 1)

        val_probs.extend(probs)
        val_labels_list.extend(labels.numpy())
        val_preds.extend(predicted.cpu().numpy())

print("\nClassification detials:")
print(classification_report(val_labels_list, val_preds, target_names=['Not Kiln (0)', 'Kiln (1)']))
print(f"Final AUC: {roc_auc_score(val_labels_list, val_probs):.4f}")
#<---



# predict test set-->
if Path(TEST_DIR).exists():
    print(f"\n{'='*60}")
    print("Test prediction...")

    test_images = sorted([f for f in os.listdir(TEST_DIR) if f.endswith('.png')])
    print(f"{len(test_images)} test images")

    predictions = []

    with torch.no_grad():
        for i, img_name in enumerate(test_images):
            img_path = os.path.join(TEST_DIR, img_name)
            image = Image.open(img_path).convert('RGB')
            image_tensor = val_transforms(image).unsqueeze(0).to(device)

            output = model(image_tensor)
            probabilities = torch.softmax(output, dim=1)
            predicted_prob = probabilities[0, 1].item()

            # omit the .png
            index = img_name.replace('.png', '')

            predictions.append({
                'index': index,
                'score': predicted_prob
            })

            if (i + 1) % 100 == 0:
                print(f"  Processed {i + 1}/{len(test_images)} images...")

    # Save 
    df_pred = pd.DataFrame(predictions)
    df_pred.to_csv("submission3.csv", index=False)

    print(f"\nPredictions saved")
    print(f"  images: {len(predictions)}")
    print(f"\nscore stats:")
    print(f"  Mean: {df_pred['score'].mean():.4f}")
    print(f"  Std:  {df_pred['score'].std():.4f}")
    print(f"  Min:  {df_pred['score'].min():.4f}")
    print(f"  Max:  {df_pred['score'].max():.4f}")
    print(f"\nsample rows:")
    print(df_pred.head(10))
else:
    print(f"\n[WARNING] directory not found: {TEST_DIR}")


print("I think it's doneeee dude")
print(f"{'<'*70}")