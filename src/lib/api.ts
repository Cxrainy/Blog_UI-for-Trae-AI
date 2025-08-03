import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// 创建axios实例
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
      window.location.href = '/login'
    }
    return Promise.reject(error.response?.data || error.message)
  }
)

// 类型定义
export interface Project {
  id: number
  name: string
  description: string
  long_description?: string
  repository_url?: string
  demo_url?: string
  image_url?: string
  language: string
  framework?: string
  tags: string[]
  stars: number
  forks: number
  status: 'active' | 'completed' | 'archived'
  featured: boolean
  created_at: string
  updated_at: string
}

export interface BlogPost {
  id: number
  title: string
  slug: string
  content: string
  excerpt?: string
  cover_image?: string
  category?: string
  tags: string[]
  status: 'draft' | 'published' | 'archived'
  views: number
  featured: boolean
  created_at: string
  updated_at: string
  published_at?: string
}

export interface User {
  id: number
  username: string
  email: string
  avatar_url?: string
  bio?: string
  github_url?: string
  website_url?: string
  location?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface PaginationResponse<T> {
  items: T[]
  pagination: {
    page: number
    pages: number
    per_page: number
    total: number
  }
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

// API方法
export const healthCheck = () => api.get('/health')

// 认证API
export const login = (username: string, password: string) =>
  api.post('/auth/login', { username, password })

export const register = (username: string, email: string, password: string) =>
  api.post('/auth/register', { username, email, password })

// 项目API
export const fetchProjects = async (params?: {
  page?: number
  per_page?: number
  featured?: boolean
  language?: string
  status?: string
  sort?: string
}): Promise<{ projects: Project[], pagination: any }> => {
  const response = await api.get('/projects', { params })
  return response
}

export const fetchProject = (id: number): Promise<Project> =>
  api.get(`/projects/${id}`)

export const createProject = (data: Partial<Project>) =>
  api.post('/projects', data)

export const updateProject = (id: number, data: Partial<Project>) =>
  api.put(`/projects/${id}`, data)

export const deleteProject = (id: number) =>
  api.delete(`/projects/${id}`)

// 博客API
export const fetchBlogPosts = (params?: {
  page?: number
  per_page?: number
  category?: string
  featured?: boolean
  status?: string
}) => api.get('/blog', { params })

export const fetchBlogPost = (slug: string): Promise<BlogPost> =>
  api.get(`/blog/${slug}`)

export const createBlogPost = (data: Partial<BlogPost>) =>
  api.post('/blog', data)

export const updateBlogPost = (id: number, data: Partial<BlogPost>) =>
  api.put(`/blog/${id}`, data)

export const deleteBlogPost = (id: number) =>
  api.delete(`/blog/${id}`)

// 统计API
export const fetchStats = () => api.get('/stats')

// 文件上传API
export const uploadFile = (file: File, type: string = 'images') => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('type', type)
  
  return api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

// 导出默认api实例供直接使用
export default api