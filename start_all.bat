@echo off
echo ========================================
echo     个人博客项目展示系统启动器
echo ========================================
echo.

cd /d "%~dp0"

REM 检查Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo 错误: 未检测到Node.js，请先安装Node.js
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

REM 检查Python
python --version >nul 2>&1
if errorlevel 1 (
    echo 错误: 未检测到Python，请先安装Python 3.8+
    echo 下载地址: https://www.python.org/
    pause
    exit /b 1
)

echo 正在启动前后端服务...
echo.

REM 在新窗口中启动后端
echo 启动后端服务 (Flask)...
start "后端服务 - Flask" cmd /k "call start_backend.bat"

REM 等待几秒让后端先启动
echo 等待后端服务启动...
timeout /t 5 /nobreak >nul

REM 在新窗口中启动前端
echo 启动前端服务 (Vite)...
start "前端服务 - Vite" cmd /k "call start_frontend.bat"

echo.
echo ========================================
echo 服务启动完成！
echo.
echo 前端地址: http://localhost:5173
echo 后端地址: http://localhost:5000
echo API文档: http://localhost:5000/api/health
echo.
echo 默认管理员账户:
echo 用户名: admin
echo 密码: admin123
echo.
echo 关闭此窗口不会停止服务
echo 要停止服务，请关闭对应的服务窗口
echo ========================================
echo.

pause