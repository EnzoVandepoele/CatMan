import { SquarePen } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Menu items.
const items = [
  {
    title: "Nouvelle conversation",
    url: "#",
    icon: SquarePen,
    onclick: () => {
      // Clear conversation
      localStorage.removeItem("qa_history");
      window.location.reload();
    }
  }
]

export function AppSidebar() {
  return (
    <Sidebar variant="floating" className="w-[var(--sidebar-width)] h-screen">
      <SidebarContent className="h-full overflow-y-auto rounded-lg">
        <SidebarGroup>
          <SidebarGroupLabel className="mb-4">Conversations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild onClick={item.onclick}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}