// Responsável pela validação dos dados de entrada
// das operações relacionadas às ordens de serviço.

import { z } from 'zod';

const itemSchema = z.object({
  servicoId: z.string().uuid(),

  quantidade: z.number()
    .int()
    .positive()
    .max(2147483647),

  valorUnitario: z.number()
    .min(0)
    .max(9999999999.99)
    .refine(
      valor => Number(valor.toFixed(2)) === valor,
      'Informe um valor com até duas casas decimais.'
    ),
});

export const ordemServicoSchema = z.object({
  clienteId: z.string()
    .uuid('Cliente inválido.'),

  tecnicoId: z.string()
    .uuid('Técnico inválido.'),

  endereco: z.string()
    .trim()
    .min(1, 'Informe o endereço.'),

  observacoes: z.string()
    .trim()
    .nullable()
    .optional(),

  inicio: z.string()
    .datetime({ offset: true }),

  fim: z.string()
    .datetime({ offset: true }),

  itens: z.array(itemSchema)
    .min(1, 'Adicione pelo menos um item.'),
});

export const ordemIdSchema = z.string()
  .uuid('Identificador da ordem inválido.');