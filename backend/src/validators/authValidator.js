
import { z } from 'zod';
import { AppError } from '../errors/AppError.js';

const emailSchema = z.string()
  .trim()
  .email('E-mail inválido.')
  .max(254)
  .transform(email => email.toLowerCase());

const senhaSchema = z.string()
  .min(8, 'A senha deve possuir pelo menos 8 caracteres.')
  .refine(
    senha => Buffer.byteLength(senha, 'utf8') <= 72,
    'A senha deve possuir no máximo 72 bytes.'
  );

export const cadastroEmpresaSchema = z.object({
  nomeEmpresa: z.string()
    .trim()
    .min(1, 'Informe o nome da empresa.')
    .max(150),

  cnpj: z.string()
    .min(1, 'Informe o CNPJ.'),

  nomeAdministrador: z.string()
    .trim()
    .min(1, 'Informe o nome do administrador.')
    .max(150),

  email: emailSchema,

  senha: senhaSchema,
});

export const loginSchema = z.object({
  email: emailSchema,

  senha: z.string()
    .min(1, 'Informe a senha.')
    .refine(
      senha => Buffer.byteLength(senha, 'utf8') <= 72,
      'Senha inválida.'
    ),
});

export const alterarSenhaSchema = z.object({
  senhaAtual: z.string()
    .min(1, 'Informe a senha atual.'),

  novaSenha: senhaSchema,
});

export function validarDados(schema, dados) {
  const resultado = schema.safeParse(dados);

  if (!resultado.success) {
    const mensagem = resultado.error.issues
      .map(erro => erro.message)
      .join(' ');

    throw new AppError(mensagem, 400);
  }

  return resultado.data;
}
