# 🚀 Quick Start - Fix Model Predictions

## Current Problem
Your model is giving **wrong predictions**:
- Tomato septoria leaf spot → Predicting as "Tomato leaf blight" ❌
- Model accuracy is very poor

## Solution: Retrain the Model

### Option 1: Quick Training (Recommended to start)
**Time**: 30-60 minutes  
**Accuracy**: Good enough for testing

```bash
cd ml-models
python train_quick.py
```

### Option 2: Full Training (Best accuracy)
**Time**: 2-3 hours  
**Accuracy**: Best possible

```bash
cd ml-models
python train_model.py
```

## What to Expect During Training

You'll see output like this:
```
Epoch 1/10
████████████████ 1234/1234 - loss: 2.5 - accuracy: 0.45 - val_accuracy: 0.52
Epoch 2/10
████████████████ 1234/1234 - loss: 1.8 - accuracy: 0.62 - val_accuracy: 0.68
...
```

**Good signs:**
- ✅ `accuracy` increasing (0.45 → 0.62 → 0.75...)
- ✅ `val_accuracy` increasing
- ✅ `loss` decreasing

**Target:** `val_accuracy` should reach **0.85+** (85%+)

## After Training

### 1. Test the model:
```bash
python test_model.py
```

This shows predictions on sample images. You should see:
```
Expected: Tomato septoria leaf spot
Top prediction: Tomato septoria leaf spot: 95.23% ✅
```

### 2. Restart Flask server:
```bash
python app.py
```

### 3. Test in web browser:
- Go to http://localhost:5001/api/health (should show "healthy")
- Go to your web app
- Upload a tomato septoria leaf spot image
- Should now predict correctly! 🎉

## Troubleshooting

### "Out of memory" error:
Edit the training script and change:
```python
BATCH_SIZE = 32  # Change to 16 or 8
```

### Training too slow:
- Use `train_quick.py` instead of `train_model.py`
- Close other applications
- Be patient - it's worth the wait!

### Still getting wrong predictions:
- Train for more epochs (edit EPOCHS in the script)
- Make sure Flask server was restarted after training
- Check that the model file was updated (check file timestamp)

## Files You Need

All created for you:
- ✅ `train_quick.py` - Quick training (10 epochs)
- ✅ `train_model.py` - Full training (30 epochs)
- ✅ `test_model.py` - Test predictions
- ✅ `clean_dataset.py` - Clean bad images (optional)

## Ready to Start?

Just run:
```bash
cd ml-models
python train_quick.py
```

Then grab a coffee ☕ and wait 30-60 minutes!
