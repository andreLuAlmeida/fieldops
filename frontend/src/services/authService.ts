// Responsável pela autenticação, gerenciamento da sessão
// e comunicação com os endpoints de segurança do backend.

import { mockCompanies, mockUsers } from '../mocks/auth'

import type {
  Company,
  User,
  MockUser,
  CompanyRegistration,
  UserRole,
} from '../types/auth'

import {
  apiRequest,
  getToken,
  setToken,
  removeToken,
} from './api'

const USERS_KEY = 'fieldops:users'
const USER_KEY = 'fieldops:authenticated-user'
const COMPANY_KEY = 'fieldops:authenticated-company'

// Estrutura do usuário retornado pela API.
interface ApiUser {
  id: string
  empresaId: string
  nome: string
  email: string
  perfil: UserRole
  ativo: boolean
  avatarUrl?: string | null
}

// Estrutura da empresa retornada pela API.
interface ApiCompany {
  id: string
  nome: string
  cnpj: string
}

// Estrutura da sessão autenticada.
interface ApiSession {
  usuario: ApiUser
  empresa: ApiCompany
}

interface ApiLogin extends ApiSession {
  token: string
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)

    return value
      ? JSON.parse(value) as T
      : fallback
  } catch {
    return fallback
  }
}

// Compatibilidade temporária com os módulos da Sprint 3.
export function getUsers(): MockUser[] {
  return readStorage(USERS_KEY, mockUsers)
}

export function saveUsers(users: MockUser[]) {
  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users),
  )
}

export function getCompanies(): Company[] {
  const value = sessionStorage.getItem(COMPANY_KEY)

  return value
    ? [JSON.parse(value) as Company]
    : mockCompanies
}

// Converter o usuário da API para o formato do frontend.
function mapUser(usuario: ApiUser): User {
  const avatar = localStorage.getItem(
    `fieldops:avatar:${usuario.id}`,
  )

  return {
    id: usuario.id,
    companyId: usuario.empresaId,
    name: usuario.nome,
    email: usuario.email,
    role: usuario.perfil,
    active: usuario.ativo,
    avatar: avatar ?? usuario.avatarUrl ?? undefined,
  }
}

// Armazenar os dados públicos da sessão.
function saveSession(data: ApiSession): User {
  const user = mapUser(data.usuario)

  const company: Company = {
    id: data.empresa.id,
    name: data.empresa.nome,
    cnpj: data.empresa.cnpj,
    phone: '',
  }

  sessionStorage.setItem(
    USER_KEY,
    JSON.stringify(user),
  )

  sessionStorage.setItem(
    COMPANY_KEY,
    JSON.stringify(company),
  )

  return user
}

function clearSession() {
  removeToken()

  sessionStorage.removeItem(USER_KEY)
  sessionStorage.removeItem(COMPANY_KEY)
  sessionStorage.removeItem('fieldops:session')
}

// RF002: autenticar usuário através da API REST.
export async function login(
  email: string,
  password: string,
): Promise<User> {
  const data = await apiRequest<ApiLogin>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email,
      senha: password,
    }),
  })

  setToken(data.token)

  return saveSession(data)
}

// Recuperar os dados locais da sessão.
export function getSession(): User | null {
  if (!getToken()) return null

  try {
    const value = sessionStorage.getItem(USER_KEY)

    return value
      ? JSON.parse(value) as User
      : null
  } catch {
    return null
  }
}

// Validar a sessão diretamente no backend.
export async function validateSession(): Promise<User | null> {
  if (!getToken()) return null

  try {
    const data = await apiRequest<ApiSession>(
      '/auth/sessao',
    )

    return saveSession(data)

  } catch {
    clearSession()

    return null
  }
}

// RF003: revogar a sessão no servidor.
export async function logout(): Promise<void> {
  if (getToken()) {
    await apiRequest<void>('/auth/logout', {
      method: 'POST',
    })
  }

  clearSession()
}

// RF001: cadastrar empresa e administrador.
export async function registerCompany(
  data: CompanyRegistration,
): Promise<void> {
  await apiRequest('/empresas', {
    method: 'POST',
    body: JSON.stringify({
      nomeEmpresa: data.companyName,
      cnpj: data.cnpj,
      nomeAdministrador: data.adminName,
      email: data.email,
      senha: data.password,
    }),
  })
}

// RF004: alterar senha e invalidar a sessão atual.
export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  if (getSession()?.id !== userId) {
    throw new Error('Operação não autorizada.')
  }

  await apiRequest('/auth/senha', {
    method: 'PUT',
    body: JSON.stringify({
      senhaAtual: currentPassword,
      novaSenha: newPassword,
    }),
  })

  clearSession()
}

// Preferência visual armazenada localmente.
export function updateAvatar(
  userId: string,
  avatar?: string,
) {
  const user = getSession()

  if (!user || user.id !== userId) {
    throw new Error('Operação não autorizada.')
  }

  const key = `fieldops:avatar:${userId}`

  if (avatar) {
    localStorage.setItem(key, avatar)
  } else {
    localStorage.removeItem(key)
  }

  const updated = { ...user, avatar }

  sessionStorage.setItem(
    USER_KEY,
    JSON.stringify(updated),
  )

  return updated
}
