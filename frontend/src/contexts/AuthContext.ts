// Responsável por definir o contexto global de autenticação
// e o contrato das operações disponibilizadas aos componentes.

import { createContext } from 'react'
import type { User } from '../types/auth'

interface AuthContextData {
  user: User | null

  loading: boolean

  signIn: (
    email: string,
    password: string,
  ) => Promise<User>

  signOut: () => Promise<void>

  refreshUser: () => void
}

export const AuthContext =
  createContext<AuthContextData | null>(null)
