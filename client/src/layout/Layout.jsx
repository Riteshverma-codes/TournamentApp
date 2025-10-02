import React from "react"
import { Outlet } from "react-router-dom"
import { AppSidebar } from "@/pages/players/Sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import Headers from "@/components/Headers"

const Layout = () => {
  return (
    <div className="flex h-screen w-full bg-[#0f172a] text-white">
      {/* Sidebar */}
      <div className="hidden md:flex">
        <SidebarProvider className="w-18">
          <AppSidebar />
        </SidebarProvider>
      </div>

      {/* Right Section (Header + Content) */}
      <div className="flex flex-col flex-1 w-[100%]">
        {/* Header */}
          <Headers /> 
        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
