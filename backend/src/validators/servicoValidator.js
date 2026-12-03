import { z } from 'zod';

// Responsável pela validação dos dados recebidos
// nas requisições relacionadas aos serviços.

export const cadastroServicoSchema = z.object({
  nome: z.string()
    .trim()
    .min(1, 'Informe o nome do serviço.')
    .max(150),

  descricao: z.string()
    .trim()
    .nullable()
    .optional(),

  duracaoMinutos: z.number()
    .int()
    .positive('Informe uma duração positiva.')
    .max(2147483647),

  valorReferencia: z.number()
    .min(0, 'O valor não pode ser negativo.')
    .max(9999999999.99)
    .refine(
      valor => Number(valor.toFixed(2)) === valor,
      'Informe um valor com até duas casas decimais.'
    ),
});

export const servicoIdSchema = z.string()
  .uuid('Identificador de serviço inválido.');
