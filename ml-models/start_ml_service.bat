@echo off
echo Starting ML Disease Detection Service...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://python.org
    pause
    exit /b 1
)

REM Check if virtual environment exists
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install requirements
echo Installing requirements...
pip install -r requirements.txt

REM Check if model files exist
if not exist "static\model\plant_disease_model.keras" (
    echo ERROR: Model file not found at static\model\plant_disease_model.keras
    echo Please ensure your trained model is in the correct location
    pause
    exit /b 1
)

if not exist "static\model\classes.json" (
    echo ERROR: Classes file not found at static\model\classes.json
    echo Please ensure your classes.json file is in the correct location
    pause
    exit /b 1
)

REM Start the ML service
echo.
echo ========================================
echo ML Disease Detection Service Starting
echo ========================================
echo Service will run on: http://localhost:5001
echo Health check: http://localhost:5001/api/health
echo Prediction endpoint: http://localhost:5001/api/predict
echo.
echo Press Ctrl+C to stop the service
echo ========================================
echo.

python app.py