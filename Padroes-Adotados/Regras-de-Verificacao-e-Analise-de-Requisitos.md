# Regras de Verificação e Análise de Requisitos

**Projeto:** FieldOps  
**Disciplina:** GCC188 — Engenharia de Software  
**Instituição:** Universidade Federal de Lavras — UFLA  
**Semestre:** 2026/2

## 1. Objetivo

Este documento estabelece os critérios utilizados na escrita, verificação e análise dos requisitos do sistema FieldOps.

As regras foram elaboradas com base nas orientações da disciplina e nos princípios apresentados no Capítulo 1 — Análise de Requisitos, do livro Engenharia de Software Aplicada: Fundamentos, de Rogério Magela.

O objetivo é garantir que os requisitos sejam claros, consistentes, compreensíveis, verificáveis e rastreáveis.

## 2. Padrão de Identificação

### RV01 — Identificação única dos requisitos

Cada requisito deverá possuir um identificador único, de acordo com sua classificação:

- Requisitos funcionais: RF seguido de três algarismos.
- Requisitos não funcionais: NF seguido de três algarismos.

Exemplos válidos: RF001, RF002, NF001 e NF002.

**Critério de verificação:**

- O requisito possui um identificador único.
- O identificador segue o padrão estabelecido.
- Não existem requisitos distintos com o mesmo identificador.

## 3. Regras para Escrita dos Requisitos

### RV02 — Títulos dos requisitos funcionais

O título de cada requisito funcional deverá representar uma ação do sistema e iniciar com um verbo no infinitivo.

Exemplos válidos:

- Cadastrar Cliente.
- Consultar Cliente.
- Alterar Cliente.
- Excluir Cliente.

**Critério de verificação:**

- O título começa com um verbo no infinitivo.
- O título corresponde à funcionalidade descrita.
- O mesmo título é utilizado no respectivo caso de uso.

### RV03 — Singularidade dos requisitos

Conforme a seção 7.2.1 do capítulo de referência, cada requisito deverá especificar uma única funcionalidade ou restrição principal.

Operações que envolvam diferentes entidades ou componentes poderão constituir um único requisito quando representarem uma mesma operação de negócio.

**Critério de verificação:**

- O requisito apresenta uma única finalidade principal.
- Não reúne funcionalidades independentes que deveriam ser especificadas separadamente.

### RV04 — Ausência de ambiguidade

Conforme as seções 7.2.2 e 7.3.3 do capítulo de referência, deverão ser evitadas palavras e expressões que introduzam ambiguidade, subjetividade ou múltiplas interpretações.

Expressões como “geralmente”, “frequentemente”, “aproximadamente”, “rápido”, “amigável” e “quando possível” deverão ser analisadas considerando o contexto em que são utilizadas.

A utilização de conjunções, como “e” e “ou”, será admitida quando não comprometer a clareza, a singularidade ou a verificabilidade do requisito.

**Critério de verificação:**

- A descrição permite uma interpretação inequívoca.
- Não apresenta condições subjetivas ou indefinidas.
- As conjunções não são utilizadas para reunir funcionalidades independentes.

### RV05 — Concisão das descrições

Conforme a seção 7.2.3 do capítulo de referência, as descrições dos requisitos deverão evitar frases excessivamente extensas.

As descrições deverão ser objetivas, compreensíveis e livres de redundâncias. Informações complementares serão admitidas quando necessárias para estabelecer condições, restrições ou critérios de verificação.

**Critério de verificação:**

- A descrição apresenta as informações necessárias para compreender o requisito.
- Não contém informações desnecessárias ou redundantes.
- Sua extensão não compromete a compreensão.

### RV06 — Vocabulário do projeto

Conforme a seção 7.2.4 do capítulo de referência, deverá ser utilizado um vocabulário fechado, garantindo que os termos empregados na especificação possuam significado consistente.

Os termos específicos do domínio deverão estar definidos no glossário, no dicionário do projeto ou no próprio documento de requisitos.

**Critério de verificação:**

- Os termos específicos possuem significado definido na documentação.
- Um mesmo termo mantém seu significado ao longo da especificação.
- Siglas e acrônimos estão definidos no glossário ou em sua primeira ocorrência.

## 4. Regras de Qualidade e Análise

### RV07 — Mensurabilidade dos requisitos não funcionais

Conforme a seção 7.3.4 do capítulo de referência e as orientações da disciplina, os requisitos não funcionais deverão apresentar critérios objetivos que permitam verificar seu atendimento.

Quando aplicável, deverão ser estabelecidos valores numéricos, unidades de medida, versões de tecnologias e condições de verificação.

**Critério de verificação:**

- O requisito apresenta condições objetivas de verificação.
- São estabelecidos valores e unidades de medida, quando aplicáveis.
- As versões das tecnologias são especificadas quando necessárias.
- É possível determinar se o requisito foi ou não atendido.

### RV08 — Identificação da fonte

