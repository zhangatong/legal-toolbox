@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

:: ================= 配置区域 =================
set PORT=1874
set TOKEN=MjNlOGY4ZTgtMGYyYS00ZDU3LWFmMTItNWRlZjIzNzU3NTE0
:: ===========================================

cls
echo ========================================================
echo        Legal Toolbox - Auto Start System
echo        Port: %PORT%
echo ========================================================
echo.

:: --- 1. 检查构建 ---
if not exist "dist" (
    echo [INFO] Dist folder not found, building...
    call npm run build
)

:: --- 2. 验证 Cpolar ---
echo [1/3] Verifying Cpolar Token...
call cpolar authtoken %TOKEN% >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Cpolar is not installed.
    echo Please download it from https://www.cpolar.com/
    pause
    exit
)

:: --- 3. 启动内网穿透 (修复点) ---
echo [2/3] Starting Cpolar Tunnel...
echo.
echo    *** Please check the NEW WINDOW for your Public URL ***
echo.

:: 关键修改：将窗口标题改为纯英文 "Cpolar Tunnel"，避免乱码导致命令失效
start "Cpolar Tunnel" cpolar http %PORT%

:: --- 4. 启动本地服务 ---
echo [3/3] Starting Local Server...
echo.
echo Server is running at: http://127.0.0.1:%PORT%
echo.

:: 启动 Node 服务
node server.js

pause