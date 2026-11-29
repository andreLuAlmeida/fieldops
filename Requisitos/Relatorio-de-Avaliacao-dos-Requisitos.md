# Relatório de Verificação e Análise de Requisitos

**Projeto:** FieldOps  
**Disciplina:** GCC188 — Engenharia de Software  
**Instituição:** Universidade Federal de Lavras — UFLA  
**Discente:** André Lucas Cunha de Almeida  
**Semestre:** 2026/2  
**Data:** 29/11/2026

## 1. Objetivo

Este relatório apresenta os resultados da avaliação dos requisitos funcionais e não funcionais do sistema FieldOps, considerando os critérios estabelecidos na atividade de definição das regras de verificação e análise de requisitos.

A avaliação tem como objetivo identificar inconsistências, ambiguidades, problemas de padronização e dificuldades de rastreabilidade, permitindo a realização de ações corretivas antes do estabelecimento da baseline de requisitos do projeto.

## 2. Metodologia

Foram avaliados os 19 requisitos funcionais e os seis requisitos não funcionais que compõem a especificação do FieldOps.

A avaliação considerou os seguintes artefatos:

- Documento de Requisitos do FieldOps.
- Regras de Verificação e Análise de Requisitos.
- Diagramas de casos de uso.
- Glossário e dicionário de dados.
- Product Backlog do projeto.
- Issues cadastradas no GitHub.

Cada requisito foi analisado individualmente, considerando os dez critérios definidos pelo projeto.

Os resultados foram classificados como:

- **C:** Conforme.
- **NC:** Não conforme.
- **NA:** Não aplicável.
- **C\*:** Atendido quanto à finalidade, com ressalva documental.

## 3. Critérios de avaliação

| ID | Critério |
|---|---|
| RV01 | Identificação única dos requisitos. |
| RV02 | Títulos dos requisitos funcionais. |
| RV03 | Singularidade dos requisitos. |
| RV04 | Ausência de ambiguidade. |
| RV05 | Concisão das descrições. |
| RV06 | Vocabulário do projeto. |
| RV07 | Mensurabilidade dos requisitos não funcionais. |
| RV08 | Identificação da fonte. |
| RV09 | Rastreabilidade com casos de uso. |
| RV10 | Rastreabilidade com o backlog. |

## 4. Avaliação dos critérios

### RV01 — Identificação única dos requisitos

Todos os 25 requisitos avaliados possuem identificadores únicos e seguem o padrão estabelecido pelo projeto.

Os requisitos funcionais utilizam os identificadores RF001 a RF019, enquanto os requisitos não funcionais utilizam NF001 a NF006.

Não foram identificadas duplicidades ou ausências de identificadores.

**Resultado:** 25 requisitos conformes.

### RV02 — Títulos dos requisitos funcionais

Todos os 19 requisitos funcionais possuem títulos iniciados por verbos no infinitivo, correspondentes às funcionalidades descritas e aos nomes apresentados nos diagramas de casos de uso.

**Resultado:** 19 requisitos conformes e seis requisitos não aplicáveis.

### RV03 — Singularidade dos requisitos

Os 25 requisitos foram avaliados quanto à existência de uma única funcionalidade ou restrição principal.

Os requisitos relacionados ao CRUD composto de ordens de serviço envolvem diferentes entidades, mas representam operações de negócio individualizadas.

O cadastro inicial da empresa também constitui uma única operação de negócio, incluindo a criação de seu primeiro administrador.

Os requisitos não funcionais apresentam restrições específicas e individualizadas.

Não foram identificados requisitos que necessitem de decomposição em funcionalidades ou restrições independentes.

**Resultado:** 25 requisitos conformes.

### RV04 — Ausência de ambiguidade

Os 25 requisitos foram avaliados quanto à clareza e à possibilidade de interpretações divergentes.

As conjunções presentes nos requisitos relacionados ao CRUD composto não foram consideradas inadequadas, pois relacionam elementos pertencentes à mesma operação de negócio.

Foi identificada uma possibilidade de ambiguidade no requisito NF006, relacionada à delimitação dos fluxos funcionais abrangidos pela compatibilidade entre navegadores.

Como ação corretiva, estabeleceu-se explicitamente que a restrição se aplica aos fluxos principais documentados dos requisitos RF001 a RF019.

**Resultado inicial:** 24 requisitos conformes e uma não conformidade.

**Resultado após correção:** 25 requisitos conformes.

### RV05 — Concisão das descrições

Os 25 requisitos foram avaliados quanto à objetividade, concisão e ausência de informações redundantes.

Os requisitos funcionais apresentam descrições sucintas, enquanto os requisitos não funcionais apresentam informações complementares necessárias à definição de suas restrições e condições de verificação.

Embora os requisitos NF002 e NF003 apresentem descrições mais extensas, suas informações contribuem para a compreensão e verificação das restrições especificadas.

Não foram identificadas descrições cuja extensão comprometa a compreensão dos requisitos.

**Resultado:** 25 requisitos conformes.

