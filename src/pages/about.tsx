import * as React from "react"
import { motion } from "framer-motion"
import {
  Code,
  Palette,
  Database,
  Server,
  Smartphone,
  Globe,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  Coffee,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const skills = {
  frontend: [
    { name: "React", level: 90, color: "bg-blue-500" },
    { name: "TypeScript", level: 85, color: "bg-blue-600" },
    { name: "Vue.js", level: 80, color: "bg-green-500" },
    { name: "Next.js", level: 75, color: "bg-gray-900" },
    { name: "Tailwind CSS", level: 90, color: "bg-cyan-500" },
  ],
  backend: [
    { name: "Python", level: 90, color: "bg-yellow-500" },
    { name: "Node.js", level: 80, color: "bg-green-600" },
    { name: "Flask", level: 85, color: "bg-gray-600" },
    { name: "Django", level: 75, color: "bg-green-700" },
    { name: "FastAPI", level: 80, color: "bg-teal-500" },
  ],
  database: [
    { name: "PostgreSQL", level: 85, color: "bg-blue-700" },
    { name: "MySQL", level: 80, color: "bg-orange-500" },
    { name: "MongoDB", level: 75, color: "bg-green-600" },
    { name: "Redis", level: 70, color: "bg-red-500" },
  ],
  tools: [
    { name: "Git", level: 90, color: "bg-orange-600" },
    { name: "Docker", level: 80, color: "bg-blue-600" },
    { name: "AWS", level: 70, color: "bg-orange-400" },
    { name: "Linux", level: 85, color: "bg-yellow-600" },
  ],
}

const experience = [
  {
    title: "全栈开发工程师",
    company: "科技公司",
    period: "2022 - 至今",
    description: "负责大型Web应用的前后端开发，主导技术选型和架构设计。",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    title: "前端开发工程师",
    company: "互联网公司",
    period: "2020 - 2022",
    description: "专注于用户界面开发和用户体验优化，参与多个重要项目。",
    technologies: ["Vue.js", "TypeScript", "Element Plus"],
  },
  {
    title: "软件开发实习生",
    company: "软件公司",
    period: "2019 - 2020",
    description: "参与Web应用开发，学习现代开发流程和团队协作。",
    technologies: ["JavaScript", "Python", "MySQL"],
  },
]

const interests = [
  { name: "开源贡献", icon: Github, description: "积极参与开源项目" },
  { name: "技术写作", icon: BookOpen, description: "分享技术经验和见解" },
  { name: "代码审查", icon: Code, description: "帮助团队提高代码质量" },
  { name: "学习新技术", icon: Award, description: "持续学习前沿技术" },
]

export function AboutPage() {
  return (
    <div className="min-h-screen p-8 space-y-8">
      {/* 测试标题 */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">关于我页面</h1>
        <p className="text-lg text-muted-foreground">
          个人简介和技能展示 - 测试页面正常工作
        </p>
      </div>
      
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-12"
      >
        <div className="relative mx-auto mb-8">
          <div className="h-32 w-32 mx-auto rounded-full gradient-bg flex items-center justify-center">
            <Code className="h-16 w-16 text-white" />
          </div>
          <div className="absolute -bottom-2 -right-2 h-8 w-8 bg-green-500 rounded-full border-4 border-background"></div>
        </div>
        <h1 className="text-4xl font-bold mb-4">关于我</h1>
        <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
          我是一名充满激情的全栈开发工程师，专注于创造优雅、高效的Web应用。
          拥有丰富的前后端开发经验，热爱技术分享和开源贡献。
        </p>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>中国</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>5年经验</span>
          </div>
          <div className="flex items-center gap-1">
            <Coffee className="h-4 w-4" />
            <span>咖啡爱好者</span>
          </div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold">技能专长</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, skillList], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {category === 'frontend' && <Palette className="h-5 w-5" />}
                    {category === 'backend' && <Server className="h-5 w-5" />}
                    {category === 'database' && <Database className="h-5 w-5" />}
                    {category === 'tools' && <Globe className="h-5 w-5" />}
                    {category === 'frontend' && '前端开发'}
                    {category === 'backend' && '后端开发'}
                    {category === 'database' && '数据库'}
                    {category === 'tools' && '工具与部署'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {skillList.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.05 * skillIndex }}
                        className="space-y-1"
                      >
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: 0.5 + 0.1 * skillIndex }}
                            className={`h-full ${skill.color} rounded-full`}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold">工作经历</h2>
        <div className="space-y-6">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="hover-lift">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{exp.title}</CardTitle>
                      <CardDescription className="text-base">
                        {exp.company} • {exp.period}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Interests Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold">兴趣爱好</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, index) => (
            <motion.div
              key={interest.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="hover-lift text-center">
                <CardContent className="p-6">
                  <interest.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">{interest.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {interest.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center py-12"
      >
        <h2 className="text-2xl font-bold mb-4">联系我</h2>
        <p className="text-muted-foreground mb-8">
          对合作机会感兴趣？欢迎与我联系！
        </p>
        <div className="flex justify-center gap-4">
          <Button size="lg" asChild>
            <a href="mailto:developer@example.com">
              <Mail className="mr-2 h-5 w-5" />
              发送邮件
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </a>
          </Button>
        </div>
      </motion.section>
    </div>
  )
}