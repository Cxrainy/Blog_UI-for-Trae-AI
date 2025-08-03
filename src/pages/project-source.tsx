import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Folder,
  File,
  Code,
  Download,
  Star,
  GitFork,
  Eye,
  Calendar,
  Clock,
  Copy,
  Check,
  Search,
  Filter,
  GitBranch,
  GitCommit,
  User,
  Hash,
  FileText,
  Image,
  Archive,
  Settings
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Input } from '../components/ui/input'
import { Separator } from '../components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'

interface FileItem {
  name: string
  type: 'file' | 'directory'
  size?: number
  lastModified: string
  lastCommit: string
  author: string
  path: string
}

interface ProjectInfo {
  id: number
  name: string
  description: string
  language: string
  stars: number
  forks: number
  watchers: number
  size: string
  defaultBranch: string
  lastCommit: {
    hash: string
    message: string
    author: string
    date: string
  }
  readme: string
}

// 模拟项目数据
const mockProject: ProjectInfo = {
  id: 1,
  name: 'personal-blog-system',
  description: '基于React和Flask的现代化个人博客系统，支持Markdown编辑和代码高亮',
  language: 'TypeScript',
  stars: 124,
  forks: 28,
  watchers: 15,
  size: '2.4 MB',
  defaultBranch: 'main',
  lastCommit: {
    hash: 'a1b2c3d',
    message: 'feat: 添加项目源码管理页面',
    author: 'developer',
    date: '2024-01-20T15:30:00Z'
  },
  readme: `# Personal Blog System

这是一个功能完整的现代化个人博客系统，专为开发者和技术爱好者设计。

## 主要特性

### 前端特性
- 🎨 现代化的UI设计，支持明暗主题切换
- 📱 完全响应式布局，完美适配各种设备
- ⚡ 基于React 18和TypeScript的高性能架构
- 🎭 流畅的动画效果和交互体验
- 🔍 强大的搜索和筛选功能

### 后端特性
- 🚀 基于Flask的轻量级后端API
- 🔐 JWT认证和权限管理
- 📁 文件上传和管理功能
- 💾 SQLAlchemy ORM数据库操作
- 🔧 RESTful API设计

### 技术栈
- **前端**: React, TypeScript, Tailwind CSS, Framer Motion
- **后端**: Flask, SQLAlchemy, JWT
- **数据库**: SQLite (开发) / PostgreSQL (生产)
- **部署**: Docker, Nginx

## 快速开始

### 环境要求
- Node.js 16+
- Python 3.8+
- Git

### 安装步骤

1. 克隆项目
\`\`\`bash
git clone https://github.com/example/personal-blog-system.git
cd personal-blog-system
\`\`\`

2. 安装依赖
\`\`\`bash
# 安装前端依赖
npm install

# 安装后端依赖
cd backend
pip install -r requirements.txt
\`\`\`

3. 启动开发服务器
\`\`\`bash
# 启动后端
cd backend
python app.py

# 启动前端
npm run dev
\`\`\`

## 项目结构

\`\`\`
personal-blog-system/
├── src/                    # 前端源码
│   ├── components/         # React组件
│   ├── pages/             # 页面组件
│   ├── hooks/             # 自定义Hook
│   ├── lib/               # 工具库
│   └── styles/            # 样式文件
├── backend/               # 后端源码
│   ├── models/            # 数据模型
│   ├── routes/            # 路由处理
│   └── utils/             # 工具函数
└── docs/                  # 文档
\`\`\`

## 贡献指南

欢迎提交Issue和Pull Request来帮助改进这个项目！

1. Fork项目
2. 创建功能分支
3. 提交更改
4. 发起Pull Request

## 许可证

本项目采用MIT许可证 - 查看 [LICENSE](LICENSE) 文件了解详情`
}

// 模拟文件列表数据
const mockFiles: FileItem[] = [
  {
    name: '.github',
    type: 'directory',
    lastModified: '2024-01-15T10:00:00Z',
    lastCommit: 'ci: 添加GitHub Actions工作流',
    author: 'developer',
    path: '.github'
  },
  {
    name: 'backend',
    type: 'directory',
    lastModified: '2024-01-20T14:30:00Z',
    lastCommit: 'feat: 完善后端API接口',
    author: 'developer',
    path: 'backend'
  },
  {
    name: 'public',
    type: 'directory',
    lastModified: '2024-01-18T09:15:00Z',
    lastCommit: 'assets: 更新静态资源',
    author: 'designer',
    path: 'public'
  },
  {
    name: 'src',
    type: 'directory',
    lastModified: '2024-01-20T15:30:00Z',
    lastCommit: 'feat: 添加项目源码管理页面',
    author: 'developer',
    path: 'src'
  },
  {
    name: '.gitignore',
    type: 'file',
    size: 1024,
    lastModified: '2024-01-15T10:00:00Z',
    lastCommit: 'chore: 初始化项目配置',
    author: 'developer',
    path: '.gitignore'
  },
  {
    name: 'package.json',
    type: 'file',
    size: 2048,
    lastModified: '2024-01-19T16:45:00Z',
    lastCommit: 'deps: 更新依赖包版本',
    author: 'developer',
    path: 'package.json'
  },
  {
    name: 'README.md',
    type: 'file',
    size: 4096,
    lastModified: '2024-01-20T11:20:00Z',
    lastCommit: 'docs: 更新项目文档',
    author: 'developer',
    path: 'README.md'
  },
  {
    name: 'tsconfig.json',
    type: 'file',
    size: 512,
    lastModified: '2024-01-16T13:10:00Z',
    lastCommit: 'config: 优化TypeScript配置',
    author: 'developer',
    path: 'tsconfig.json'
  },
  {
    name: 'vite.config.ts',
    type: 'file',
    size: 768,
    lastModified: '2024-01-17T08:30:00Z',
    lastCommit: 'config: 配置Vite构建工具',
    author: 'developer',
    path: 'vite.config.ts'
  }
]

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
  
  if (diffInHours < 24) {
    return `${diffInHours}小时前`
  } else if (diffInHours < 24 * 7) {
    return `${Math.floor(diffInHours / 24)}天前`
  } else {
    return date.toLocaleDateString('zh-CN')
  }
}

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const getFileIcon = (fileName: string, type: 'file' | 'directory') => {
  if (type === 'directory') {
    return <Folder className="h-4 w-4 text-blue-500" />
  }
  
  const ext = fileName.split('.').pop()?.toLowerCase()
  switch (ext) {
    case 'md':
      return <FileText className="h-4 w-4 text-blue-600" />
    case 'json':
    case 'js':
    case 'ts':
    case 'tsx':
    case 'jsx':
      return <Code className="h-4 w-4 text-yellow-600" />
    case 'png':
    case 'jpg':
    case 'jpeg':
    case 'gif':
    case 'svg':
      return <Image className="h-4 w-4 text-green-600" />
    case 'zip':
    case 'tar':
    case 'gz':
      return <Archive className="h-4 w-4 text-purple-600" />
    default:
      return <File className="h-4 w-4 text-gray-500" />
  }
}

