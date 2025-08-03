import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MainLayout } from '@/components/layout/main-layout'
import { HomePage } from '@/pages/home'
import { ProjectsPage } from '@/pages/projects'
import { ProjectDetailPage } from '@/pages/project-detail'
import { ProjectSourcePage } from '@/pages/project-source'
import { RepositoriesPage } from '@/pages/repositories'
import { BlogPage } from '@/pages/blog'
import { BlogDetailPage } from '@/pages/blog-detail'
import { BlogEditPage } from '@/pages/blog-edit'
import { AboutPage } from '@/pages/about'
import { ContactPage } from '@/pages/contact'
import { SettingsPage } from '@/pages/settings'
import '@/styles/globals.css'

// 创建React Query客户端
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5分钟
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/:id" element={<ProjectDetailPage />} />
              <Route path="projects/:id/source" element={<ProjectSourcePage />} />
              <Route path="repositories" element={<RepositoriesPage />} />
              <Route path="blog" element={<BlogPage />} />
              <Route path="blog/:slug" element={<BlogDetailPage />} />
              <Route path="blog/edit/:id" element={<BlogEditPage />} />
              <Route path="blog/new" element={<BlogEditPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="favorites" element={<ProjectsPage />} />
              <Route path="snippets" element={<BlogPage />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  )
}

export default App