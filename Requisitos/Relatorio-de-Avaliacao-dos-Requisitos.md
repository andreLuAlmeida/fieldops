# Relatório de Avaliação dos Requisitos

**Projeto:** FieldOps
**Disciplina:** GCC188 — Engenharia de Software
**Instituição:** Universidade Federal de Lavras — UFLA
**Responsável:** André Lucas Cunha de Almeida
**Data:** 28/11/2026

## 1. Objetivo

Avaliar os requisitos funcionais e não funcionais do
FieldOps mediante a aplicação das regras de verificação
e análise estabelecidas para o projeto.

## 2. Metodologia

Foram considerados os 19 requisitos funcionais e os
6 requisitos não funcionais da especificação do MVP.

A avaliação utiliza as regras RV01 a RV10 presentes em:

[Regras de Verificação e Análise de Requisitos](../Padroes-Adotados/Regras-de-Verificacao-e-Analise-de-Requisitos.md).

Também foram consultadas as issues cadastradas no
repositório e no GitHub Project.

Os resultados foram classificados como:

- C: Conforme.
- NC: Não conforme.
- NA: Não aplicável.
- P: Verificação pendente.

A contagem de palavras considera os termos separados
por espaços na descrição principal do requisito.

## 3. Matriz de avaliação

| Requisito | RV01 | RV02 | RV03 | RV04 | RV05 | RV06 | RV07 | RV08 | RV09 | RV10 |
|-----------|------|------|------|------|------|------|------|------|------|------|
| RF001 | C | P | C | C | C | P | NA | C  | P | C |
| RF002 | C | P | C | C | C | P | NA | NC | P | C |
| RF003 | C | P | C | C | C | P | NA | NC | P | C |
| RF004 | C | P | C | C | C | P | NA | NC | P | C |
| RF005 | C | P | C | C | C | C | NA | NC | P | C |
| RF006 | C | P | C | C | C | C | NA | NC | P | C |
| RF007 | C | P | C | C | C | C | NA | NC | P | C |
| RF008 | C | P | C | C | C | C | NA | NC | P | C |
| RF009 | C | P | C | C | C | C | NA | NC | P | C |
| RF010 | C | P | C | C | C | C | NA | NC | P | C |
| RF011 | C | P | C | C | C | C | NA | NC | P | C |
| RF012 | C | P | C | C | C | C | NA | NC | P | C |
| RF013 | C | P | C | NC | C | C | NA | NC | P | C |
| RF014 | C | P | C | NC | C | C | NA | NC | P | C |
| RF015 | C | P | C | NC | C | P | NA | NC | P | C |
| RF016 | C | P | C | NC | C | P | NA | NC | P | C |
| RF017 | C | P | C | C | C | C | NA | NC | P | C |
| RF018 | C | P | C | C | C | C | NA | NC | P | C |
| RF019 | C | P | C | C | C | P | NA | NC | P | C |
| NF001 | NC | NA | C | NC | C | P | C | NC | NA | NC |
| NF002 | NC | NA | C | NC | NC | P | C | NC | NA | NC |
| NF003 | NC | NA | C | NC | NC | P | C | NC | NA | NC |
| NF004 | NC | NA | C | C | C | P | C | NC | NA | NC |
| NF005 | NC | NA | C | NC | C | C | C | NC | NA | NC |
| NF006 | NC | NA | C | NC | C | P | P | NC | NA | NC |

## 4. Contagem de palavras

| Requisito | Palavras | RV05 |
|-----------|---------:|------|
| RF001 | 13 | C |
| RF002 | 10 | C |
| RF003 | 9 | C |
| RF004 | 11 | C |
| RF005 | 14 | C |
| RF006 | 15 | C |
| RF007 | 17 | C |
| RF008 | 14 | C |
| RF009 | 14 | C |
| RF010 | 15 | C |
| RF011 | 14 | C |
| RF012 | 15 | C |
| RF013 | 18 | C |
| RF014 | 17 | C |
| RF015 | 20 | C |
| RF016 | 17 | C |
| RF017 | 13 | C |
| RF018 | 14 | C |
| RF019 | 16 | C |
| NF001 | 25 | C |
| NF002 | 32 | NC |
| NF003 | 47 | NC |
| NF004 | 26 | C |
| NF005 | 28 | C |
| NF006 | 29 | C |

## 5. Não conformidades identificadas

### NC01 — Divergência na identificação dos requisitos

Regras afetadas: RV01 e RV10.

O padrão de verificação estabelece o prefixo RNF para
requisitos não funcionais. Entretanto, o documento de
requisitos e o backlog utilizam o prefixo NF.

Requisitos afetados: NF001 a NF006.

Ação proposta: uniformizar a identificação nos
documentos e no backlog. Recomenda-se manter NF,
conforme a especificação atual, mediante revisão
formal do padrão adotado.

### NC02 — Utilização de expressões proibidas

Regra afetada: RV04.

Foram encontradas as seguintes ocorrências nas
descrições principais:

| Requisito | Expressão |
|-----------|-----------|
| RF013 | e |
| RF014 | e |
| RF015 | e |
| RF016 | e |
| NF001 | ou |
| NF002 | e |
| NF003 | e |
| NF005 | ou |
| NF006 | e |

Embora algumas ocorrências apenas relacionem elementos
de uma mesma operação, elas contrariam o critério textual
estabelecido na regra RV04.

Ação proposta: revisar as descrições ou formalizar uma
alteração na regra que diferencie conjunções ambíguas
de conjunções necessárias à especificação.

