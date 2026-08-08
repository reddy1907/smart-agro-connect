# Plant Disease Detection Model - Training Guide

## Problem Identified
The current model has poor accuracy and is confusing different diseases:
- Tomato septoria leaf spot → incorrectly predicting as Tomato leaf blight (64.55%)
- Maize leaf blight → incorrectly predicting as Maize streak virus (45.83%)
- Cashew anthracnose → incorrectly predicting as Tomato leaf blight (60.64%)

## Solutions Implemented

### 1. Dataset Cleaning
Remove bad/corrupted images that may be affecting training quality.

### 2. Improved Model Architecture
- Added BatchNormalization layers for better training stability
- Increased model depth with 4 convolutional blocks
- Added more dropout layers to prevent overfitting
- Better optimizer configuration with learning rate scheduling

### 3. Enhanced Data Augmentation
- Rotation, shifting, zooming, flipping
- Better generalization to handle various image conditions

## Step-by-Step Training Instructions

### Step 1: Clean the Dataset (IMPORTANT!)
```bash
cd ml-models
python clean_dataset.py
```
This removes 94 bad images that could corrupt training.

### Step 2: Choose Training Mode

#### Option A: Quick Training (10 epochs, ~30-60 minutes)
```bash
python train_quick.py
```
Good for testing if the model architecture works.

#### Option B: Full Training (30 epochs, ~2-3 hours)
```bash
python train_model.py
```
Recommended for best accuracy.

### Step 3: Test the Model
```bash
python test_model.py
```
This will show predictions on sample images from each class.

### Step 4: Restart Flask Server
```bash
python app.py
```

### Step 5: Test in Web Interface
Upload test images and verify predictions are now correct.

## Expected Results After Retraining

- **Validation Accuracy**: Should be >85% (currently much lower)
- **Top-3 Accuracy**: Should be >95%
- **Correct Disease Classification**: Tomato septoria leaf spot should be correctly identified

## Training Progress Indicators

During training, you'll see:
- `val_accuracy`: Validation accuracy (should increase)
- `val_loss`: Validation loss (should decrease)
- `Epoch X/Y`: Current progress

The best model is automatically saved when validation accuracy improves.

## Troubleshooting

### If training is too slow:
- Reduce BATCH_SIZE in the training script (e.g., from 32 to 16)
- Use `train_quick.py` instead of `train_model.py`

### If you run out of memory:
- Reduce BATCH_SIZE to 16 or 8
- Close other applications

### If accuracy is still low after training:
- Run training for more epochs
- Check if dataset is balanced (all classes have similar number of images)
- Verify bad images were removed

## Files Created

- `train_model.py` - Full training script (30 epochs)
- `train_quick.py` - Quick training script (10 epochs)
- `clean_dataset.py` - Dataset cleaning script
- `test_model.py` - Model testing script
- `README_TRAINING.md` - This file

## Next Steps

1. **Clean dataset**: `python clean_dataset.py`
2. **Train model**: `python train_quick.py` (or `train_model.py`)
3. **Test model**: `python test_model.py`
4. **Deploy**: Restart Flask server and test in web interface

Good luck with training! 🚀
