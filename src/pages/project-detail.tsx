import * as React from "react"
import { useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { useQuery } from "@tanstack/react-query"
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  Calendar,
  Clock,
  Code,
  Download,
  Share2,
  Eye,
  Tag,
  ArrowLeft,
  Copy,
  Check,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { fetchProject } from "@/lib/api"
import { formatDate, copyToClipboard } from "@/lib/utils"
import { Link } from "react-router-dom"

// 模拟项目详情数据
const projectDetails = {
  id: 1,
  name: "Personal Blog System",
  description: "基于React和Flask的现代化个人博客系统，支持Markdown编辑和代码高亮",
  long_description: `
# Personal Blog System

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

本项目采用MIT许可证 - 查看 [LICENSE](LICENSE) 文件了解详情
  `,
  repository_url: "https://github.com/example/personal-blog-system",
  demo_url: "https://blog.example.com",
  image_url: "/api/placeholder/800/400",
  language: "TypeScript",
  framework: "React",
  tags: ["React", "TypeScript", "Flask", "Tailwind CSS", "SQLAlchemy"],
  stars: 124,
  forks: 28,
  status: "active" as const,
  featured: true,
  created_at: "2024-01-15T10:00:00Z",
  updated_at: "2024-01-20T15:30:00Z",
  file_count: 87,
  code_size: "2.4 MB",
  contributors: 3,
  last_commit: "feat: 添加项目详情页面组件",
}

const techStack = [
  { name: "React", type: "前端框架", color: "bg-blue-500" },
  { name: "TypeScript", type: "编程语言", color: "bg-blue-600" },
  { name: "Tailwind CSS", type: "CSS框架", color: "bg-cyan-500" },
  { name: "Flask", type: "后端框架", color: "bg-gray-600" },
  { name: "SQLAlchemy", type: "ORM", color: "bg-green-600" },
  { name: "SQLite", type: "数据库", color: "bg-blue-700" },
]

const projectStats = [
  { label: "Star数", value: projectDetails.stars, icon: Star },
  { label: "Fork数", value: projectDetails.forks, icon: GitFork },
  { label: "文件数", value: projectDetails.file_count, icon: Code },
  { label: "贡献者", value: projectDetails.contributors, icon: Eye },
]

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { toast } = useToast()
  const [copied, setCopied] = React.useState(false)

  // 在实际应用中，这里会使用API获取数据
  // const { data: project, isLoading, error } = useQuery({
  //   queryKey: ['project', id],
  //   queryFn: () => fetchProject(Number(id)),
  // })

  const handleCopyUrl = async () => {
    try {
      await copyToClipboard(window.location.href)
      setCopied(true)
      toast({
        title: "链接已复制",
        description: "项目链接已复制到剪贴板",
        variant: "success",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast({
        title: "复制失败",
        description: "请手动复制链接",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button variant="ghost" asChild className="mb-4">
          <Link to="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回项目列表
          </Link>
        </Button>
      </motion.div>

      {/* Project Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Project Image */}
        <div className="aspect-video rounded-xl overflow-hidden gradient-bg flex items-center justify-center">
          <Code className="h-24 w-24 text-white/80" />
        </div>

        {/* Project Info */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{projectDetails.name}</h1>
                {projectDetails.featured && (
                  <Badge variant="secondary">精选项目</Badge>
                )}
                <Badge variant="outline">{projectDetails.status}</Badge>
              </div>
              <p className="text-lg text-muted-foreground mb-4">
                {projectDetails.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {projectDetails.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    <Tag className="mr-1 h-3 w-3" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to={`/projects/${projectDetails.id}/source`}>
                <Code className="mr-2 h-4 w-4" />
                查看源码
              </Link>
            </Button>
            {projectDetails.repository_url && (
              <Button size="lg" variant="outline" asChild>
                <a
                  href={projectDetails.repository_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-5 w-5" />
                  查看源码
                </a>
              </Button>
            )}
            {projectDetails.demo_url && (
              <Button variant="outline" size="lg" asChild>
                <a
                  href={projectDetails.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-5 w-5" />
                  在线演示
                </a>
              </Button>
            )}
            <Button variant="outline" size="lg" onClick={handleCopyUrl}>
              {copied ? (
                <Check className="mr-2 h-5 w-5" />
              ) : (
                <Share2 className="mr-2 h-5 w-5" />
              )}
              分享项目
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Project Description */}
          <Card>
            <CardHeader>
              <CardTitle>项目介绍</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="markdown-content prose prose-slate dark:prose-invert max-w-none">
                <div dangerouslySetInnerHTML={{ __html: projectDetails.long_description.replace(/\n/g, '<br>') }} />
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack */}
          <Card>
            <CardHeader>
              <CardTitle>技术栈</CardTitle>
              <CardDescription>
                项目使用的主要技术和工具
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    className="flex items-center gap-3 p-3 rounded-lg border"
                  >
                    <div className={`h-3 w-3 rounded-full ${tech.color}`} />
                    <div>
                      <div className="font-medium">{tech.name}</div>
                      <div className="text-sm text-muted-foreground">{tech.type}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-6"
        >
          {/* Project Stats */}
          <Card>
            <CardHeader>
              <CardTitle>项目统计</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {projectStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{stat.label}</span>
                  </div>
                  <span className="font-semibold">{stat.value.toLocaleString()}</span>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Project Info */}
          <Card>
            <CardHeader>
              <CardTitle>项目信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">编程语言</span>
                  <span className="font-medium">{projectDetails.language}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">框架</span>
                  <span className="font-medium">{projectDetails.framework}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">代码大小</span>
                  <span className="font-medium">{projectDetails.code_size}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">创建时间</span>
                  <span className="font-medium">{formatDate(projectDetails.created_at)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">最后更新</span>
                  <span className="font-medium">{formatDate(projectDetails.updated_at)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">最新提交</span>
                  <span className="font-medium text-xs">{projectDetails.last_commit}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>快速操作</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                下载源码
              </Button>
              <Button className="w-full" variant="outline">
                <Copy className="mr-2 h-4 w-4" />
                复制克隆链接
              </Button>
              <Button className="w-full" variant="outline">
                <Star className="mr-2 h-4 w-4" />
                添加到收藏
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}