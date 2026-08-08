"""
Test script to diagnose model predictions
"""
import tensorflow as tf
import numpy as np
import json
import os
from PIL import Image

# Load model and classes
MODEL_PATH = "static/model/plant_disease_model.keras"
CLASSES_PATH = "static/model/classes.json"

model = tf.keras.models.load_model(MODEL_PATH)
with open(CLASSES_PATH, "r") as f:
    CLASS_NAMES = json.load(f)

print("Model loaded successfully")
print(f"Number of classes: {len(CLASS_NAMES)}")
print("\nModel summary:")
model.summary()

# Test with a sample image
def test_image(image_path):
    """Test prediction on a single image"""
    img = Image.open(image_path).convert("RGB")
    img = img.resize((128, 128))
    
    img_array = np.array(img, dtype=np.float32)
    img_array /= 255.0
    img_array = np.expand_dims(img_array, axis=0)
    
    preds = model.predict(img_array, verbose=0)
    probs = preds[0]
    
    # Get top 5 predictions
    top_5_indices = np.argsort(probs)[-5:][::-1]
    
    print(f"\n{'='*60}")
    print(f"Testing: {os.path.basename(image_path)}")
    print(f"{'='*60}")
    print("\nTop 5 predictions:")
    for i, idx in enumerate(top_5_indices, 1):
        print(f"{i}. {CLASS_NAMES[idx]}: {probs[idx]*100:.2f}%")
    
    return CLASS_NAMES[top_5_indices[0]], probs[top_5_indices[0]] * 100

# Test with images from each class
print("\n" + "="*60)
print("TESTING MODEL WITH SAMPLE IMAGES")
print("="*60)

dataset_path = "dataset"
test_classes = [
    "Tomato septoria leaf spot",
    "Tomato healthy",
    "Maize leaf blight",
    "Cashew anthracnose"
]

for class_name in test_classes:
    class_path = os.path.join(dataset_path, class_name)
    if os.path.exists(class_path):
        images = [f for f in os.listdir(class_path) if f.endswith(('.jpg', '.png', '.jpeg'))]
        if images:
            test_img = os.path.join(class_path, images[0])
            print(f"\nExpected: {class_name}")
            predicted, confidence = test_image(test_img)
            
            if predicted == class_name:
                print(f"✅ CORRECT")
            else:
                print(f"❌ WRONG - Predicted: {predicted}")
