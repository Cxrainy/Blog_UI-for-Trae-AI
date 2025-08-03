import React from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Save, 
  Eye, 
  Upload,
  X,
  Plus
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { Label } from '../components/ui/label'
import { Switch } from '../components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'

interface BlogPost {
  id?: number
  title: string
  slug: string
  content: string
  excerpt: string
  cover_image?: string
  category: string
  tags: string[]
  status: 'draft' | 'published'
  featured: boolean
}

interface BlogFormData {
  title: string
  slug: string
  content: string
  excerpt: string
  category: string
  tags: string
  status: 'draft' | 'published'
  featured: boolean
}

// API 函数
const fetchBlogPost = async (id: string): Promise<BlogPost> => {
  const response = await fetch(`http://localhost:5000/api/blog/${id}`)
  if (!response.ok) {
    throw new Error('Failed to fetch blog post')
  }
  return response.json()
}

const createBlogPost = async (data: BlogFormData): Promise<BlogPost> => {
  const token = localStorage.getItem('access_token')
  const response = await fetch('http://localhost:5000/api/blog', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...data,
      tags: data.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    }),
  })
  if (!response.ok) {
    throw new Error('Failed to create blog post')
  }
  return response.json()
}

const updateBlogPost = async (id: number, data: BlogFormData): Promise<BlogPost> => {
  const token = localStorage.getItem('access_token')
  const response = await fetch(`http://localhost:5000/api/blog/${id}`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...data,
      tags: data.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    }),
  })
  if (!response.ok) {
    throw new Error('Failed to update blog post')
  }
  return response.json()
}

const categories = [
  '技术分享',
  '项目经验',
  '学习笔记',
  '工具推荐',
  '生活感悟',
  '其他'
]

export function BlogEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const isEdit = !!id && id !== 'new'

  const [formData, setFormData] = React.useState<BlogFormData>({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    category: '技术分享',
    tags: '',
    status: 'draft',
    featured: false
  })

  const [preview, setPreview] = React.useState(false)

  // 获取博客文章数据（编辑模式）
  const { data: post, isLoading } = useQuery({
    queryKey: ['blogPost', id],
    queryFn: () => fetchBlogPost(id!),
    enabled: isEdit,
    staleTime: 5 * 60 * 1000,
  })

  // 初始化表单数据
  React.useEffect(() => {
    if (post && isEdit) {
      setFormData({
        title: post.title,
        slug: post.slug,
        content: post.content,
        excerpt: post.excerpt,
        category: post.category,
        tags: post.tags.join(', '),
        status: post.status,
        featured: post.featured
      })
    }
  }, [post, isEdit])

  // 自动生成 slug
  React.useEffect(() => {
    if (!isEdit && formData.title) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
        .replace(/^-+|-+$/g, '')
      setFormData(prev => ({ ...prev, slug }))
    }
  }, [formData.title, isEdit])

  // 创建文章
  const createMutation = useMutation({
    mutationFn: createBlogPost,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] })
      navigate(`/blog/${data.slug}`)
    },
    onError: (error) => {
      console.error('创建失败:', error)
      alert('创建文章失败，请重试')
    }
  })

  // 更新文章
  const updateMutation = useMutation({
    mutationFn: (data: BlogFormData) => updateBlogPost(post!.id!, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] })
      queryClient.invalidateQueries({ queryKey: ['blogPost', id] })
      navigate(`/blog/${data.slug}`)
    },
    onError: (error) => {
      console.error('更新失败:', error)
      alert('更新文章失败，请重试')
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('请填写标题和内容')
      return
    }

    if (isEdit) {
      updateMutation.mutate(formData)
    } else {
      createMutation.mutate(formData)
    }
  }

  const handleInputChange = (field: keyof BlogFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending

  if (isEdit && isLoading) {
    return (
      <div className="min-h-screen p-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* 导航栏 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <Link to="/blog" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            返回博客列表
          </Link>
          
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setPreview(!preview)}
            >
              <Eye className="h-4 w-4 mr-2" />
              {preview ? '编辑' : '预览'}
            </Button>
            <Button
              type="submit"
              form="blog-form"
              disabled={isSubmitting}
            >
              <Save className="h-4 w-4 mr-2" />
              {isSubmitting ? '保存中...' : (isEdit ? '更新' : '发布')}
            </Button>
          </div>
        </motion.div>

        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-3xl font-bold">
            {isEdit ? '编辑文章' : '新建文章'}
          </h1>
        </motion.div>

        {/* 表单内容 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {preview ? (
            // 预览模式
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Badge variant="default">{formData.category}</Badge>
                  {formData.tags.split(',').map((tag, index) => {
                    const trimmedTag = tag.trim()
                    return trimmedTag ? (
                      <Badge key={index} variant="outline">{trimmedTag}</Badge>
                    ) : null
                  })}
                  {formData.featured && (
                    <Badge variant="secondary">精选</Badge>
                  )}
                  <Badge variant={formData.status === 'published' ? 'default' : 'secondary'}>
                    {formData.status === 'published' ? '已发布' : '草稿'}
                  </Badge>
                </div>
                <CardTitle className="text-2xl">{formData.title || '无标题'}</CardTitle>
                {formData.excerpt && (
                  <p className="text-muted-foreground">{formData.excerpt}</p>
                )}
              </CardHeader>
              <CardContent>
                <div className="prose prose-lg max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: formData.content.replace(/\n/g, '<br>') }} />
                </div>
              </CardContent>
            </Card>
          ) : (
            // 编辑模式
            <form id="blog-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 主要内容 */}
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>基本信息</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="title">标题 *</Label>
                        <Input
                          id="title"
                          value={formData.title}
                          onChange={(e) => handleInputChange('title', e.target.value)}
                          placeholder="请输入文章标题"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="slug">URL 别名</Label>
                        <Input
                          id="slug"
                          value={formData.slug}
                          onChange={(e) => handleInputChange('slug', e.target.value)}
                          placeholder="自动生成或手动输入"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="excerpt">摘要</Label>
                        <Textarea
                          id="excerpt"
                          value={formData.excerpt}
                          onChange={(e) => handleInputChange('excerpt', e.target.value)}
                          placeholder="请输入文章摘要"
                          rows={3}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>文章内容 *</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        value={formData.content}
                        onChange={(e) => handleInputChange('content', e.target.value)}
                        placeholder="请输入文章内容（支持 HTML）"
                        rows={20}
                        className="font-mono"
                        required
                      />
                    </CardContent>
                  </Card>
                </div>

                {/* 侧边栏 */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>发布设置</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="status">状态</Label>
                        <Select
                          value={formData.status}
                          onValueChange={(value: 'draft' | 'published') => handleInputChange('status', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">草稿</SelectItem>
                            <SelectItem value="published">发布</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="featured"
                          checked={formData.featured}
                          onCheckedChange={(checked) => handleInputChange('featured', checked)}
                        />
                        <Label htmlFor="featured">设为精选</Label>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>分类和标签</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="category">分类</Label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) => handleInputChange('category', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="tags">标签</Label>
                        <Input
                          id="tags"
                          value={formData.tags}
                          onChange={(e) => handleInputChange('tags', e.target.value)}
                          placeholder="用逗号分隔多个标签"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          例如：React, TypeScript, 前端开发
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  )
}