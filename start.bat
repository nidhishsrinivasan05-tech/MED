@echo off
title MediRoute Pro — Starting...
color 0D

echo.
echo  ============================================
echo   MediRoute Pro — Medical Delivery Platform
echo  ============================================
echo.
echo  Starting Backend Server (port 4000)...
start "MediRoute Backend" cmd /k "cd /d %~dp0mediroute-pro\server && node index.js"

timeout /t 2 /nobreak >nul

echo  Starting Frontend Dev Server (port 5173)...
start "MediRoute Frontend" cmd /k "cd /d %~dp0mediroute-pro\client && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo  ============================================
echo   READY! Open in browser:
echo.
echo   http://localhost:5173
echo.
echo   Login: admin / password123
echo  ============================================
echo.
echo  Press any key to open browser...
pause >nul
start http://localhost:5173
