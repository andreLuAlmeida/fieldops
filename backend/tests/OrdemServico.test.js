// Responsável pelos testes unitários de três métodos
// relacionados às regras de negócio das ordens de serviço.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { ItemOrdem } from '../src/models/ItemOrdem.js';
import { ReservaAgenda } from '../src/models/ReservaAgenda.js';
import { OrdemServico } from '../src/models/OrdemServico.js';

// MÉTODO 1: calcularSubtotal()

test('Deve calcular corretamente o subtotal de um item', () => {
  const item = new ItemOrdem({
    quantidade: 2,
    valorUnitario: 150.50,
  });

  const resultado = item.calcularSubtotal();

  assert.equal(resultado, 301);
});

test('Deve retornar zero para um serviço gratuito', () => {
  const item = new ItemOrdem({
    quantidade: 3,
    valorUnitario: 0,
  });

  const resultado = item.calcularSubtotal();

  assert.equal(resultado, 0);
});

// MÉTODO 2: sobrepoe()
// RN051: impedir conflitos de agenda.

test('Deve identificar conflito entre reservas', () => {
  const primeira = new ReservaAgenda({
    tecnicoId: 'tecnico-teste',
    inicio: '2026-12-10T09:00:00-03:00',
    fim: '2026-12-10T11:00:00-03:00',
  });

  const segunda = new ReservaAgenda({
    tecnicoId: 'tecnico-teste',
    inicio: '2026-12-10T10:00:00-03:00',
    fim: '2026-12-10T12:00:00-03:00',
  });

  const resultado = primeira.sobrepoe(segunda);

  assert.equal(resultado, true);
});

test('Deve permitir reservas consecutivas', () => {
  const primeira = new ReservaAgenda({
    tecnicoId: 'tecnico-teste',
    inicio: '2026-12-10T09:00:00-03:00',
    fim: '2026-12-10T11:00:00-03:00',
  });

  const segunda = new ReservaAgenda({
    tecnicoId: 'tecnico-teste',
    inicio: '2026-12-10T11:00:00-03:00',
    fim: '2026-12-10T12:00:00-03:00',
  });

  const resultado = primeira.sobrepoe(segunda);

  assert.equal(resultado, false);
});

// MÉTODO 3: iniciar()
// RN060: iniciar somente ordens agendadas.

test('Deve iniciar uma ordem agendada', () => {
  const ordem = new OrdemServico({
    empresaId: 'empresa-teste',
    clienteId: 'cliente-teste',
    endereco: 'Rua de teste, 100',
  });

  ordem.iniciar();

  assert.equal(ordem.status, 'EM_ANDAMENTO');
  assert.ok(ordem.iniciadoEm instanceof Date);
});

test('Deve impedir início de ordem concluída', () => {
  const ordem = new OrdemServico({
    empresaId: 'empresa-teste',
    clienteId: 'cliente-teste',
    endereco: 'Rua de teste, 100',
    status: 'CONCLUIDA',
  });

  assert.throws(
    () => ordem.iniciar(),
    { statusCode: 409 }
  );
});