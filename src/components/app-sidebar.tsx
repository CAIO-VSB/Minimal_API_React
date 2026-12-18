import { Home, Inbox } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Itens do menu
const items = [
  { title: "Início", url: "/geral", icon: Home },
  { title: "Resumo geral", url: "/resumo", icon: Inbox },
]

export function AppSidebar() {
  return (
    <Sidebar>
      {/* Topo da Sidebar */}
      <SidebarHeader className="p-4 font-bold text-lg">
        Minimal API
      </SidebarHeader>

      {/* Conteúdo Principal */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navegação</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton render={<a href={item.url} />}>
                    <item.icon />
                    {item.title}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Rodapé da Sidebar */}
      <SidebarFooter className="p-4 text-sm text-muted-foreground text-center">
        v1.0.0
      </SidebarFooter>
    </Sidebar>
  )
}
