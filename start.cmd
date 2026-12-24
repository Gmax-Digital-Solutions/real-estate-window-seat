@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org and run this again. & pause & exit /b 1)
echo Checking what the site needs. This takes a few minutes the first time.
call npm install --no-audit --no-fund || (pause & exit /b 1)
start "" /min cmd /c "timeout /t 6 >nul & start http://localhost:3100"
call npm run dev -- -p 3100
pause
