import * as React from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Send,
  MessageSquare,
  Calendar,
  Clock,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

const contactSchema = z.object({
  name: z.string().min(2, "姓名至少需要2个字符"),
  email: z.string().email("请输入有效的邮箱地址"),
  subject: z.string().min(5, "主题至少需要5个字符"),
  message: z.string().min(10, "消息至少需要10个字符"),
})

type ContactForm = z.infer<typeof contactSchema>

const contactInfo = [
  {
    icon: Mail,
    label: "邮箱",
    value: "developer@example.com",
    href: "mailto:developer@example.com",
    description: "工作邮箱，通常24小时内回复",
  },
  {
    icon: Phone,
    label: "电话",
    value: "+86 138-0000-0000",
    href: "tel:+8613800000000",
    description: "工作时间：9:00-18:00",
  },
  {
    icon: MapPin,
    label: "位置",
    value: "中国",
    href: "#",
    description: "可远程工作",
  },
]

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com",
    color: "hover:text-gray-900 dark:hover:text-gray-100",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com",
    color: "hover:text-blue-600",
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://twitter.com",
    color: "hover:text-blue-400",
  },
]

const faqs = [
  {
    question: "响应时间是多长？",
    answer: "我通常会在24小时内回复邮件，紧急项目可以通过电话联系。",
  },
  {
    question: "可以远程工作吗？",
    answer: "是的，我有丰富的远程工作经验，可以与全球团队有效协作。",
  },
  {
    question: "项目合作流程是什么？",
    answer: "首先了解需求，然后制定项目计划和时间线，定期汇报进度。",
  },
  {
    question: "支持哪些技术栈？",
    answer: "主要专注于React、Vue.js前端和Python、Node.js后端开发。",
  },
]

export function ContactPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast({
        title: "消息发送成功！",
        description: "我会尽快回复您的消息。",
        variant: "success",
      })
      
      reset()
    } catch (error) {
      toast({
        title: "发送失败",
        description: "请稍后重试或直接发送邮件。",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen p-8 space-y-8">
      {/* 测试标题 */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">联系我页面</h1>
        <p className="text-lg text-muted-foreground">
          联系表单和联系方式 - 测试页面正常工作
        </p>
      </div>
      
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-12"
      >
        <h1 className="text-4xl font-bold mb-4">联系我</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          有项目合作或技术交流的想法？欢迎随时与我联系，
          让我们一起探讨如何将您的想法变为现实。
        </p>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                发送消息
              </CardTitle>
              <CardDescription>
                填写下面的表单，我会尽快回复您
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">姓名</label>
                    <Input
                      {...register("name")}
                      placeholder="请输入您的姓名"
                      error={errors.name?.message}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">邮箱</label>
                    <Input
                      {...register("email")}
                      type="email"
                      placeholder="请输入您的邮箱"
                      error={errors.email?.message}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">主题</label>
                  <Input
                    {...register("subject")}
                    placeholder="请输入消息主题"
                    error={errors.subject?.message}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">消息内容</label>
                  <Textarea
                    {...register("message")}
                    placeholder="请详细描述您的需求或问题..."
                    rows={6}
                    className="resize-none"
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive">{errors.message.message}</p>
                  )}
                </div>
                
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  loading={isSubmitting}
                  className="w-full"
                >
                  <Send className="mr-2 h-4 w-4" />
                  发送消息
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Info & Social */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-6"
        >
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>联系方式</CardTitle>
              <CardDescription>
                多种方式与我取得联系
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{info.label}</div>
                    <a
                      href={info.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                    <p className="text-xs text-muted-foreground mt-1">
                      {info.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card>
            <CardHeader>
              <CardTitle>社交媒体</CardTitle>
              <CardDescription>
                关注我的最新动态
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-lg border border-border hover:border-primary transition-all duration-200 ${social.color}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Availability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                工作时间
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">周一 - 周五</span>
                <span className="text-sm text-muted-foreground">9:00 - 18:00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">周六 - 周日</span>
                <span className="text-sm text-muted-foreground">10:00 - 16:00</span>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t">
                <Clock className="h-4 w-4 text-green-500" />
                <span className="text-sm text-green-600">目前可接新项目</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* FAQ Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold">常见问题</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}