@echo off
echo 启动个人博客前端服务...
echo.

cd /d "%~dp0"

REM 检查是否安装了Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo 错误: 未检测到Node.js，请先安装Node.js
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

REM 检查是否存在node_modules
if not exist "node_modules" (
    echo 安装前端依赖包...
    npm install
    echo.
)

REM 启动前端开发服务器
echo 启动Vite前端开发服务器...
echo 前端服务将在 http://localhost:5173 运行
echo 按 Ctrl+C 停止服务
echo.
npm run dev

pause