import { z } from 'zod';

// Responsável por validar a estrutura dos dados
// recebidos nas requisições relacionadas aos clientes.
const camposCliente = {
  nome: z.string()
    .trim()
    .min(1, 'Informe o nome do cliente.')
    .max(150),

  documento: z.string()
    .trim()
    .min(1, 'Informe o CPF ou CNPJ.'),

  email: z.union([
    z.string()
      .trim()
      .email('E-mail inválido.')
      .max(254),
    z.literal(''),
    z.null(),
  ]).optional(),

  telefone: z.string()
    .trim()
    .max(20)
    .nullable()
    .optional(),
};

export const cadastroClienteSchema = z.object({
  tipo: z.enum(['PF', 'PJ']),
  ...camposCliente,
});

export const clienteIdSchema = z.string()
  .uuid('Identificador de cliente inválido.');

export const alterarClienteSchema = z.object({
  tipo: z.enum(['PF', 'PJ']).optional(),
  ...camposCliente,
});