"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, User, Menu, Sun, Moon, LogOut, Settings, ShoppingBag } from "lucide-react"
import { useTheme } from "next-themes"
import { CartSheet } from "@/components/cart-sheet"
import { useAuth } from "@/contexts/auth-context"
import { useSearch } from "@/contexts/search-context"
import { useRouter } from "next/navigation"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { user, profile, signOut } = useAuth()
  const { searchQuery, setSearchQuery } = useSearch()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    window.location.href = "/"
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="h-10 w-10 relative rounded-full overflow-hidden">
              <Image
                src="/Black Gold Luxury Elegant Jewelry Logo.png"
                alt="Mittal Jewellers Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="font-bold text-xl text-foreground">Mittal Jewellers</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 ml-12">
            <Link 
              href="/" 
              className="relative text-foreground hover:text-primary transition-all duration-300 ease-in-out group py-2 px-3 rounded-md hover:bg-accent/50 nav-link nav-link-underline hover:scale-105"
            >
              <span className="relative z-10">Home</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link 
              href="/products" 
              className="relative text-foreground hover:text-primary transition-all duration-300 ease-in-out group py-2 px-3 rounded-md hover:bg-accent/50 nav-link nav-link-underline hover:scale-105"
            >
              <span className="relative z-10">Products</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link 
              href="/categories" 
              className="relative text-foreground hover:text-primary transition-all duration-300 ease-in-out group py-2 px-3 rounded-md hover:bg-accent/50 nav-link nav-link-underline hover:scale-105"
            >
              <span className="relative z-10">Categories</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link 
              href="/about" 
              className="relative text-foreground hover:text-primary transition-all duration-300 ease-in-out group py-2 px-3 rounded-md hover:bg-accent/50 nav-link nav-link-underline hover:scale-105"
            >
              <span className="relative z-10">About</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center space-x-2 flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search jewelry..." 
                className="pl-10 pr-4 w-full" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hidden sm:flex relative overflow-hidden"
              data-theme-toggle
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Cart */}
            <CartSheet />

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={profile?.avatar_url || ""} alt={profile?.full_name || ""} />
                      <AvatarFallback>
                        {profile?.full_name
                          ? profile.full_name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .toUpperCase()
                          : user.email?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      {profile?.full_name && <p className="font-medium">{profile.full_name}</p>}
                      <p className="w-[200px] truncate text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders">
                      <ShoppingBag className="mr-2 h-4 w-4" />
                      Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/auth/login">Sign In</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/auth/sign-up">Sign Up</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile Menu */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-2">
              <Link 
                href="/" 
                className="relative text-foreground hover:text-primary transition-all duration-300 ease-in-out group py-3 px-4 rounded-md hover:bg-accent/50 block nav-link nav-link-underline hover:scale-105"
              >
                <span className="relative z-10">Home</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link 
                href="/products" 
                className="relative text-foreground hover:text-primary transition-all duration-300 ease-in-out group py-3 px-4 rounded-md hover:bg-accent/50 block nav-link nav-link-underline hover:scale-105"
              >
                <span className="relative z-10">Products</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link 
                href="/categories" 
                className="relative text-foreground hover:text-primary transition-all duration-300 ease-in-out group py-3 px-4 rounded-md hover:bg-accent/50 block nav-link nav-link-underline hover:scale-105"
              >
                <span className="relative z-10">Categories</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link 
                href="/about" 
                className="relative text-foreground hover:text-primary transition-all duration-300 ease-in-out group py-3 px-4 rounded-md hover:bg-accent/50 block nav-link nav-link-underline hover:scale-105"
              >
                <span className="relative z-10">About</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
              {/* Mobile Theme Toggle */}
              <div className="pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="w-full justify-start relative overflow-hidden"
                  data-theme-toggle
                >
                  <Sun className="h-4 w-4 mr-2 rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-4 w-4 mr-2 rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100" />
                  <span className="ml-6">Toggle Theme</span>
                </Button>
              </div>
              
              <div className="pt-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input placeholder="Search jewelry..." className="pl-10 pr-4 w-full" />
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
