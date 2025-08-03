@echo off
echo 启动个人博客后端服务...
echo.

cd /d "%~dp0"

REM 检查是否存在虚拟环境
if not exist "venv" (
    echo 创建Python虚拟环境...
    python -m venv venv
    echo.
)

REM 激活虚拟环境
echo 激活虚拟环境...
call venv\Scripts\activate.bat
echo.

REM 安装依赖
echo 安装Python依赖包...
pip install -r requirements.txt
echo.

REM 启动后端服务
echo 启动Flask后端服务...
echo 后端服务将在 http://localhost:5000 运行
echo 按 Ctrl+C 停止服务
echo.
cd backend
python app.py

pause