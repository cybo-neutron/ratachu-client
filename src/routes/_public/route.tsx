import * as React from "react"
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { Zap, Sun, Moon, Menu } from "lucide-react"

export const Route = createFileRoute('/_public')({
  component: RouteComponent,
})

function RouteComponent() {
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = React.useState(false)

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/blogs", label: "Blogs" },
    { to: "/about", label: "About" },
  ] as const

  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium Glassmorphism Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo with Pikachu-Yellow Zap Icon */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center p-1.5 bg-amber-500/10 border border-amber-500/30 group-hover:border-amber-500/60 group-hover:bg-amber-500/20 transition-all duration-300">
              <Zap className="size-5 text-amber-500 group-hover:scale-110 transition-transform duration-300 fill-amber-500/20" />
            </div>
            <span className="font-bold text-lg tracking-wider text-foreground group-hover:text-amber-500 transition-colors duration-300">
              RATACHU
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeProps={{
                  className: "text-primary border-primary",
                }}
                inactiveProps={{
                  className: "text-muted-foreground hover:text-foreground hover:border-muted-foreground/30",
                }}
                className="text-xs font-semibold uppercase tracking-wider py-1.5 border-b-2 border-transparent transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Area (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="relative overflow-hidden group/theme"
              title="Toggle theme"
            >
              <Sun className="size-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 group-hover/theme:text-amber-500" />
              <Moon className="absolute size-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 group-hover/theme:text-indigo-400" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Login Button */}
            <Button asChild variant="default" size="sm" className="px-4 font-semibold uppercase tracking-wider">
              <Link to="/auth/login">Login</Link>
            </Button>
          </div>

          {/* Mobile Navigation Trigger */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Mobile Theme Toggle */}
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="size-8"
            >
              <Sun className="size-[1.1rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute size-[1.1rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>

            {/* Hamburger Sheet Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="size-8">
                  <Menu className="size-[1.1rem]" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-70 p-6 border-l border-border bg-background flex flex-col justify-between">
                <div className="space-y-6">
                  <SheetHeader className="p-0 text-left">
                    <SheetTitle className="flex items-center gap-2">
                      <Zap className="size-5 text-amber-500 fill-amber-500/20" />
                      <span className="font-bold tracking-wider text-base">RATACHU</span>
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-4 mt-6">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.to}>
                        <Link
                          to={link.to}
                          activeProps={{
                            className: "text-primary border-l-2 border-primary pl-3",
                          }}
                          inactiveProps={{
                            className: "text-muted-foreground hover:text-foreground pl-3 border-l-2 border-transparent",
                          }}
                          className="text-sm font-semibold uppercase tracking-wider py-2 transition-all duration-200"
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-border flex flex-col gap-3">
                  <SheetClose asChild>
                    <Button asChild variant="default" className="w-full font-semibold uppercase tracking-wider py-5">
                      <Link to="/app">Login</Link>
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </header>

      {/* Main content body with fade-in animation */}
      <main className="grow animate-fade-in">
        <Outlet />
      </main>
    </div>
  )
}