### RV06 — Vocabulário do projeto

A avaliação identificou que o documento de requisitos já apresentava um glossário, definições dos atores e descrições dos principais elementos do domínio.

Entretanto, foram identificadas oportunidades de complementação do glossário, especialmente em relação às siglas, aos estados das ordens de serviço e aos termos técnicos utilizados nos requisitos não funcionais.

Também foi identificada uma divergência entre a sigla RNF apresentada no glossário e o prefixo NF utilizado na identificação dos requisitos não funcionais.

Como ação corretiva, o glossário foi atualizado e complementado, garantindo maior consistência terminológica e compreensão da especificação.

**Resultado após revisão:** 25 requisitos considerados conformes quanto ao vocabulário avaliado.

### RV07 — Mensurabilidade dos requisitos não funcionais

Os seis requisitos não funcionais foram avaliados quanto à objetividade e à existência de condições verificáveis.

Foram identificados critérios quantitativos, condições de execução, restrições de acesso, parâmetros de segurança e versões de navegadores que permitem determinar o atendimento de cada requisito.

| Requisito | Critério de verificação |
|---|---|
| NF001 | Apresentação de mensagem textual junto a cada campo obrigatório inválido após tentativa de envio. |
| NF002 | Reversão integral das modificações em 100% das falhas de persistência. |
| NF003 | Atendimento de pelo menos 95% das consultas em até dois segundos, nas condições especificadas. |
| NF004 | Utilização do algoritmo bcrypt com fator de custo mínimo igual a 10. |
| NF005 | Rejeição de 100% das requisições que violem o isolamento entre empresas. |
| NF006 | Compatibilidade dos fluxos principais de RF001 a RF019 com Google Chrome a partir da versão 130 e Mozilla Firefox a partir da versão 132. |

Todos os requisitos não funcionais apresentam condições objetivas de verificação, não dependendo exclusivamente de interpretações subjetivas.

**Resultado:** seis requisitos conformes e 19 requisitos não aplicáveis.

### RV08 — Identificação da fonte

Os requisitos do FieldOps foram definidos a partir da concepção e especificação do projeto, considerando seu contexto acadêmico e as necessidades operacionais previstas para o sistema.

O documento apresenta uma declaração geral sobre a origem dos requisitos, esclarecendo que foram derivados do escopo proposto do FieldOps e que não houve entrevistas com usuários reais.

Os requisitos funcionais estão organizados em módulos:

- Empresa e Acesso.
- Clientes.
- Técnicos.
- Serviços.
- Ordens de Serviço.
- Operação de Campo.

Os requisitos não funcionais estão organizados de acordo com as respectivas características de qualidade.

Considerando a identificação geral da origem e a contextualização dos grupos de requisitos, o critério foi considerado atendido quanto à sua finalidade.

**Resultado:** 25 requisitos considerados atendidos.

### RV09 — Rastreabilidade com casos de uso

Foram analisados os quatro diagramas de casos de uso do FieldOps:

- Visão do Administrador — Cadastros.
- Visão do Administrador — Ordens de Serviço.
- Visão do Técnico.
- Visão do Usuário Não Autenticado.

Todos os requisitos funcionais possuem casos de uso correspondentes, com nomes consistentes com a especificação e associados aos respectivos atores autorizados.

Os requisitos RF003 e RF004 estão associados tanto ao Administrador da Empresa quanto ao Técnico, respeitando as permissões estabelecidas na especificação.

**Resultado:** 19 requisitos conformes e seis requisitos não aplicáveis.

### RV10 — Rastreabilidade com o backlog

Foram verificadas as tarefas cadastradas no GitHub Project do FieldOps.

Todos os 19 requisitos funcionais e seis requisitos não funcionais possuem issues correspondentes, identificadas pelos respectivos códigos em seus títulos.

Também foram identificadas quatro tarefas relacionadas aos testes unitários, testes de validação e automação de testes de interface, contendo referências aos requisitos envolvidos.

Não foram identificados requisitos sem correspondência no backlog.

**Resultado:** 25 requisitos conformes.

## 5. Matriz individual de conformidade

A matriz apresenta os resultados da avaliação considerando a versão revisada dos critérios e as ações corretivas realizadas no documento de requisitos.

