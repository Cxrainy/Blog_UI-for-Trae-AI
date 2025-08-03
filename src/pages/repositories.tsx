import * as React from "react"
import { motion } from "framer-motion"
import { useQuery } from "@tanstack/react-query"
import {
  Search,
  Filter,
  Grid,
  List,
  Github,
  Star,
  GitFork,
  Calendar,
  Code,
  ExternalLink,
  Download,
  Eye,
  GitBranch,
  Clock,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"

type ViewMode = "grid" | "list"
type SortOption = "updated" | "created" | "stars" | "name"

interface Repository {
  id: number
  name: string
  description: string
  language: string
  stars: number
  forks: number
  watchers: number
  size: number
  default_branch: string
  created_at: string
  updated_at: string
  pushed_at: string
  clone_url: string
  html_url: string
  homepage?: string
  topics: string[]
  license?: string
  is_private: boolean
  is_fork: boolean
  archived: boolean
}

// 模拟数据
const mockRepositories: Repository[] = [
  {
    id: 1,
    name: "personal-blog-system",
    description: "基于React和Flask的现代化个人博客系统，支持Markdown编辑、代码高亮、主题切换等功能",
    language: "TypeScript",
    stars: 24,
    forks: 8,
    watchers: 12,
    size: 2048,
    default_branch: "main",
    created_at: "2023-12-01T10:00:00Z",
    updated_at: "2024-01-15T14:30:00Z",
    pushed_at: "2024-01-15T14:30:00Z",
    clone_url: "https://github.com/username/personal-blog-system.git",
    html_url: "https://github.com/username/personal-blog-system",
    homepage: "https://blog.example.com",
    topics: ["react", "flask", "blog", "typescript", "markdown"],
    license: "MIT",
    is_private: false,
    is_fork: false,
    archived: false,
  },
  {
    id: 2,
    name: "e-commerce-dashboard",
    description: "电商后台管理系统，包含订单管理、商品管理、数据统计、用户管理等完整功能",
    language: "Vue",
    stars: 18,
    forks: 5,
    watchers: 8,
    size: 1536,
    default_branch: "main",
    created_at: "2023-11-15T09:00:00Z",
    updated_at: "2024-01-12T16:45:00Z",
    pushed_at: "2024-01-12T16:45:00Z",
    clone_url: "https://github.com/username/e-commerce-dashboard.git",
    html_url: "https://github.com/username/e-commerce-dashboard",
    topics: ["vue", "element-plus", "dashboard", "admin", "ecommerce"],
    license: "MIT",
    is_private: false,
    is_fork: false,
    archived: false,
  },
  {
    id: 3,
    name: "api-gateway-service",
    description: "微服务架构的API网关，支持路由转发、负载均衡、限流、认证等功能",
    language: "Go",
    stars: 32,
    forks: 12,
    watchers: 15,
    size: 1024,
    default_branch: "main",
    created_at: "2023-10-20T11:30:00Z",
    updated_at: "2024-01-10T13:20:00Z",
    pushed_at: "2024-01-10T13:20:00Z",
    clone_url: "https://github.com/username/api-gateway-service.git",
    html_url: "https://github.com/username/api-gateway-service",
    topics: ["go", "microservices", "api-gateway", "docker", "kubernetes"],
    license: "Apache-2.0",
    is_private: false,
    is_fork: false,
    archived: false,
  },
  {
    id: 4,
    name: "machine-learning-toolkit",
    description: "机器学习工具包，包含常用算法实现、数据预处理、模型评估等功能",
    language: "Python",
    stars: 45,
    forks: 18,
    watchers: 22,
    size: 3072,
    default_branch: "main",
    created_at: "2023-09-10T08:15:00Z",
    updated_at: "2024-01-08T10:30:00Z",
    pushed_at: "2024-01-08T10:30:00Z",
    clone_url: "https://github.com/username/machine-learning-toolkit.git",
    html_url: "https://github.com/username/machine-learning-toolkit",
    topics: ["python", "machine-learning", "data-science", "sklearn", "tensorflow"],
    license: "MIT",
    is_private: false,
    is_fork: false,
    archived: false,
  },
]

const fetchRepositories = async (): Promise<Repository[]> => {
  // 模拟API调用延迟
  await new Promise(resolve => setTimeout(resolve, 1000))
  return mockRepositories
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

const formatSize = (bytes: number) => {
  const sizes = ['B', 'KB', 'MB', 'GB']
  if (bytes === 0) return '0 B'
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
}

const getLanguageColor = (language: string) => {
  const colors: Record<string, string> = {
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    Python: "#3572A5",
    Java: "#b07219",
    Go: "#00ADD8",
    Rust: "#dea584",
    Vue: "#4FC08D",
    React: "#61DAFB",
    HTML: "#e34c26",
    CSS: "#1572B6",
  }
  return colors[language] || "#6b7280"
}

export function RepositoriesPage() {
  const [searchTerm, setSearchTerm] = React.useState("")
  const [selectedLanguage, setSelectedLanguage] = React.useState("all")
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid")
  const [sortBy, setSortBy] = React.useState<SortOption>("updated")

  const { data: repositories = [], isLoading, error } = useQuery({
    queryKey: ['repositories'],
    queryFn: fetchRepositories,
  })

  // 获取所有唯一的编程语言
  const uniqueLanguages = React.useMemo(() => {
    const languages = repositories.map(repo => repo.language)
    return Array.from(new Set(languages)).filter(Boolean)
  }, [repositories])

  // 过滤和排序仓库
  const filteredAndSortedRepositories = React.useMemo(() => {
    let filtered = repositories.filter(repo => {
      const matchesSearch = repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           repo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           repo.topics.some(topic => topic.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesLanguage = selectedLanguage === "all" || repo.language === selectedLanguage
      return matchesSearch && matchesLanguage
    })

    // 排序
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "updated":
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        case "created":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        case "stars":
          return b.stars - a.stars
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    return filtered
  }, [repositories, searchTerm, selectedLanguage, sortBy])

  if (error) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-destructive mb-4">加载失败</h2>
          <p className="text-muted-foreground">无法加载代码仓库数据，请稍后重试。</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 py-8">
      {/* 页面标题 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-4">代码仓库</h1>
        <p className="text-xl text-muted-foreground">
          这里展示我的所有开源代码仓库，包含完整的源代码、文档和版本历史
        </p>
      </motion.div>

      {/* 统计信息 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">总仓库数</p>
                <p className="text-2xl font-bold">{repositories.length}</p>
              </div>
              <Github className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">总Star数</p>
                <p className="text-2xl font-bold">{repositories.reduce((sum, repo) => sum + repo.stars, 0)}</p>
              </div>
              <Star className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">总Fork数</p>
                <p className="text-2xl font-bold">{repositories.reduce((sum, repo) => sum + repo.forks, 0)}</p>
              </div>
              <GitFork className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">编程语言</p>
                <p className="text-2xl font-bold">{uniqueLanguages.length}</p>
              </div>
              <Code className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 搜索和过滤 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-4 mb-8"
      >
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="搜索仓库名称、描述或标签..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <div className="min-w-[180px]">
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger>
              <SelectValue placeholder="全部语言" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部语言</SelectItem>
              {uniqueLanguages.map((lang) => (
                <SelectItem key={lang} value={lang}>
                  {lang}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-[140px]">
          <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="updated">最近更新</SelectItem>
              <SelectItem value="created">创建时间</SelectItem>
              <SelectItem value="stars">Star数量</SelectItem>
              <SelectItem value="name">名称排序</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      {/* 仓库列表 */}
      {isLoading ? (
        <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-1/2" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
        >
          {filteredAndSortedRepositories.map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2 flex items-center gap-2">
                        <Github className="h-5 w-5" />
                        {repo.name}
                        {repo.is_private && (
                          <Badge variant="secondary" className="text-xs">
                            私有
                          </Badge>
                        )}
                        {repo.is_fork && (
                          <Badge variant="outline" className="text-xs">
                            Fork
                          </Badge>
                        )}
                        {repo.archived && (
                          <Badge variant="destructive" className="text-xs">
                            已归档
                          </Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {repo.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* 主要信息 */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      {repo.language && (
                        <div className="flex items-center gap-1">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: getLanguageColor(repo.language) }}
                          />
                          <span>{repo.language}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        <span>{repo.stars}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitFork className="h-3 w-3" />
                        <span>{repo.forks}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        <span>{repo.watchers}</span>
                      </div>
                    </div>

                    {/* 标签 */}
                    {repo.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {repo.topics.slice(0, 3).map((topic) => (
                          <Badge key={topic} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                        {repo.topics.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{repo.topics.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}

                    {/* 仓库信息 */}
                    <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <GitBranch className="h-3 w-3" />
                        <span>{repo.default_branch}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{formatSize(repo.size * 1024)}</span>
                      </div>
                      <div className="col-span-2 flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>更新于 {formatDate(repo.updated_at)}</span>
                      </div>
                    </div>

                    <Separator />

                    {/* 操作按钮 */}
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1" asChild>
                        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3 w-3 mr-1" />
                          查看源码
                        </a>
                      </Button>
                      {repo.homepage && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigator.clipboard.writeText(repo.clone_url)}
                      >
                        <Download className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 空状态 */}
      {!isLoading && filteredAndSortedRepositories.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center py-12"
        >
          <Github className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">没有找到匹配的仓库</h3>
          <p className="text-muted-foreground">
            尝试调整搜索条件或筛选选项
          </p>
        </motion.div>
      )}
    </div>
  )
}