"""
Clean dataset by removing corrupted/bad images
"""
import os
import shutil
from PIL import Image

DATASET_PATH = "dataset"
BAD_IMAGES_PATH = "bad_images"

print("="*60)
print("DATASET CLEANING")
print("="*60)

# Get list of bad image filenames
bad_images = set()
if os.path.exists(BAD_IMAGES_PATH):
    for filename in os.listdir(BAD_IMAGES_PATH):
        bad_images.add(filename)
    print(f"\n📋 Found {len(bad_images)} bad images to remove")

# Scan dataset and remove bad images
removed_count = 0
corrupted_count = 0

for class_name in os.listdir(DATASET_PATH):
    class_path = os.path.join(DATASET_PATH, class_name)
    
    if not os.path.isdir(class_path):
        continue
    
    print(f"\n🔍 Checking: {class_name}")
    
    for filename in os.listdir(class_path):
        file_path = os.path.join(class_path, filename)
        
        # Remove if in bad images list
        if filename in bad_images:
            try:
                os.remove(file_path)
                removed_count += 1
                print(f"  ❌ Removed bad image: {filename}")
            except Exception as e:
                print(f"  ⚠️  Error removing {filename}: {e}")
        
        # Check if image is corrupted
        else:
            try:
                img = Image.open(file_path)
                img.verify()  # Verify it's a valid image
                img.close()
            except Exception as e:
                print(f"  ❌ Corrupted image: {filename}")
                try:
                    os.remove(file_path)
                    corrupted_count += 1
                except:
                    pass

print("\n" + "="*60)
print("CLEANING COMPLETE")
print("="*60)
print(f"✅ Removed {removed_count} bad images")
print(f"✅ Removed {corrupted_count} corrupted images")
print(f"✅ Total cleaned: {removed_count + corrupted_count}")
print("\nDataset is now ready for training!")
