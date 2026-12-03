-- RN042: garantir nomes únicos por empresa,
-- independentemente de letras maiúsculas e minúsculas.

CREATE UNIQUE INDEX IF NOT EXISTS
  ux_servicos_empresa_nome
ON servicos (empresa_id, LOWER(nome));