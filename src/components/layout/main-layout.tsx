import * as React from "react"
import { Outlet } from "react-router-dom"
import { motion } from "framer-motion"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { useSidebarStore } from "@/store/sidebar"
import { Toaster } from "@/components/ui/toaster"

export function MainLayout() {
  const { isCollapsed } = useSidebarStore()

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="flex flex-col">
        <Header />
        <motion.main
          initial={false}
          animate={{
            marginLeft: isCollapsed ? 64 : 256,
          }}
          transition={{
            duration: 0.3,
            ease: "easeInOut",
          }}
          className="flex-1 p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-7xl"
          >
            <Outlet />
          </motion.div>
        </motion.main>
      </div>
      <Toaster />
    </div>
  )
}