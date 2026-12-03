
// Responsável pela comunicação com a API de técnicos
// e pela conversão dos dados para o formato do frontend.

import type {
  Technician,
  TechnicianInput,
} from '../types/technician'

import { apiRequest } from './api'
import { getSession } from './authService'

interface ApiTechnician {
  id: string
  usuarioId: string
  empresaId: string
  nome: string
  email: string
  telefone: string | null
  ativo: boolean
}

let cachedTechnicians: Technician[] = []

function mapTechnician(data: ApiTechnician): Technician {
  return {
    id: data.id,
    userId: data.usuarioId,
    companyId: data.empresaId,
    name: data.nome,
    email: data.email,
    phone: data.telefone ?? '',
    active: data.ativo,
  }
}

// Compatibilidade temporária com o módulo de ordens.
export function getTechnicians(): Technician[] {
  const user = getSession()

  if (!user || user.role !== 'ADMIN') {
    throw new Error('Operação não autorizada.')
  }

  return cachedTechnicians.filter(
    item => item.companyId === user.companyId,
  )
}

export function getTechnician(id: string): Technician {
  const technician = getTechnicians().find(
    item => item.id === id,
  )

  if (!technician) {
    throw new Error('Técnico não encontrado.')
  }

  return technician
}

export async function fetchTechnicians(): Promise<Technician[]> {
  const data = await apiRequest<ApiTechnician[]>(
    '/tecnicos',
  )

  cachedTechnicians = data.map(mapTechnician)

  return cachedTechnicians
}

export async function fetchTechnician(
  id: string,
): Promise<Technician> {
  const data = await apiRequest<ApiTechnician>(
    `/tecnicos/${id}`,
  )

  return mapTechnician(data)
}

export async function createTechnician(
  data: TechnicianInput,
): Promise<Technician> {
  const result = await apiRequest<ApiTechnician>(
    '/tecnicos',
    {
      method: 'POST',
      body: JSON.stringify({
        nome: data.name,
        email: data.email,
        telefone: data.phone,
        senha: data.password,
      }),
    },
  )

  const technician = mapTechnician(result)

  cachedTechnicians = [
    ...cachedTechnicians,
    technician,
  ]

  return technician
}
