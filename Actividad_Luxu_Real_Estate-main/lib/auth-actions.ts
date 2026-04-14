'use client'

import { supabase } from './supabase'

export async function signInWithGithub() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: `${window.location.origin}/`,
    },
  })

  if (error) {
    console.error('Error signing in with GitHub:', error.message)
    return { error }
  }

  return { success: true }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) {
    console.error('Error signing out:', error.message)
    return { error }
  }
  return { success: true }
}
