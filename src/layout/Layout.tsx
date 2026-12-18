import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full p-4">
        <div className="flex items-center gap-2 mb-4">
          {/* Botão que recolhe/expande a sidebar */}
          <SidebarTrigger />
        </div>
        
        {/* Aqui entra o conteúdo das suas páginas */}
        {children}
        
      </main>
    </SidebarProvider>
  )
}
