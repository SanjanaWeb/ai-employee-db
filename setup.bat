@echo off
echo ========================================
echo AI-Powered Employee Database Setup
echo ========================================
echo.

echo [1/3] Setting up Backend...
cd backend
echo Creating virtual environment...
python -m venv venv
call venv\Scripts\activate
echo Installing Python dependencies...
pip install -r requirements.txt
echo Backend setup complete!
echo.

echo [2/3] Setting up Frontend...
cd ..\frontend
echo Installing Node dependencies...
call npm install
echo Frontend setup complete!
echo.

echo [3/3] Setup Complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Update backend\.env with your MongoDB URI
echo 2. Run backend: cd backend ^&^& venv\Scripts\activate ^&^& python app.py
echo 3. Run frontend: cd frontend ^&^& npm run dev
echo.
echo See QUICKSTART.md for detailed instructions
echo ========================================
pause
