BEGIN;

-- Empresas
CREATE TABLE empresas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(150) NOT NULL,
  cnpj VARCHAR(14) NOT NULL UNIQUE,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT ck_empresa_cnpj
    CHECK (cnpj ~ '^[0-9]{14}$')
);

-- Usuarios e controle de acesso
CREATE TABLE usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id),
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  perfil VARCHAR(15) NOT NULL,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  avatar_url TEXT,

  CONSTRAINT ck_usuario_perfil
    CHECK (perfil IN ('ADMIN', 'TECNICO')),

  CONSTRAINT uq_usuario_empresa
    UNIQUE (empresa_id, id)
);

-- Clientes: CRUD simples
CREATE TABLE clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id),
  tipo CHAR(2) NOT NULL,
  nome VARCHAR(150) NOT NULL,
  documento VARCHAR(14) NOT NULL,
  email VARCHAR(254),
  telefone VARCHAR(20),

  CONSTRAINT ck_cliente_tipo
    CHECK (tipo IN ('PF', 'PJ')),

  CONSTRAINT ck_cliente_documento
    CHECK (
      (tipo = 'PF' AND documento ~ '^[0-9]{11}$')
      OR
      (tipo = 'PJ' AND documento ~ '^[0-9]{14}$')
    ),

  CONSTRAINT uq_cliente_documento
    UNIQUE (empresa_id, documento),

  CONSTRAINT uq_cliente_empresa
    UNIQUE (empresa_id, id)
);

-- Tecnicos
CREATE TABLE tecnicos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id),
  usuario_id UUID NOT NULL UNIQUE,
  telefone VARCHAR(20),
  criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_tecnico_usuario
    FOREIGN KEY (empresa_id, usuario_id)
    REFERENCES usuarios(empresa_id, id)
);

-- Catalogo de servicos
CREATE TABLE servicos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id),
  nome VARCHAR(150) NOT NULL,
  descricao TEXT,
  duracao_minutos INTEGER NOT NULL,
  valor_referencia NUMERIC(12,2) NOT NULL,

  CONSTRAINT ck_servico_duracao
    CHECK (duracao_minutos > 0),

  CONSTRAINT ck_servico_valor
    CHECK (valor_referencia >= 0),

  CONSTRAINT uq_servico_nome
    UNIQUE (empresa_id, nome)
);

-- Ordens de servico
CREATE TABLE ordens_servico (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id),
  cliente_id UUID NOT NULL,
  endereco TEXT NOT NULL,
  observacoes TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'AGENDADA',
  criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  iniciado_em TIMESTAMPTZ,
  concluido_em TIMESTAMPTZ,

  CONSTRAINT fk_ordem_cliente
    FOREIGN KEY (empresa_id, cliente_id)
    REFERENCES clientes(empresa_id, id),

  CONSTRAINT ck_ordem_status
    CHECK (
      status IN (
        'AGENDADA',
        'EM_ANDAMENTO',
        'CONCLUIDA'
      )
    )
);

-- Itens da ordem de servico
CREATE TABLE itens_ordem (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ordem_id UUID NOT NULL
    REFERENCES ordens_servico(id) ON DELETE CASCADE,
  servico_id UUID NOT NULL REFERENCES servicos(id),
  quantidade INTEGER NOT NULL,
  valor_unitario NUMERIC(12,2) NOT NULL,

  CONSTRAINT ck_item_quantidade
    CHECK (quantidade > 0),

  CONSTRAINT ck_item_valor
    CHECK (valor_unitario >= 0)
);

-- Reservas de agenda
CREATE TABLE reservas_agenda (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ordem_id UUID NOT NULL UNIQUE
    REFERENCES ordens_servico(id) ON DELETE CASCADE,
  tecnico_id UUID NOT NULL REFERENCES tecnicos(id),
  inicio TIMESTAMPTZ NOT NULL,
  fim TIMESTAMPTZ NOT NULL,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT ck_reserva_intervalo
    CHECK (fim > inicio)
);

-- RN051: impedir reservas simultaneas para o mesmo tecnico.
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE reservas_agenda
  ADD CONSTRAINT ex_reserva_conflito
  EXCLUDE USING gist (
    tecnico_id WITH =,
    tstzrange(inicio, fim, '[)') WITH &&
  );

-- Indices para consultas e relacionamentos
CREATE INDEX idx_usuarios_empresa
  ON usuarios(empresa_id);

CREATE INDEX idx_tecnicos_empresa
  ON tecnicos(empresa_id);

CREATE INDEX idx_ordens_empresa
  ON ordens_servico(empresa_id);

CREATE INDEX idx_ordens_cliente
  ON ordens_servico(cliente_id);

CREATE INDEX idx_itens_ordem
  ON itens_ordem(ordem_id);

CREATE INDEX idx_itens_servico
  ON itens_ordem(servico_id);

CREATE INDEX idx_reservas_tecnico
  ON reservas_agenda(tecnico_id);

COMMIT;
