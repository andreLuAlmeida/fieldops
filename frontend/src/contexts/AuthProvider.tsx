
// Responsável por gerenciar o estado global
// da autenticação e da sessão do usuário.

import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { AuthContext } from './AuthContext'

import {
  login,
  logout,
  getSession,
  validateSession,
} from '../services/authService'

import type { User } from '../types/auth'

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [user, setUser] =
    useState<User | null>(null)

  const [loading, setLoading] =
    useState(true)

  // Validar a sessão ao carregar a aplicação.
  useEffect(() => {
    let active = true

    validateSession().then((authenticatedUser) => {
      if (active) {
        setUser(authenticatedUser)
        setLoading(false)
      }
    })

    return () => {
      active = false
    }
  }, [])

  // Atualizar o estado após a autenticação.
  async function signIn(
    email: string,
    password: string,
  ) {
    const authenticatedUser = await login(
      email,
      password,
    )

    setUser(authenticatedUser)

    return authenticatedUser
  }

  // Encerrar a sessão e limpar o estado global.
  async function signOut() {
    await logout()

    setUser(null)
  }

  function refreshUser() {
    setUser(getSession())
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signOut,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