### NC03 — Descrições excessivamente extensas

Regra afetada: RV05.

Os requisitos NF002 e NF003 ultrapassam o limite
estabelecido de 30 palavras.

Ação proposta: simplificar as descrições principais
e transferir detalhes complementares para condições
de verificação, preservando os critérios mensuráveis.

### NC04 — Ausência de fonte individual

Regra afetada: RV08.

A especificação apresenta uma origem geral para os
requisitos. O RF001 apresenta também um campo
individual de fonte.

Os demais requisitos não apresentam esse atributo
individualmente.

Ação proposta: inserir o campo Fonte em cada requisito,
utilizando como origem a especificação do FieldOps
e suas decisões de modelagem.

Não devem ser atribuídas entrevistas ou solicitações
a usuários reais, pois elas não ocorreram.

## 6. Verificações complementares

### RV02 — Títulos dos requisitos

Os 19 requisitos funcionais iniciam seus títulos
com verbos no infinitivo.

A confirmação da igualdade dos títulos com os casos
de uso permanece pendente de inspeção dos diagramas.

### RV03 — Singularidade

Os requisitos funcionais representam operações
individualizadas.

As operações do CRUD composto manipulam uma ordem,
seus itens e sua reserva de agenda como partes de
uma única operação de negócio.

Não foi identificada necessidade de decompor essas
operações em funcionalidades independentes.

### RV06 — Vocabulário do projeto

O documento apresenta glossário, descrição do sistema
e relação de usuários.

Entretanto, recomenda-se complementar a definição
de termos técnicos e estados utilizados nos requisitos,
incluindo:

- Credenciais.
- Sessão autenticada.
- Ordem agendada.
- Ordem em andamento.
- Transação.
- Hash.
- bcrypt.
- RAM.

Os itens assinalados como pendentes na matriz
necessitam de revisão terminológica complementar.

### RV07 — Mensurabilidade

Os requisitos não funcionais apresentam condições
objetivas de verificação.

NF001: apresentação de mensagem junto a cada campo
obrigatório inválido após tentativa de envio.

NF002: reversão de 100% das modificações em falhas
de persistência das operações do CRUD composto.

NF003: atendimento de pelo menos 95% das consultas
em até dois segundos, nas condições especificadas.

NF004: utilização de bcrypt com fator de custo
mínimo igual a 10.

NF005: rejeição de 100% das requisições que violem
o isolamento entre empresas.

NF006: compatibilidade com Chrome a partir da versão
130 e Firefox a partir da versão 132.

Para NF006, é necessário delimitar os fluxos principais
que integrarão os testes de compatibilidade.

Esta análise verifica a especificação dos critérios,
não a conformidade da implementação com esses critérios.

### RV09 — Rastreabilidade com casos de uso

A especificação apresenta quatro grupos de diagramas:

- Administrador — Cadastros.
- Administrador — Ordens de Serviço.
- Técnico.
- Usuário Não Autenticado.

Os grupos abrangem os 19 requisitos funcionais.

A inspeção individual dos identificadores, títulos
e associações com atores nos diagramas originais
permanece pendente.

### RV10 — Rastreabilidade com o backlog

Foi identificado um conjunto de 29 issues no GitHub:

- 19 requisitos funcionais.
- 6 requisitos não funcionais.
- 4 tarefas de teste.

Os requisitos funcionais possuem seus identificadores
nos títulos das issues.

Os requisitos não funcionais também possuem
rastreabilidade, mas apresentam a divergência de
prefixo registrada na NC01.

| Requisito | Issue |
|-----------|-------|
| RF001 | #2 |
| RF002 | #3 |
| RF003 | #4 |
| RF004 | #5 |
| RF005 | #6 |
| RF006 | #7 |
| RF007 | #8 |
| RF008 | #9 |
| RF009 | #10 |
| RF010 | #11 |
| RF011 | #12 |
| RF012 | #13 |
| RF013 | #14 |
| RF014 | #15 |
| RF015 | #16 |
| RF016 | #17 |
| RF017 | #18 |
| RF018 | #19 |
| RF019 | #20 |
| NF001 | #21 |
| NF002 | #22 |
| NF003 | #23 |
| NF004 | #24 |
| NF005 | #25 |
| NF006 | #26 |

As issues #27 a #30 estão relacionadas aos testes
unitários, testes de validação dos CRUDs e
automação de testes de interface.

GitHub Project:
https://github.com/users/andreLuAlmeida/projects/1

## 7. Plano de ações corretivas

| ID | Ação | Situação |
|----|------|----------|
| AC01 | Uniformizar os prefixos NF e RNF | Pendente |
| AC02 | Revisar expressões proibidas | Pendente |
| AC03 | Simplificar NF002 e NF003 | Pendente |
| AC04 | Inserir fontes individuais | Pendente |
| AC05 | Complementar o glossário | Pendente |
| AC06 | Conferir os diagramas de casos de uso | Pendente |
| AC07 | Delimitar os fluxos de compatibilidade | Pendente |
| AC08 | Reexecutar a avaliação | Pendente |

## 8. Conclusão

A primeira rodada de avaliação identificou problemas
de padronização, concisão, documentação da origem
e rastreabilidade formal.

Os requisitos possuem estrutura organizada e
correspondência com o backlog de desenvolvimento.

Entretanto, de acordo com os critérios adotados
pelo projeto, a aprovação definitiva depende da
resolução das não conformidades e da conclusão
das verificações pendentes.

Uma nova rodada de avaliação deverá ser realizada
após a aplicação das ações corretivas.
