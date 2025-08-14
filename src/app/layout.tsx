"use client"

import "../../styles/globals.css"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"
import Navbar from "@/components/Navbar"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SidebarProvider>
          <AppSidebar />
          <div className="w-full flex flex-col">
            <Navbar />
            <main className="mt-[var(--navbar-height)] flex flex-1">{children}</main>
          </div>
        </SidebarProvider>
      </body>
    </html>
  )
}
