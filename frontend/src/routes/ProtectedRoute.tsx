
// Responsável por proteger as rotas do frontend
// conforme a sessão e o perfil de acesso do usuário.

import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import type { UserRole } from '../types/auth'

export function ProtectedRoute({
  role,
}: {
  role?: UserRole
}) {
  const { user, loading } = useAuth()

  // Aguardar a validação da sessão.
  if (loading) {
    return (
      <div className="p-10 text-center text-muted">
        Validando sessão...
      </div>
    )
  }

  // RN009 e RN010: impedir acesso sem autenticação.
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // RN008: controlar acesso conforme o perfil.
  if (role && user.role !== role) {
    return (
      <Navigate
        to={user.role === 'ADMIN'
          ? '/admin'
          : '/tecnico'}
        replace
      />
    )
  }

  return <Outlet />
}
