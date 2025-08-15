"use client"

import "../../styles/globals.css"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SidebarProvider>
          <AppSidebar />
          <div className="w-full flex flex-col">
            <main className="flex flex-1">{children}</main>
          </div>
        </SidebarProvider>
      </body>
    </html>
  )
}
