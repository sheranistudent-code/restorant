@echo off
echo Starting your website... Please wait.
echo.

call npm install
echo.
echo Starting server...
start http://localhost:3000

call npm run dev
pause
