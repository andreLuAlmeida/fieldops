
// Responsável pela comunicação com a API de clientes,
// conversão dos dados e operações do CRUD simples.

import { apiRequest } from './api'

import type {
  Client,
  ClientInput,
  ClientType,
} from '../types/client'

import { getSession } from './authService'

interface ApiClient {
  id: string
  empresaId: string
  tipo: ClientType
  nome: string
  documento: string
  email: string | null
  telefone: string | null
}

// Compatibilidade temporária com o módulo de ordens.
let cachedClients: Client[] = []

function mapClient(cliente: ApiClient): Client {
  return {
    id: cliente.id,
    companyId: cliente.empresaId,
    type: cliente.tipo,
    name: cliente.nome,
    document: cliente.documento,
    email: cliente.email ?? '',
    phone: cliente.telefone ?? '',
  }
}

function mapInput(data: ClientInput) {
  return {
    tipo: data.type,
    nome: data.name,
    documento: data.document,
    email: data.email,
    telefone: data.phone,
  }
}

// Compatibilidade com os módulos ainda não integrados.
export function getClients(): Client[] {
  const user = getSession()

  if (!user || user.role !== 'ADMIN') {
    throw new Error('Operação não autorizada.')
  }

  return cachedClients.filter(
    (client) => client.companyId === user.companyId,
  )
}

export function getClient(id: string): Client {
  const client = getClients().find(
    (item) => item.id === id,
  )

  if (!client) {
    throw new Error('Cliente não encontrado.')
  }

  return client
}

// RF006: consultar clientes diretamente no backend.
export async function fetchClients(): Promise<Client[]> {
  const data = await apiRequest<ApiClient[]>('/clientes')

  cachedClients = data.map(mapClient)

  return cachedClients
}

export async function fetchClient(
  id: string,
): Promise<Client> {
  const data = await apiRequest<ApiClient>(
    `/clientes/${id}`,
  )

  return mapClient(data)
}

// RF005: cadastrar cliente.
export async function createClient(
  data: ClientInput,
): Promise<Client> {
  const response = await apiRequest<ApiClient>(
    '/clientes',
    {
      method: 'POST',
      body: JSON.stringify(mapInput(data)),
    },
  )

  const client = mapClient(response)

  cachedClients = [...cachedClients, client]

  return client
}

// RF007: alterar cliente.
export async function updateClient(
  id: string,
  data: ClientInput,
): Promise<Client> {
  const response = await apiRequest<ApiClient>(
    `/clientes/${id}`,
    {
      method: 'PUT',
      body: JSON.stringify(mapInput(data)),
    },
  )

  const client = mapClient(response)

  cachedClients = cachedClients.map((item) =>
    item.id === id ? client : item,
  )

  return client
}

// RF008: excluir cliente.
export async function deleteClient(
  id: string,
): Promise<void> {
  await apiRequest<void>(`/clientes/${id}`, {
    method: 'DELETE',
  })

  cachedClients = cachedClients.filter(
    (item) => item.id !== id,
  )
}
