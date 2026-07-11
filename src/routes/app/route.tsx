import * as React from "react"
import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useTheme } from "@/components/theme-provider"
import {
  Zap,
  Sun,
  Moon,
  MessageSquare,
  Calendar,
  Bot,
  BarChart3,
  Settings,
  LogOut,
  Sparkles,
  User,
  Shield,
  Activity,
  LibraryBig,
  Loader2,
  Building2,
  CheckIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuthStore } from "@/hooks/useAuthStore"
import { useNavigate } from "@tanstack/react-router"
import { accountService } from "@/services/account.service"
import { useAccountStore } from "@/hooks/useAccountStore"
import { toast } from "sonner"
import { useQuery } from "@tanstack/react-query"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu"

export const Route = createFileRoute('/app')({
  component: AppLayout,
})

function AppLayout() {
  const { theme, setTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()
  const checkAuth = useAuthStore((state) => state.checkAuth)

  React.useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const { user, isAuthenticated, isLoading, logout } = useAuthStore()
  const [isVerifyingAccount, setIsVerifyingAccount] = React.useState(true)
  const [isProfileOpen, setIsProfileOpen] = React.useState(false)

  React.useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated && !isVerifyingAccount) {
        navigate({ to: '/auth/login' })
      } else {
        accountService.getUserAccounts()
          .then((accounts) => {
            if (accounts.length === 0) {
              navigate({ to: '/auth/create-account' })
            } else {
              // Ensure we have an active account selected in our store
              const currentAccount = useAccountStore.getState().currentAccount
              const exists = currentAccount && accounts.some(a => a.id === currentAccount.id)
              if (!exists) {
                useAccountStore.getState().setCurrentAccount(accounts[0])
              }
              setIsVerifyingAccount(false)
            }
          })
          .catch(() => {
            setIsVerifyingAccount(false)
          })
      }
    }
  }, [isLoading, isAuthenticated, navigate])

  const currentAccount = useAccountStore((state) => state.currentAccount)
  const setCurrentAccount = useAccountStore((state) => state.setCurrentAccount)
  const clearAccount = useAccountStore((state) => state.clearAccount)

  const { data: accountsList = [] } = useQuery({
    queryKey: ['userAccounts'],
    queryFn: () => accountService.getUserAccounts(),
    enabled: isAuthenticated,
  })

  const handleSignOut = async () => {
    try {
      await logout()
      clearAccount()
      toast.success('Logged out successfully')
      navigate({ to: '/auth/login' })
    } catch {
      toast.error('Logout failed')
    }
  }

  if (isLoading || (isAuthenticated && isVerifyingAccount)) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background text-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  const userInitials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase()
    : "U"
  const userFullName = user ? `${user.firstName} ${user.lastName}` : "User"
  const userEmail = user?.email || "user@example.com"
  const userAvatar = user?.avatarUrl || ""

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const navItems = [
    { to: "/app/chats", label: "Chats", icon: MessageSquare },
    { to: "/app/appointments", label: "Appointments", icon: Calendar },
    { to: "/app/agents", label: "AI Agents", icon: Bot },
    { to: "/app/knowledge-base", label: "Knowledge Base", icon: LibraryBig },
    { to: "/app/metrics", label: "Metrics", icon: BarChart3 },
    { to: "/app/settings", label: "Settings", icon: Settings },
  ]

  // Get current section label based on URL path
  const currentPath = location.pathname
  const currentItem = navItems.find((item) => currentPath.startsWith(item.to))
  const currentLabel = currentItem ? currentItem.label : "Dashboard"

  return (
    <div className="">

      <SidebarProvider defaultOpen={true} >
        {/* Dialog for Profile Details wrapped as root-level handler */}
        <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
          <Sidebar collapsible="icon" className="border-0! backdrop-blur-2xl shadow-2xl bg-sidebar/20 [&>div]:bg-transparent select-none p-2">

            {/* Logo / Profile Trigger */}
            <SidebarHeader className=" h-14 group-data-[collapsible=icon]:p-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:items-center">
              <DialogTrigger asChild>
                <button className="flex w-full items-center gap-3 rounded-xl text-left border border-transparent hover:border-primary/20 hover:bg-primary/5 group transition-all duration-300 cursor-pointer outline-none group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0">
                  <div className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/30 group-hover:border-primary/60 group-hover:bg-primary/20 transition-all duration-300 shadow-sm shadow-primary/5 group-data-[collapsible=icon]:size-8">
                    <Zap className="text-primary fill-primary/10 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden">
                    <span className="font-bold text-sm tracking-wider text-foreground group-hover:text-primary transition-colors duration-300">
                      RATACHU
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60">
                      View Profile
                    </span>
                  </div>
                </button>
              </DialogTrigger>
            </SidebarHeader>


            {/* Navigation Links */}
            <SidebarContent className="space-y-2 w-full mt-2 ">
              <SidebarMenu className="space-y-2  bg-sidebar/20 py-2 ">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = currentPath === item.to || (item.to !== "/app" && currentPath.startsWith(item.to))
                  return (
                    <SidebarMenuItem key={item.to} className="mx-auto w-full">
                      <SidebarMenuButton asChild size="default" className="bg-sgreen-400 relative group/btn font-sans overflow-hidden">
                        <Link
                          to={item.to}
                          activeProps={{
                            className: "bg-secondary text-foreground font-bold ",
                          }}
                          inactiveProps={{
                            className: "text-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ",
                          }}
                          className="flex w-full items-center gap-3 transition-all duration-200 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0"
                        >
                          <div className={cn("flex items-center justify-center transition-transform duration-200 group-hover/btn:scale-110 p-1  rounded-sm", isActive ? 'bg-primary' : '')}>
                            <Icon size={10} className={cn(isActive ? 'text-foreground' : 'text-foreground group-hover/btn:text-foreground')} />
                          </div>
                          <span className="text-xs tracking-wider uppercase font-medium group-data-[collapsible=icon]:hidden">
                            {item.label}
                          </span>

                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarContent>

            {/* <SidebarSeparator /> */}

            {/* Footer User Widget */}
            <SidebarFooter className="bg-background/20 backdrop-blur-2xl rounded-md p-3 mt-auto group-data-[collapsible=icon]:p-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:items-center">
              <DialogTrigger asChild>
                <div className="flex w-full items-center gap-3 rounded-lg p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 cursor-pointer group group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:gap-0">
                  <Avatar className="size-8 rounded-lg border border-border group-hover:border-primary/30 transition-colors">
                    <AvatarImage src={userAvatar} alt={userFullName} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">{userInitials}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col truncate text-left group-data-[collapsible=icon]:hidden">
                    <span className="text-xs font-bold truncate">{userFullName}</span>
                    <span className="text-[10px] text-muted-foreground truncate">{userEmail}</span>
                  </div>
                </div>
              </DialogTrigger>
            </SidebarFooter>
          </Sidebar>

          {/* User Profile Dialog Content */}
          <DialogContent className="max-w-md bg-background/95 backdrop-blur-md border border-border p-6 shadow-2xl rounded-2xl select-none animate-in fade-in duration-200">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold tracking-wider">
                <User className="size-4.5 text-primary" />
                <span>USER PROFILE</span>
              </DialogTitle>
              <DialogDescription className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground/60">
                Manage your profile and review stats.
              </DialogDescription>
            </DialogHeader>

            {/* <Separator className="bg-border/60" /> */}

            {/* User Details Layout */}
            <div className="flex flex-col items-center py-4 space-y-4">
              <div className="relative">
                <Avatar className="size-20 border-2 border-primary/40 p-0.5 shadow-md shadow-primary/5">
                  <AvatarImage src={userAvatar} className="rounded-full object-cover" />
                  <AvatarFallback className="bg-primary/10 text-primary text-lg font-bold">{userInitials}</AvatarFallback>
                </Avatar>
                <div className="absolute bottom-0 right-0 rounded-full bg-primary p-1.5 border border-background shadow-sm">
                  <Sparkles className="size-3.5 text-black" />
                </div>
              </div>

              <div className="text-center space-y-1">
                <h3 className="font-bold text-lg tracking-wider text-foreground">{userFullName}</h3>
                <p className="text-xs text-muted-foreground font-medium">{userEmail}</p>

                <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/30 px-2.5 py-0.5 mt-2">
                  <Shield className="size-3 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                    AI Pokemon Master
                  </span>
                </div>
              </div>
            </div>

            {/* User Stats Grid */}
            <div className="grid grid-cols-3 gap-3 bg-sidebar/50 rounded-xl p-4 border border-border/40">
              <div className="flex flex-col items-center justify-center text-center p-2 rounded-lg bg-background/50 border border-border/30">
                <span className="text-lg font-black tracking-tight text-primary">12</span>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground/75 font-semibold mt-1">Chats</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center p-2 rounded-lg bg-background/50 border border-border/30">
                <span className="text-lg font-black tracking-tight text-primary">4</span>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground/75 font-semibold mt-1">Appts</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center p-2 rounded-lg bg-background/50 border border-border/30">
                <span className="text-lg font-black tracking-tight text-primary">3</span>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground/75 font-semibold mt-1">Agents</span>
              </div>
            </div>

            {/* <Separator className="bg-border/60" /> */}

            {/* Action Footer */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <Button variant="outline" size="sm" className="px-4 font-semibold uppercase tracking-wider text-xs gap-2">
                <Activity className="size-3.5 text-muted-foreground" />
                <span>Activity Log</span>
              </Button>

              <Button
                variant="destructive"
                size="sm"
                onClick={handleSignOut}
                className="px-4 font-semibold uppercase tracking-wider text-xs gap-2 cursor-pointer"
              >
                <LogOut className="size-3.5" />
                <span>Sign Out</span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Main Container */}
        <SidebarInset className="flex flex-col min-h-screen bg-transparent  ">

          {/* Sticky App Header */}
          <header className="sticky top-0 z-40 flex h-14 w-full items-center justify-between bg-transparent backdrop-blur-md px-4 select-none">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="hover:bg-accent hover:text-accent-foreground border border-transparent hover:border-border/60 rounded-lg p-1.5 transition-all" />

              {/* Dynamic Breadcrumbs */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60">APP</span>
                <span className="text-xs text-muted-foreground/40 font-bold">/</span>
                <span className="text-xs uppercase tracking-wider font-bold text-foreground">{currentLabel}</span>
              </div>
            </div>

            {/* Header Action Items */}
            <div className="flex items-center gap-2">

              {/* Quick Agent Status Indicator */}
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-border/50 bg-sidebar/55 px-2.5 py-1">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
                <span className="text-[9px] uppercase tracking-wider font-bold text-muted-foreground/80">
                  AI Active
                </span>
              </div>

              {/* Theme Selector */}
              <Button
                variant="outline"
                size="icon"
                onClick={toggleTheme}
                className="relative size-8 overflow-hidden group/theme cursor-pointer"
                title="Toggle theme"
              >
                <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 group-hover/theme:text-primary" />
                <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 group-hover/theme:text-indigo-400" />
                <span className="sr-only">Toggle theme</span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full border border-border hover:border-primary/30 transition-colors p-0 cursor-pointer overflow-hidden outline-none">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={userAvatar} alt={userFullName} />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">{userInitials}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{userFullName}</p>
                      <p className="text-xs leading-none text-muted-foreground">{userEmail}</p>
                      {currentAccount && (
                        <p className="text-[10px] uppercase font-bold tracking-widest text-primary mt-1">
                          Active: {currentAccount.name}
                        </p>
                      )}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem className="cursor-pointer" onClick={() => setIsProfileOpen(true)}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger className="cursor-pointer">
                        <Building2 className="mr-2 h-4 w-4" />
                        <span>Choose Account</span>
                      </DropdownMenuSubTrigger>
                      <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                          {accountsList.map((acc) => (
                            <DropdownMenuItem
                              key={acc.id}
                              className="cursor-pointer flex items-center justify-between"
                              onClick={() => {
                                setCurrentAccount(acc)
                                toast.success(`Switched to account: ${acc.name}`)
                                navigate({ to: '/app' })
                              }}
                            >
                              <span>{acc.name}</span>
                              {currentAccount?.id === acc.id && (
                                <CheckIcon className="ml-2 h-4 w-4 text-primary" />
                              )}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuSubContent>
                      </DropdownMenuPortal>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>


            </div>
          </header>

          {/* <Separator /> */}

          {/* Content Outlet with premium fade transition */}
          <main className="flex-1 p-4 md:p-6 overflow-y-auto animate-in fade-in duration-300 ">
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
