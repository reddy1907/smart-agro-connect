#!/usr/bin/env python3
"""
Test script for ML Disease Detection Service
"""
import requests
import json
import os
from PIL import Image

def test_health_check():
    """Test if ML service is running"""
    try:
        response = requests.get("http://localhost:5001/api/health", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print("✅ Health Check Passed")
            print(f"   Status: {data.get('status')}")
            print(f"   Model Loaded: {data.get('model_loaded')}")
            print(f"   Classes Count: {data.get('classes_count')}")
            return True
        else:
            print(f"❌ Health Check Failed: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Connection Error: ML service not running on port 5001")
        return False
    except Exception as e:
        print(f"❌ Health Check Error: {e}")
        return False

def test_prediction():
    """Test prediction with a sample image"""
    # Look for test images in uploads folder
    uploads_dir = "uploads"
    if not os.path.exists(uploads_dir):
        print("❌ No uploads folder found for testing")
        return False
    
    # Find first image file
    test_image = None
    for file in os.listdir(uploads_dir):
        if file.lower().endswith(('.jpg', '.jpeg', '.png')):
            test_image = os.path.join(uploads_dir, file)
            break
    
    if not test_image:
        print("❌ No test images found in uploads folder")
        return False
    
    print(f"🧪 Testing prediction with: {test_image}")
    
    try:
        with open(test_image, 'rb') as f:
            files = {'image': f}
            response = requests.post(
                "http://localhost:5001/api/predict", 
                files=files, 
                timeout=30
            )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Prediction Test Passed")
            print(f"   Disease: {data.get('disease', 'Unknown')}")
            print(f"   Confidence: {data.get('confidence_score', 0)}%")
            if data.get('error'):
                print(f"   Warning: {data.get('error')}")
            return True
        else:
            print(f"❌ Prediction Test Failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Prediction Test Error: {e}")
        return False

def main():
    print("🔬 Testing ML Disease Detection Service")
    print("=" * 50)
    
    # Test 1: Health Check
    print("\n1. Testing Health Check...")
    health_ok = test_health_check()
    
    if not health_ok:
        print("\n❌ Service not running. Please start with: python app.py")
        return
    
    # Test 2: Prediction
    print("\n2. Testing Prediction...")
    prediction_ok = test_prediction()
    
    # Summary
    print("\n" + "=" * 50)
    if health_ok and prediction_ok:
        print("🎉 All tests passed! ML service is working correctly.")
    else:
        print("⚠️  Some tests failed. Check the errors above.")

if __name__ == "__main__":
    main()