@echo off
echo ========================================
echo Starting AQUASYNERGY Landing Page
echo ========================================
echo.

cd frontend2\AQUASYNERGY-landing

echo Installing dependencies...
call npm install

echo.
echo Starting development server on http://localhost:3000
echo.

call npm run dev

pause