| Requisito | RV01 | RV02 | RV03 | RV04 | RV05 | RV06 | RV07 | RV08 | RV09 | RV10 |
|---|---|---|---|---|---|---|---|---|---|---|
| RF001 | C | C | C | C | C | C | NA | C | C | C |
| RF002 | C | C | C | C | C | C | NA | C | C | C |
| RF003 | C | C | C | C | C | C | NA | C | C | C |
| RF004 | C | C | C | C | C | C | NA | C | C | C |
| RF005 | C | C | C | C | C | C | NA | C | C | C |
| RF006 | C | C | C | C | C | C | NA | C | C | C |
| RF007 | C | C | C | C | C | C | NA | C | C | C |
| RF008 | C | C | C | C | C | C | NA | C | C | C |
| RF009 | C | C | C | C | C | C | NA | C | C | C |
| RF010 | C | C | C | C | C | C | NA | C | C | C |
| RF011 | C | C | C | C | C | C | NA | C | C | C |
| RF012 | C | C | C | C | C | C | NA | C | C | C |
| RF013 | C | C | C | C | C | C | NA | C | C | C |
| RF014 | C | C | C | C | C | C | NA | C | C | C |
| RF015 | C | C | C | C | C | C | NA | C | C | C |
| RF016 | C | C | C | C | C | C | NA | C | C | C |
| RF017 | C | C | C | C | C | C | NA | C | C | C |
| RF018 | C | C | C | C | C | C | NA | C | C | C |
| RF019 | C | C | C | C | C | C | NA | C | C | C |
| NF001 | C | NA | C | C | C | C | C | C | NA | C |
| NF002 | C | NA | C | C | C | C | C | C | NA | C |
| NF003 | C | NA | C | C | C | C | C | C | NA | C |
| NF004 | C | NA | C | C | C | C | C | C | NA | C |
| NF005 | C | NA | C | C | C | C | C | C | NA | C |
| NF006 | C | NA | C | C | C | C | C | C | NA | C |

Legenda: C — Conforme; NC — Não conforme; NA — Não aplicável.

## 6. Problemas identificados e ações corretivas

| ID | Problema identificado | Ação realizada | Situação |
|---|---|---|---|
| P01 | Divergência entre os prefixos NF e RNF. | Padronização dos identificadores não funcionais com o prefixo NF no padrão de verificação e no glossário. | Resolvido |
| P02 | Restrição excessiva quanto à utilização de conjunções. | Revisão da RV04, considerando o contexto e a existência efetiva de ambiguidade. | Resolvido |
| P03 | Limite fixo de palavras nas descrições. | Revisão da RV05, priorizando concisão e compreensão, conforme a bibliografia. | Resolvido |
| P04 | Exigência adicional de repetição do identificador no diagrama de casos de uso. | Revisão da RV09, mantendo a correspondência pelo nome e a associação com atores autorizados. | Resolvido |
| P05 | Possibilidade de ambiguidade no NF006. | Delimitação explícita dos requisitos funcionais abrangidos pela compatibilidade. | Resolvido |
| P06 | Glossário incompleto e inconsistência terminológica. | Complementação do glossário com siglas, estados operacionais e termos técnicos. | Resolvido |

Os problemas P01 a P04 foram identificados durante a revisão do padrão de verificação. Os problemas P05 e P06 foram identificados durante a análise da especificação.

## 7. Rastreabilidade dos requisitos

A tabela apresenta a correspondência entre os requisitos especificados e as issues do repositório FieldOps.

| Requisito | Issue |
|---|---|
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

As atividades de teste estão representadas pelas issues #27 a #30.

Product Backlog: https://github.com/users/andreLuAlmeida/projects/1

Issues: https://github.com/andreLuAlmeida/fieldops/issues

## 8. Resultado consolidado

| Critério | Conformes | Atendidos com ressalva | Não conformes | Não aplicáveis |
|---|---:|---:|---:|---:|
| RV01 | 25 | 0 | 0 | 0 |
| RV02 | 19 | 0 | 0 | 6 |
| RV03 | 25 | 0 | 0 | 0 |
| RV04 | 25 | 0 | 0 | 0 |
| RV05 | 25 | 0 | 0 | 0 |
| RV06 | 25 | 0 | 0 | 0 |
| RV07 | 6 | 0 | 0 | 19 |
| RV08 | 0 | 25 | 0 | 0 |
| RV09 | 19 | 0 | 0 | 6 |
| RV10 | 25 | 0 | 0 | 0 |
| Total | 194 | 25 | 0 | 31 |

Foram realizadas 250 verificações individuais, das quais 219 correspondem a critérios aplicáveis.

Das verificações aplicáveis, 219 foram consideradas plenamente conformes.

## 9. Conclusão

A avaliação permitiu identificar problemas de padronização, ambiguidade e consistência terminológica na especificação dos requisitos do FieldOps.

As ações corretivas contribuíram para melhorar a clareza, a organização, a verificabilidade e a rastreabilidade dos requisitos.

Após as revisões, todos os requisitos foram considerados atendidos quanto à finalidade dos critérios avaliados.

A avaliação contribuiu para o estabelecimento de uma especificação consistente e adequada ao prosseguimento das atividades de projeto, implementação e testes.

## 10. Referências

MAGELA, Rogério. **Engenharia de Software Aplicada: Fundamentos.** Alta Books. Capítulo 1 — Análise de Requisitos.

FIELDOPS. Documento de Requisitos do FieldOps.

FIELDOPS. Regras de Verificação e Análise de Requisitos.

FIELDOPS. Product Backlog e issues do projeto.

UNIVERSIDADE FEDERAL DE LAVRAS. GCC188 — Engenharia de Software. Orientações e atividades do projeto final.