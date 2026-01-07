@echo off
chcp 65001
cls
cd /d "%~dp0"
echo ========================================================
echo        法律工具箱 - 服务器启动程序 (含AI代理)
echo ========================================================
echo.

if not exist "dist" (
    echo [错误] 未找到 dist 目录！请先运行 npm run build。
    pause
    exit
)

echo 正在启动智能服务器 (端口 3000)...
echo 请勿关闭此窗口...
echo.

:: 使用 node 运行我们刚写的 server.js
node server.js

pause