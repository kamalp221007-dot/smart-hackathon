import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/dashboard/app-sidebar'
import { mockCurrentProfessional } from '@/lib/mock-data'

export default function ProfessionalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar 
        userRole="professional" 
        user={{
          name: mockCurrentProfessional.name,
          email: mockCurrentProfessional.email,
          avatar: mockCurrentProfessional.avatar,
        }}
      />
      <SidebarInset className="flex flex-col">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
