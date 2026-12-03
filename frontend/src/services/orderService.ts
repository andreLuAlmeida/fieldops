import type {
  OrderDetails,
  OrderInput,
} from '../types/order'

import { apiRequest } from './api'

// Responsável pela comunicação com a API de ordens
// e pela adaptação dos dados ao frontend.

interface ApiOrder {
  id: string
  empresaId: string
  clienteId: string
  clienteNome: string
  endereco: string
  observacoes: string | null
  status: 'AGENDADA' | 'EM_ANDAMENTO' | 'CONCLUIDA'
  criadoEm: string
  iniciadoEm: string | null
  concluidoEm: string | null
  itens: {
    id: string
    ordemId: string
    servicoId: string
    servicoNome: string
    quantidade: number
    valorUnitario: number
  }[]
  reserva: {
    id: string
    ordemId: string
    tecnicoId: string
    tecnicoUsuarioId: string
    tecnicoNome: string
    inicio: string
    fim: string
  }
}

const statuses = {
  AGENDADA: 'Agendada',
  EM_ANDAMENTO: 'Em andamento',
  CONCLUIDA: 'Concluída',
} as const

function mapOrder(data: ApiOrder): OrderDetails {
  return {
    id: data.id,
    companyId: data.empresaId,
    clientId: data.clienteId,
    clientName: data.clienteNome,
    address: data.endereco,
    notes: data.observacoes ?? '',
    status: statuses[data.status],
    createdAt: data.criadoEm,
    startedAt: data.iniciadoEm ?? undefined,
    finishedAt: data.concluidoEm ?? undefined,

    items: data.itens.map(item => ({
      id: item.id,
      orderId: item.ordemId,
      serviceId: item.servicoId,
      serviceName: item.servicoNome,
      quantity: item.quantidade,
      unitPrice: item.valorUnitario,
    })),

    reservation: {
      id: data.reserva.id,
      orderId: data.reserva.ordemId,
      technicianId: data.reserva.tecnicoId,
      technicianUserId: data.reserva.tecnicoUsuarioId,
      technicianName: data.reserva.tecnicoNome,
      start: data.reserva.inicio,
      end: data.reserva.fim,
    },
  }
}

function mapInput(data: OrderInput) {
  return {
    clienteId: data.clientId,
    tecnicoId: data.technicianId,
    endereco: data.address,
    observacoes: data.notes,
    inicio: new Date(data.start).toISOString(),
    fim: new Date(data.end).toISOString(),

    itens: data.items.map(item => ({
      servicoId: item.serviceId,
      quantidade: item.quantity,
      valorUnitario: item.unitPrice,
    })),
  }
}

export async function getOrders(): Promise<OrderDetails[]> {
  const data = await apiRequest<ApiOrder[]>('/ordens')

  return data.map(mapOrder)
}

export async function getOrder(
  id: string,
): Promise<OrderDetails> {
  const data = await apiRequest<ApiOrder>(
    `/ordens/${id}`,
  )

  return mapOrder(data)
}

export function orderTotal(order: OrderDetails): number {
  return order.items.reduce(
    (sum, item) =>
      sum + Math.round(item.unitPrice * 100) * item.quantity,
    0,
  ) / 100
}

export async function createOrder(
  data: OrderInput,
): Promise<OrderDetails> {
  const result = await apiRequest<ApiOrder>(
    '/ordens',
    {
      method: 'POST',
      body: JSON.stringify(mapInput(data)),
    },
  )

  return mapOrder(result)
}

export async function updateOrder(
  id: string,
  data: OrderInput,
): Promise<OrderDetails> {
  const result = await apiRequest<ApiOrder>(
    `/ordens/${id}`,
    {
      method: 'PUT',
      body: JSON.stringify(mapInput(data)),
    },
  )

  return mapOrder(result)
}

export async function deleteOrder(
  id: string,
): Promise<void> {
  await apiRequest<void>(
    `/ordens/${id}`,
    { method: 'DELETE' },
  )
}

export async function executeOrder(
  id: string,
  action: 'start' | 'finish',
): Promise<OrderDetails> {
  const endpoint = action === 'start'
    ? 'iniciar'
    : 'concluir'

  const result = await apiRequest<ApiOrder>(
    `/ordens/${id}/${endpoint}`,
    { method: 'PATCH' },
  )

  return mapOrder(result)
}