Conforme as seções 5.3 e 7.3.8 do capítulo de referência, cada requisito deverá possuir sua origem identificada.

A origem poderá corresponder a uma necessidade do usuário, regra de negócio, orientação da disciplina ou decisão de especificação do projeto.

**Critério de verificação:**

- Cada requisito possui o atributo Fonte preenchido.
- A origem informada corresponde à origem efetiva do requisito.

### RV09 — Rastreabilidade com casos de uso

Cada requisito funcional deverá possuir um caso de uso correspondente, conforme as orientações da disciplina.

O nome do caso de uso deverá corresponder ao título do requisito funcional, permitindo sua identificação inequívoca.

**Critério de verificação:**

- Existe um caso de uso correspondente ao requisito funcional.
- O nome do caso de uso corresponde ao título do requisito.
- O caso de uso está associado a pelo menos um ator autorizado.

### RV10 — Rastreabilidade com o backlog

Conforme a seção 7.3.9 do capítulo de referência e as orientações da disciplina, deverá ser possível rastrear os requisitos até as tarefas relacionadas ao seu desenvolvimento.

As issues do GitHub relacionadas diretamente aos requisitos deverão apresentar seus respectivos identificadores no título.

Um requisito poderá estar associado a uma ou mais tarefas do backlog.

**Critério de verificação:**

- O requisito possui tarefas correspondentes no backlog.
- As tarefas relacionadas apresentam o identificador RF ou NF em seus títulos.
- É possível estabelecer a correspondência entre o requisito e as tarefas relacionadas.

## 5. Checklist de Verificação

| ID | Critério de verificação | Conforme |
|---|---|---|
| RV01 | Possui identificador único no padrão estabelecido? | ☐ |
| RV02 | Se funcional, possui título iniciado por verbo no infinitivo e correspondente ao caso de uso? | ☐ |
| RV03 | Especifica uma única funcionalidade ou restrição principal? | ☐ |
| RV04 | Possui descrição clara e sem ambiguidade? | ☐ |
| RV05 | Possui descrição objetiva, concisa e livre de redundâncias? | ☐ |
| RV06 | Utiliza termos definidos no vocabulário do projeto? | ☐ |
| RV07 | Se não funcional, possui critérios objetivos e mensuráveis? | ☐ |
| RV08 | Possui fonte identificada? | ☐ |
| RV09 | Se funcional, possui caso de uso correspondente e associado a ator? | ☐ |
| RV10 | Possui rastreabilidade com as tarefas do backlog? | ☐ |

## 6. Procedimento de Revisão

A avaliação dos requisitos deverá ser realizada individualmente, considerando as regras aplicáveis a cada requisito.

Para cada requisito, deverão ser realizadas as seguintes atividades:

1. Identificar o requisito a ser avaliado.
2. Aplicar os critérios de verificação pertinentes.
3. Registrar os resultados da avaliação.
4. Identificar e documentar as não conformidades encontradas.
5. Propor ações corretivas.
6. Realizar uma nova avaliação após as correções.

Os resultados deverão ser registrados em um relatório de avaliação dos requisitos.

Cada critério poderá receber uma das seguintes classificações:

- C — Conforme.
- NC — Não conforme.
- NA — Não aplicável.
- P — Verificação pendente.

A aprovação definitiva do requisito dependerá do atendimento aos critérios aplicáveis.

## 7. Histórico de Revisão

Em 29/11/2026, os critérios de verificação foram revisados para adequar o padrão do projeto às orientações da disciplina e à bibliografia utilizada.

As principais alterações foram:

- RV01: padronização dos identificadores não funcionais com o prefixo NF.
- RV04: substituição da proibição absoluta de palavras pela análise contextual de possíveis ambiguidades.
- RV05: substituição do limite fixo de palavras pela avaliação da concisão e compreensão da descrição.
- RV09: utilização da correspondência entre os nomes dos requisitos e dos casos de uso, sem obrigatoriedade de repetição do identificador no diagrama.
- RV10: adequação da nomenclatura dos requisitos não funcionais ao padrão NF.

As alterações preservam os princípios de qualidade, verificabilidade e rastreabilidade apresentados na bibliografia e nas orientações da disciplina.

## 8. Referência

MAGELA, Rogério. **Engenharia de Software Aplicada: Fundamentos.** Alta Books. Capítulo 1 — Análise de Requisitos.

Seções utilizadas:

- 5.3 — Fonte.
- 7.2 — Especificação de Requisitos.
- 7.2.1 — Defina somente um requisito por vez.
- 7.2.2 — Evite as palavras.
- 7.2.3 — Evite frases grandes.
- 7.2.4 — Utilize um vocabulário fechado.
- 7.3 — Análise de Requisitos.
- 7.3.3 — Especificação sem Ambiguidade.
- 7.3.4 — Especificação Verificável.
- 7.3.8 — Especificação Rastreável (para trás).
- 7.3.9 — Especificação Rastreável (para frente).