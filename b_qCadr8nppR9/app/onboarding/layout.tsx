import { ThemeToggleSimple } from '@/components/theme-toggle'

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-accent/10 to-transparent blur-3xl" />
      </div>
      
      {/* Theme toggle */}
      <div className="fixed top-4 right-4 z-40">
        <ThemeToggleSimple />
      </div>
      
      {children}
    </div>
  )
}
