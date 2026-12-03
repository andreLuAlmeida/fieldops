import { z } from 'zod';

// Responsável por validar os dados de entrada
// das requisições relacionadas aos técnicos.

export const cadastroTecnicoSchema = z.object({
  nome: z.string()
    .trim()
    .min(1, 'Informe o nome do técnico.')
    .max(150),

  email: z.string()
    .trim()
    .email('E-mail inválido.')
    .max(254),

  telefone: z.string()
    .trim()
    .min(1, 'Informe o telefone.')
    .max(20),

  senha: z.string()
    .min(8, 'A senha deve possuir pelo menos 8 caracteres.')
    .refine(
      senha => Buffer.byteLength(senha, 'utf8') <= 72,
      'A senha deve possuir no máximo 72 bytes.'
    ),
});

export const tecnicoIdSchema = z.string()
  .uuid('Identificador de técnico inválido.');
