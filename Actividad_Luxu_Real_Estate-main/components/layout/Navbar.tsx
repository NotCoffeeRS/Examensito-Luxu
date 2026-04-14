'use client'

import * as React from 'react'
import Link from 'next/link'
import { Search, Bell, Menu, X, Github, LogOut, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { signInWithGithub, signOut } from '@/lib/auth-actions'
import { User as SupabaseUser } from '@supabase/supabase-js'

const navLinks = [
  { title: 'Buy', href: '#' },
  { title: 'Rent', href: '#' },
  { title: 'Sell', href: '#' },
  { title: 'Saved Homes', href: '#' },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [user, setUser] = React.useState<SupabaseUser | null>(null)

  React.useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const handleLogin = async () => {
    await signInWithGithub()
  }

  const handleLogout = async () => {
    await signOut()
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-luxury-border bg-white">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <span className="text-xl font-semibold tracking-widest text-luxury-dark font-[Montserrat]">LUXE ESTATES</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.title} 
              href={link.href}
              className="text-sm font-normal text-[#6B7280] hover:text-luxury-blue transition-colors duration-200 font-[Inter]"
            >
              {link.title}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="text-[#6B7280] hover:text-luxury-blue">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-[#6B7280] hover:text-luxury-blue relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-luxury-accent" />
            </Button>
          </div>
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-luxury-dark font-[Inter]">
                <User className="h-4 w-4" />
                <span className="max-w-[100px] truncate">{user.user_metadata.full_name || user.email}</span>
              </div>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                size="sm"
                className="border-luxury-border text-luxury-dark hover:text-luxury-accent transition-colors flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </Button>
            </div>
          ) : (
            <Button 
              onClick={handleLogin}
              className="bg-luxury-blue text-white rounded-sm hover:opacity-90 transition-opacity px-6 font-[Inter] flex items-center gap-2"
            >
              <Github className="h-4 w-4" />
              Sign In
            </Button>
          )}

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-luxury-border bg-white px-4 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="block text-base font-normal text-[#6B7280] hover:text-luxury-blue font-[Inter]"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.title}
            </Link>
          ))}
          <div className="flex flex-col gap-4 pt-2">
            {user ? (
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="w-full border-luxury-border text-luxury-dark flex items-center gap-2 justify-center"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            ) : (
              <Button 
                onClick={handleLogin}
                className="w-full bg-luxury-blue text-white flex items-center gap-2 justify-center"
              >
                <Github className="h-4 w-4" />
                Sign In with GitHub
              </Button>
            )}
            <div className="flex space-x-4">
              <Button variant="outline" size="icon" className="text-[#6B7280]">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="text-[#6B7280]">
                <Bell className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
