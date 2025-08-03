import * as React from "react"
import { motion } from "framer-motion"
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Monitor,
  Moon,
  Sun,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useThemeStore } from "@/store/theme"
import { useToast } from "@/hooks/use-toast"

const settings = {
  profile: {
    username: "developer",
    email: "developer@example.com",
    bio: "全栈开发工程师，热爱技术，专注于创造优雅的代码解决方案。",
    website: "https://example.com",
    github: "https://github.com/developer",
    location: "中国",
  },
  preferences: {
    theme: "system",
    language: "zh-CN",
    timezone: "Asia/Shanghai",
    emailNotifications: true,
    browserNotifications: false,
    marketingEmails: false,
    projectUpdates: true,
  },
  privacy: {
    profileVisibility: "public",
    showEmail: false,
    showLocation: true,
    analyticsOptIn: true,
  },
  security: {
    twoFactorEnabled: false,
    sessionTimeout: "24",
    loginAlerts: true,
  },
}

export function SettingsPage() {
  const { theme, setTheme } = useThemeStore()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = React.useState(false)
  const [formData, setFormData] = React.useState(settings)

  const handleSave = async () => {
    setIsLoading(true)
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      toast({
        title: "设置已保存",
        description: "您的设置已成功更新。",
        variant: "success",
      })
    } catch (error) {
      toast({
        title: "保存失败",
        description: "请稍后重试。",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleThemeChange = (value: string) => {
    setTheme(value as any)
    setFormData(prev => ({
      ...prev,
      preferences: { ...prev.preferences, theme: value }
    }))
  }

  return (
    <div className="min-h-screen p-8 space-y-8">
      {/* 测试标题 */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">设置页面</h1>
        <p className="text-lg text-muted-foreground">
          用户设置和偏好配置 - 测试页面正常工作
        </p>
      </div>
      
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2">设置</h1>
        <p className="text-muted-foreground">
          管理您的账户设置和偏好配置
        </p>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <Card>
            <CardContent className="p-4">
              <nav className="space-y-1">
                {[
                  { id: "profile", label: "个人资料", icon: User },
                  { id: "preferences", label: "偏好设置", icon: Palette },
                  { id: "notifications", label: "通知设置", icon: Bell },
                  { id: "privacy", label: "隐私设置", icon: Eye },
                  { id: "security", label: "安全设置", icon: Shield },
                ].map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-center gap-3 px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </a>
                ))}
              </nav>
            </CardContent>
          </Card>
        </motion.div>

        {/* Settings Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-3 space-y-6"
        >
          {/* Profile Settings */}
          <Card id="profile">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                个人资料
              </CardTitle>
              <CardDescription>
                更新您的个人信息和公开资料
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">用户名</Label>
                  <Input
                    id="username"
                    value={formData.profile.username}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      profile: { ...prev.profile, username: e.target.value }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.profile.email}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      profile: { ...prev.profile, email: e.target.value }
                    }))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bio">个人简介</Label>
                <Textarea
                  id="bio"
                  value={formData.profile.bio}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    profile: { ...prev.profile, bio: e.target.value }
                  }))}
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="website">个人网站</Label>
                  <Input
                    id="website"
                    value={formData.profile.website}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      profile: { ...prev.profile, website: e.target.value }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="github">GitHub</Label>
                  <Input
                    id="github"
                    value={formData.profile.github}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      profile: { ...prev.profile, github: e.target.value }
                    }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card id="preferences">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                偏好设置
              </CardTitle>
              <CardDescription>
                自定义您的使用体验
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>主题</Label>
                  <Select value={theme} onValueChange={handleThemeChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">
                        <div className="flex items-center gap-2">
                          <Sun className="h-4 w-4" />
                          浅色主题
                        </div>
                      </SelectItem>
                      <SelectItem value="dark">
                        <div className="flex items-center gap-2">
                          <Moon className="h-4 w-4" />
                          深色主题
                        </div>
                      </SelectItem>
                      <SelectItem value="system">
                        <div className="flex items-center gap-2">
                          <Monitor className="h-4 w-4" />
                          跟随系统
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>语言</Label>
                    <Select value={formData.preferences.language}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="zh-CN">简体中文</SelectItem>
                        <SelectItem value="en-US">English</SelectItem>
                        <SelectItem value="ja-JP">日本語</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>时区</Label>
                    <Select value={formData.preferences.timezone}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Shanghai">Asia/Shanghai</SelectItem>
                        <SelectItem value="America/New_York">America/New_York</SelectItem>
                        <SelectItem value="Europe/London">Europe/London</SelectItem>
                        <SelectItem value="Asia/Tokyo">Asia/Tokyo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card id="notifications">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                通知设置
              </CardTitle>
              <CardDescription>
                配置您希望接收的通知类型
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  key: "emailNotifications",
                  label: "邮件通知",
                  description: "接收重要更新的邮件通知"
                },
                {
                  key: "browserNotifications",
                  label: "浏览器通知",
                  description: "在浏览器中显示实时通知"
                },
                {
                  key: "projectUpdates",
                  label: "项目更新",
                  description: "项目状态变更时发送通知"
                },
                {
                  key: "marketingEmails",
                  label: "营销邮件",
                  description: "接收产品更新和推广信息"
                },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">{item.label}</Label>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <Switch
                    checked={formData.preferences[item.key as keyof typeof formData.preferences] as boolean}
                    onCheckedChange={(checked) => setFormData(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, [item.key]: checked }
                    }))}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card id="privacy">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                隐私设置
              </CardTitle>
              <CardDescription>
                控制您的信息可见性
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>个人资料可见性</Label>
                <Select value={formData.privacy.profileVisibility}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">公开</SelectItem>
                    <SelectItem value="private">私有</SelectItem>
                    <SelectItem value="friends">仅好友</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {[
                { key: "showEmail", label: "显示邮箱地址" },
                { key: "showLocation", label: "显示位置信息" },
                { key: "analyticsOptIn", label: "参与数据分析" },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <Label className="text-base">{item.label}</Label>
                  <Switch
                    checked={formData.privacy[item.key as keyof typeof formData.privacy] as boolean}
                    onCheckedChange={(checked) => setFormData(prev => ({
                      ...prev,
                      privacy: { ...prev.privacy, [item.key]: checked }
                    }))}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Security */}
          <Card id="security">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                安全设置
              </CardTitle>
              <CardDescription>
                保护您的账户安全
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">双重认证</Label>
                  <p className="text-sm text-muted-foreground">
                    为您的账户添加额外安全层
                  </p>
                </div>
                <Switch
                  checked={formData.security.twoFactorEnabled}
                  onCheckedChange={(checked) => setFormData(prev => ({
                    ...prev,
                    security: { ...prev.security, twoFactorEnabled: checked }
                  }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label>会话超时时间（小时）</Label>
                <Select value={formData.security.sessionTimeout}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 小时</SelectItem>
                    <SelectItem value="8">8 小时</SelectItem>
                    <SelectItem value="24">24 小时</SelectItem>
                    <SelectItem value="168">7 天</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <Label className="text-base">登录提醒</Label>
                <Switch
                  checked={formData.security.loginAlerts}
                  onCheckedChange={(checked) => setFormData(prev => ({
                    ...prev,
                    security: { ...prev.security, loginAlerts: checked }
                  }))}
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex gap-4">
            <Button
              onClick={handleSave}
              disabled={isLoading}
              loading={isLoading}
              size="lg"
            >
              <Save className="mr-2 h-4 w-4" />
              保存设置
            </Button>
            <Button
              variant="outline"
              onClick={() => setFormData(settings)}
              size="lg"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              重置
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}