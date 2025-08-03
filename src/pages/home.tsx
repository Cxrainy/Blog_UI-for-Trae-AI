import * as React from "react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  Calendar,
  Code,
  Users,
  TrendingUp,
  Award,
  User,
  FolderOpen,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const stats = [
  { name: "总项目数", value: "24", icon: Code, change: "+3 本月" },
  { name: "Star数", value: "1.2k", icon: Star, change: "+127 本月" },
  { name: "关注者", value: "89", icon: Users, change: "+12 本周" },
  { name: "贡献", value: "365", icon: TrendingUp, change: "今年活跃" },
]

const recentProjects = [
  {
    id: 1,
    name: "Personal Blog System",
    description: "基于React和Flask的现代化个人博客系统，支持Markdown编辑和代码高亮",
    language: "TypeScript",
    stars: 24,
    forks: 8,
    updatedAt: "2024-01-15",
    featured: true,
  },
  {
    id: 2,
    name: "E-commerce Dashboard",
    description: "电商后台管理系统，包含订单管理、商品管理、数据统计等功能",
    language: "Vue.js",
    stars: 18,
    forks: 5,
    updatedAt: "2024-01-12",
    featured: false,
  },
  {
    id: 3,
    name: "API Gateway",
    description: "高性能API网关，支持路由、限流、认证、监控等功能",
    language: "Go",
    stars: 32,
    forks: 12,
    updatedAt: "2024-01-10",
    featured: true,
  },
]

const achievements = [
  { name: "开源贡献者", description: "积极参与开源项目开发", icon: Award },
  { name: "技术博主", description: "分享技术文章和经验", icon: Code },
  { name: "全栈开发", description: "精通前后端技术栈", icon: Star },
]

export function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-12"
      >
        <div className="gradient-bg h-24 w-24 rounded-full mx-auto mb-6 flex items-center justify-center">
          <Code className="h-12 w-12 text-white" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          欢迎来到我的技术世界
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          这里展示我的项目作品、技术分享和编程经验。
          致力于创造优雅、高效的代码解决方案。
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link to="/projects">
              <FolderOpen className="mr-2 h-5 w-5" />
              查看项目
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/about">
              <User className="mr-2 h-5 w-5" />
              了解更多
            </Link>
          </Button>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {stat.name}
                      </p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                      <p className="text-xs text-green-600">{stat.change}</p>
                    </div>
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Recent Projects */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">最新项目</h2>
          <Button variant="outline" asChild>
            <Link to="/projects">
              查看全部
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {recentProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="hover-lift h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2">
                        {project.name}
                        {project.featured && (
                          <Badge variant="secondary">精选</Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="mt-2">
                        {project.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <div className="h-3 w-3 rounded-full bg-blue-500" />
                          {project.language}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {project.stars}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="h-3 w-3" />
                          {project.forks}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        更新于 {project.updatedAt}
                      </span>
                      <Button size="sm" variant="ghost">
                        <Github className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Achievements */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold">技能成就</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="hover-lift text-center">
                <CardContent className="p-6">
                  <achievement.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">{achievement.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}