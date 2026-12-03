
// Responsável pela comunicação com a API de serviços
// e pela conversão dos dados do catálogo.

import type {
  Service,
  ServiceInput,
} from '../types/service'

import { apiRequest } from './api'
import { getSession } from './authService'

interface ApiService {
  id: string
  empresaId: string
  nome: string
  descricao: string | null
  duracaoMinutos: number
  valorReferencia: number
}

let cachedServices: Service[] = []

function mapService(data: ApiService): Service {
  return {
    id: data.id,
    companyId: data.empresaId,
    name: data.nome,
    description: data.descricao ?? '',
    durationMinutes: data.duracaoMinutos,
    referencePrice: data.valorReferencia,
  }
}

// Compatibilidade temporária com o módulo de ordens.
export function getServices(): Service[] {
  const user = getSession()

  if (!user || user.role !== 'ADMIN') {
    throw new Error('Operação não autorizada.')
  }

  return cachedServices.filter(
    item => item.companyId === user.companyId,
  )
}

export function getService(id: string): Service {
  const service = getServices().find(
    item => item.id === id,
  )

  if (!service) {
    throw new Error('Serviço não encontrado.')
  }

  return service
}

export async function fetchServices(): Promise<Service[]> {
  const data = await apiRequest<ApiService[]>(
    '/servicos',
  )

  cachedServices = data.map(mapService)

  return cachedServices
}

export async function fetchService(
  id: string,
): Promise<Service> {
  const data = await apiRequest<ApiService>(
    `/servicos/${id}`,
  )

  return mapService(data)
}

export async function createService(
  data: ServiceInput,
): Promise<Service> {
  const result = await apiRequest<ApiService>(
    '/servicos',
    {
      method: 'POST',
      body: JSON.stringify({
        nome: data.name,
        descricao: data.description,
        duracaoMinutos: data.durationMinutes,
        valorReferencia: data.referencePrice,
      }),
    },
  )

  const service = mapService(result)

  cachedServices = [
    ...cachedServices,
    service,
  ]

  return service
}
