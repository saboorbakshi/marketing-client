import "../../styles/globals.css"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"
import Providers from "@/components/Providers"
import { Toaster } from "@/components/ui/sonner"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <SidebarProvider>
            <AppSidebar />
            <div className="w-full flex flex-col">
              <main className="flex flex-1">{children}</main>
            </div>
          </SidebarProvider>
          <Toaster position="top-center" />
        </Providers>
      </body>
    </html>
  )
}
