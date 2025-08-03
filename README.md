# 个人博客项目展示系统

一个现代化的个人博客和项目展示系统，基于 React + TypeScript + Flask 构建，专为开发者和技术爱好者设计。

## ✨ 功能特性

### 🎨 前端特性
- **现代化设计**: 基于 Tailwind CSS 的响应式设计
- **主题切换**: 支持明暗主题和跟随系统主题
- **流畅动画**: 使用 Framer Motion 实现丝滑的过渡效果
- **组件化架构**: 可复用的 UI 组件系统
- **TypeScript**: 完整的类型安全支持
- **响应式布局**: 完美适配桌面端、平板和移动设备

### 🚀 后端特性
- **RESTful API**: 基于 Flask 的轻量级后端服务
- **数据库支持**: SQLAlchemy ORM，支持多种数据库
- **用户认证**: JWT 认证和权限管理
- **文件管理**: 支持图片和文档上传
- **API 文档**: 自动生成的 API 文档

### 📱 核心功能
- **项目展示**: 类似 GitHub 的项目管理和展示
- **技术博客**: Markdown 支持的博客系统
- **个人简介**: 完整的个人资料展示
- **联系方式**: 多种联系方式和社交链接
- **搜索筛选**: 强大的项目和文章搜索功能

## 🛠️ 技术栈

### 前端技术
- **框架**: React 18 + TypeScript
- **状态管理**: Zustand + React Query
- **样式系统**: Tailwind CSS + CSS Variables
- **动画库**: Framer Motion
- **图标库**: Lucide React
- **表单处理**: React Hook Form + Zod
- **构建工具**: Vite

### 后端技术
- **框架**: Flask + SQLAlchemy
- **数据库**: SQLite (开发) / PostgreSQL (生产)
- **认证**: JWT (JSON Web Tokens)
- **文件上传**: Werkzeug + Pillow
- **API设计**: RESTful API
- **跨域处理**: Flask-CORS

### 开发工具
- **包管理**: npm / yarn
- **代码规范**: ESLint + Prettier
- **类型检查**: TypeScript
- **版本控制**: Git
- **部署**: Docker + Nginx

## 🚀 快速开始

### 环境要求
- Node.js 16+
- Python 3.8+
- Git

### 一键启动（推荐）

**Windows用户：**
```bash
# 双击运行或在命令行执行
start_all.bat
```

这将自动：
- 创建Python虚拟环境
- 安装所有依赖
- 启动前后端服务
- 创建示例数据

### 手动安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd bolg_px
```

2. **安装前端依赖**
```bash
npm install
```

3. **安装后端依赖**
```bash
# 创建虚拟环境（推荐）
python -m venv venv

# 激活虚拟环境
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# 安装依赖
pip install -r requirements.txt
```

4. **启动服务**

**后端服务：**
```bash
cd backend
python app.py
```

**前端服务：**
```bash
npm run dev
```

5. **访问应用**
- 前端: http://localhost:5173
- 后端API: http://localhost:5000
- API健康检查: http://localhost:5000/api/health

### 默认账户
- 用户名: `admin`
- 密码: `admin123`

## 📁 项目结构

```
personal-blog-system/
├── src/                          # 前端源码
│   ├── components/               # React 组件
│   │   ├── ui/                  # 基础 UI 组件
│   │   └── layout/              # 布局组件
│   ├── pages/                   # 页面组件
│   ├── hooks/                   # 自定义 Hooks
│   ├── lib/                     # 工具库和 API
│   ├── store/                   # 状态管理
│   └── styles/                  # 样式文件
├── backend/                     # 后端源码
│   ├── models/                  # 数据模型
│   ├── routes/                  # API 路由
│   ├── utils/                   # 工具函数
│   └── uploads/                 # 上传文件
├── public/                      # 静态资源
├── docs/                        # 文档
├── *.bat                        # Windows 启动脚本
├── package.json                 # 前端依赖配置
├── requirements.txt             # 后端依赖配置
├── vite.config.ts              # Vite 配置
├── tailwind.config.js          # Tailwind 配置
└── tsconfig.json               # TypeScript 配置
```

## 🎯 主要页面

- **首页** (`/`): 个人介绍和项目概览
- **项目展示** (`/projects`): 项目列表和筛选
- **项目详情** (`/projects/:id`): 单个项目详细信息
- **技术博客** (`/blog`): 技术文章和分享
- **关于我** (`/about`): 个人简历和技能展示
- **联系方式** (`/contact`): 联系信息和留言
- **设置** (`/settings`): 个人设置和偏好

## 🔧 配置说明

### 环境变量

创建 `.env.local` 文件：
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=个人博客项目展示系统
```

### 后端配置

在 `backend` 目录创建 `.env` 文件：
```env
FLASK_ENV=development
SECRET_KEY=your-secret-key
DATABASE_URL=sqlite:///blog.db
```

## 📱 响应式设计

- **移动端** (< 768px): 单列布局，侧边栏可折叠
- **平板端** (768px - 1024px): 双列布局
- **桌面端** (> 1024px): 三列布局，充分利用屏幕空间

## 🎨 主题系统

支持三种主题模式：
- **浅色主题**: 适合白天使用
- **深色主题**: 适合夜间使用  
- **跟随系统**: 自动跟随系统主题设置

## 🔒 安全特性

- JWT 认证和授权
- 输入验证和净化
- CORS 安全配置
- 文件上传安全检查
- SQL 注入防护

## 📊 性能优化

- 代码分割和懒加载
- 图片优化和懒加载
- React Query 数据缓存
- 组件级别的 memo 优化
- Vite 构建优化

## 🚀 部署指南

### Docker 部署
```bash
# 构建镜像
docker build -t personal-blog .

# 运行容器
docker run -p 3000:3000 personal-blog
```

### 传统部署
```bash
# 构建前端
npm run build

# 配置 Nginx
# 将 dist 目录部署到 Web 服务器
```

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本项目
2. 创建功能分支: `git checkout -b feature/amazing-feature`
3. 提交更改: `git commit -m 'Add amazing feature'`
4. 推送分支: `git push origin feature/amazing-feature`
5. 提交 Pull Request

## 📄 许可证

本项目采用 [MIT 许可证](LICENSE)。

## 🙏 致谢

感谢以下开源项目和技术：

- [React](https://reactjs.org/) - 用户界面库
- [Flask](https://flask.palletsprojects.com/) - Web 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Framer Motion](https://www.framer.com/motion/) - 动画库
- [Lucide](https://lucide.dev/) - 图标库

## 📞 联系方式

- 邮箱: developer@example.com
- GitHub: [@developer](https://github.com/developer)
- 项目主页: [https://blog.example.com](https://blog.example.com)

---

⭐ 如果这个项目对你有帮助，请给它一个 Star！