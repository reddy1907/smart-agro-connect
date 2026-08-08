"""
Fast dataset cleaning - only remove known bad images
"""
import os

DATASET_PATH = "dataset"
BAD_IMAGES_PATH = "bad_images"

print("="*60)
print("FAST DATASET CLEANING")
print("="*60)

# Get list of bad image filenames
bad_images = {}
if os.path.exists(BAD_IMAGES_PATH):
    for filename in os.listdir(BAD_IMAGES_PATH):
        # Parse class name from filename (e.g., "Maize healthy__healthy189_.jpg")
        parts = filename.split("__")
        if len(parts) >= 2:
            class_name = parts[0]
            if class_name not in bad_images:
                bad_images[class_name] = []
            bad_images[class_name].append(filename)

print(f"\n📋 Found {sum(len(v) for v in bad_images.values())} bad images")

# Remove bad images
removed_count = 0

for class_name, filenames in bad_images.items():
    class_path = os.path.join(DATASET_PATH, class_name)
    
    if not os.path.exists(class_path):
        print(f"⚠️  Class folder not found: {class_name}")
        continue
    
    print(f"\n🔍 Cleaning: {class_name} ({len(filenames)} bad images)")
    
    for filename in filenames:
        # Try different possible filenames
        possible_paths = [
            os.path.join(class_path, filename),
            os.path.join(class_path, filename.split("__")[1]) if "__" in filename else None
        ]
        
        for file_path in possible_paths:
            if file_path and os.path.exists(file_path):
                try:
                    os.remove(file_path)
                    removed_count += 1
                    print(f"  ❌ Removed: {os.path.basename(file_path)}")
                    break
                except Exception as e:
                    print(f"  ⚠️  Error: {e}")

print("\n" + "="*60)
print(f"✅ Removed {removed_count} bad images")
print("✅ Dataset cleaned!")
print("="*60)
