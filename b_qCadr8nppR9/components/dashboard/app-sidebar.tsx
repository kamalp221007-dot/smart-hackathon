'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  MessageSquare,
  Wallet,
  Settings,
  Bell,
  HelpCircle,
  LogOut,
  Search,
  Briefcase,
  Star,
  TrendingUp,
  Calendar,
  ChevronDown,
} from 'lucide-react'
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
  SidebarSeparator,
} from '@/components/ui/sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { LogoutButton } from '@/components/logout-button'
import { ThemeToggleSimple } from '@/components/theme-toggle'
import type { UserRole } from '@/lib/types'

interface AppSidebarProps {
  userRole: UserRole
  user: {
    name: string
    email: string
    avatar?: string
  }
}

const clientNavItems = [
  { title: 'Dashboard', icon: LayoutDashboard, href: '/client/dashboard' },
  { title: 'My Projects', icon: FolderKanban, href: '/client/projects', badge: 3 },
  { title: 'Find Talent', icon: Search, href: '/client/talent' },
  { title: 'Messages', icon: MessageSquare, href: '/client/messages', badge: 4 },
  { title: 'Payments', icon: Wallet, href: '/client/payments' },
]

const professionalNavItems = [
  { title: 'Dashboard', icon: LayoutDashboard, href: '/professional/dashboard' },
  { title: 'Opportunities', icon: Briefcase, href: '/professional/opportunities', badge: 12 },
  { title: 'My Projects', icon: FolderKanban, href: '/professional/projects' },
  { title: 'My Roles', icon: Users, href: '/professional/roles' },
  { title: 'Messages', icon: MessageSquare, href: '/professional/messages', badge: 2 },
  { title: 'Earnings', icon: Wallet, href: '/professional/earnings' },
]

const getSecondaryNavItems = (userRole: UserRole) => [
  { title: 'Requests', icon: Bell, href: `/${userRole}/requests` },
  { title: 'Settings', icon: Settings, href: `/${userRole}/settings` },
  { title: 'Help & Support', icon: HelpCircle, href: '/help' },
]

export function AppSidebar({ userRole, user }: AppSidebarProps) {
  const pathname = usePathname()
  const navItems = userRole === 'client' ? clientNavItems : professionalNavItems
  const secondaryNavItems = getSecondaryNavItems(userRole)

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-white">F</span>
          </div>
          <span className="text-lg font-semibold text-gradient group-data-[collapsible=icon]:hidden">
            Freeklix
          </span>
        </Link>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {userRole === 'client' ? 'Client Portal' : 'Professional Portal'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.title}
                  >
                    <Link href={item.href}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                      {item.badge && (
                        <Badge 
                          variant="secondary" 
                          className="ml-auto h-5 min-w-5 px-1.5 text-xs"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>Support</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <Link href={item.href}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="w-full">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="text-xs">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-left group-data-[collapsible=icon]:hidden">
                    <span className="text-sm font-medium truncate max-w-[120px]">
                      {user.name}
                    </span>
                    <span className="text-xs text-muted-foreground truncate max-w-[120px]">
                      {user.email}
                    </span>
                  </div>
                  <ChevronDown className="ml-auto h-4 w-4 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <div className="flex items-center gap-2 p-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="text-xs text-muted-foreground">{user.email}</span>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Account Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Bell className="mr-2 h-4 w-4" />
                  Notifications
                </DropdownMenuItem>
                <div className="flex items-center justify-between px-2 py-1.5">
                  <span className="text-sm">Theme</span>
                  <ThemeToggleSimple />
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive p-0">
                  <LogoutButton className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </LogoutButton>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
