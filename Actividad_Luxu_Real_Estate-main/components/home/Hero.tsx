'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Github, LogOut } from 'lucide-react'
import { signInWithGithub, signOut } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import { User } from '@supabase/supabase-js'

export default function Hero() {
  const [user, setUser] = React.useState<User | null>(null)

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const handleGithubLogin = async () => {
    await signInWithGithub()
  }

  const handleLogout = async () => {
    await signOut()
  }

  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-[#0A0A0A] to-[#1B3A6B] relative overflow-hidden animate-fade-in">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
      </div>
      <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold text-white font-[Montserrat] leading-tight max-w-4xl mx-auto">
          Propiedades que definen un estilo de vida
        </h1>
        <p className="text-xl md:text-2xl text-white/80 font-light font-[Inter] max-w-2xl mx-auto">
          Descubre residencias exclusivas en las ubicaciones más prestigiosas.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button className="bg-luxury-accent text-white font-[Inter] px-8 py-6 text-lg rounded-sm hover:-translate-y-1 transition-transform duration-300">
            Explorar Propiedades
          </Button>
          {user ? (
            <Button 
              onClick={handleLogout}
              variant="outline" 
              className="border-white text-white hover:bg-white/10 font-[Inter] px-8 py-6 text-lg rounded-sm transition-colors duration-300 flex items-center gap-2"
            >
              <LogOut className="h-5 w-5" />
              Cerrar sesión
            </Button>
          ) : (
            <Button 
              onClick={handleGithubLogin}
              variant="outline" 
              className="border-white text-white hover:bg-white/10 font-[Inter] px-8 py-6 text-lg rounded-sm transition-colors duration-300 flex items-center gap-2"
            >
              <Github className="h-5 w-5" />
              Iniciar sesión con GitHub
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