export function ProjectSourcePage() {
  const { id } = useParams<{ id: string }>()
  const [currentPath, setCurrentPath] = React.useState('')
  const [searchTerm, setSearchTerm] = React.useState('')
  const [selectedBranch, setSelectedBranch] = React.useState('main')
  const [copied, setCopied] = React.useState(false)

  const project = mockProject
  const files = mockFiles

  const filteredFiles = React.useMemo(() => {
    return files.filter(file => 
      file.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [files, searchTerm])

  const handleCopyCloneUrl = async () => {
    const cloneUrl = `https://github.com/example/${project.name}.git`
    try {
      await navigator.clipboard.writeText(cloneUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('复制失败:', error)
    }
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* 导航栏 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4"
        >
          <Link to="/projects" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            返回项目列表
          </Link>
        </motion.div>

        {/* 项目头部信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-6 w-6 text-blue-500" />
                    <h1 className="text-2xl font-bold">{project.name}</h1>
                    <Badge variant="outline">{project.language}</Badge>
                  </div>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleCopyCloneUrl}>
                    {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                    {copied ? '已复制' : '克隆'}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    下载
                  </Button>
                  <Button variant="outline" size="sm">
                    <Star className="h-4 w-4 mr-2" />
                    Star
                  </Button>
                </div>
              </div>
              
              {/* 项目统计 */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4" />
                  {project.stars} stars
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="h-4 w-4" />
                  {project.forks} forks
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {project.watchers} watching
                </span>
                <span className="flex items-center gap-1">
                  <Archive className="h-4 w-4" />
                  {project.size}
                </span>
              </div>
            </CardHeader>
          </Card>
        </motion.div>

        {/* 主要内容区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 文件浏览器 */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                        <SelectTrigger className="w-32">
                          <GitBranch className="h-4 w-4 mr-2" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="main">main</SelectItem>
                          <SelectItem value="develop">develop</SelectItem>
                          <SelectItem value="feature/ui">feature/ui</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <GitCommit className="h-4 w-4" />
                        <span className="font-mono">{project.lastCommit.hash}</span>
                        <span>{project.lastCommit.message}</span>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="搜索文件..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-0">
                  <div className="border-t">
                    {/* 文件列表头部 */}
                    <div className="grid grid-cols-12 gap-4 p-4 text-sm font-medium text-muted-foreground border-b bg-muted/50">
                      <div className="col-span-6">名称</div>
                      <div className="col-span-3">最后提交</div>
                      <div className="col-span-2">提交时间</div>
                      <div className="col-span-1">大小</div>
                    </div>
                    
                    {/* 文件列表 */}
                    <div className="divide-y">
                      {filteredFiles.map((file, index) => (
                        <motion.div
                          key={file.path}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="grid grid-cols-12 gap-4 p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                        >
                          <div className="col-span-6 flex items-center gap-3">
                            {getFileIcon(file.name, file.type)}
                            <span className="font-medium">{file.name}</span>
                          </div>
                          <div className="col-span-3 text-sm text-muted-foreground truncate">
                            {file.lastCommit}
                          </div>
                          <div className="col-span-2 text-sm text-muted-foreground">
                            {formatDate(file.lastModified)}
                          </div>
                          <div className="col-span-1 text-sm text-muted-foreground">
                            {file.type === 'file' && file.size ? formatFileSize(file.size) : '-'}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            
            {/* README 显示 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6"
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    <CardTitle>README.md</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                      {project.readme}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
          
          {/* 侧边栏信息 */}
          <div className="space-y-6">
            {/* 最新提交 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">最新提交</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium">
                      {project.lastCommit.author[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{project.lastCommit.message}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{project.lastCommit.author}</span>
                        <span>•</span>
                        <span>{formatDate(project.lastCommit.date)}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Hash className="h-3 w-3" />
                        <span className="text-xs font-mono text-muted-foreground">
                          {project.lastCommit.hash}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            
            {/* 项目信息 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">项目信息</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">主要语言</span>
                      <Badge variant="outline">{project.language}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">默认分支</span>
                      <span className="font-mono">{project.defaultBranch}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">项目大小</span>
                      <span>{project.size}</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">快速操作</h4>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        下载 ZIP
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <GitFork className="h-4 w-4 mr-2" />
                        Fork 项目
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Settings className="h-4 w-4 mr-2" />
                        项目设置
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}