# FieldOps

SaaS B2B multiempresa para gestão de equipes externas, ordens de serviço, agenda e roteamento.

Projeto desenvolvido para a disciplina **GCC188 - Engenharia de Software**, da Universidade Federal de Lavras - UFLA, no semestre 2026/2.

## 1. Contexto do Problema e Solução

### 1.1 Problema

Empresas que realizam atendimentos externos, como assistências técnicas, oficinas mecânicas, provedores de internet, empresas de manutenção elétrica, climatização, energia solar, facilities e manutenção industrial, precisam organizar diariamente clientes, técnicos, serviços, locais de atendimento e horários.

Em empresas de pequeno e médio porte, essas informações muitas vezes ficam distribuídas entre planilhas, agendas, mensagens, ligações telefônicas e anotações individuais dos funcionários.

Esse processo dificulta:

- o acompanhamento das ordens de serviço;
- a distribuição dos atendimentos entre os técnicos;
- a identificação de conflitos de horário;
- a consulta do histórico de atendimentos;
- o acompanhamento da situação atual de cada serviço;
- a organização dos deslocamentos até os clientes;
- a centralização das informações de diferentes setores da empresa.

Além disso, empresas que possuem vários técnicos em campo precisam saber quem está responsável por cada atendimento, em qual local o serviço será realizado e qual é o seu status.

### 1.2 Solução

O **FieldOps** é uma plataforma web SaaS multiempresa voltada para o gerenciamento de equipes externas e serviços realizados em campo.

O sistema permitirá que diferentes empresas utilizem a mesma plataforma mantendo seus dados isolados entre si.

Cada empresa poderá gerenciar seus próprios:

- usuários;
- clientes;
- técnicos;
- serviços;
- locais de atendimento;
- ordens de serviço;
- agenda de atendimentos.

Uma ordem de serviço poderá relacionar um cliente, um local de atendimento, um serviço e um técnico responsável.

O sistema também será projetado para oferecer visualização dos atendimentos em mapa e informações de rota para auxiliar o deslocamento dos profissionais.

Entre os tipos de empresas que poderão utilizar o FieldOps estão:

- oficinas e serviços mecânicos;
- provedores e assistências técnicas de internet;
- empresas de climatização;
- assistência técnica de equipamentos;
- empresas de manutenção elétrica;
- empresas de energia solar;
- empresas de facilities;
- manutenção industrial;
- outros negócios que possuam equipes externas.

### 1.3 Principais Funcionalidades Previstas

- autenticar usuários;
- controlar o acesso de usuários por empresa;
- gerenciar clientes;
- gerenciar técnicos;
- gerenciar serviços;
- gerenciar locais de atendimento;
- gerenciar ordens de serviço;
- atribuir técnicos aos atendimentos;
- acompanhar o status das ordens de serviço;
- consultar a agenda de atendimentos;
- visualizar locais de atendimento em mapa;
- visualizar rotas para atendimentos.

---

## 2. Instruções para Uso

O sistema ainda está em desenvolvimento.

As instruções desta seção serão atualizadas conforme os módulos executáveis do projeto forem disponibilizados.

### 2.1 Pré-requisitos

Para executar o sistema localmente serão utilizados:

- Node.js;
- npm;
- PostgreSQL;
- navegador web atualizado.

As versões adotadas estão descritas na seção **Tecnologias**.

### 2.2 Obter o Projeto

O projeto pode ser obtido pelo Git utilizando:

```bash
git clone https://github.com/andreLuAlmeida/fieldops.git
cd fieldops
```

Também é possível acessar o repositório no GitHub e utilizar:

```text
Code > Download ZIP
```

### 2.3 Execução

O processo completo de instalação e execução será documentado conforme o frontend e o backend forem implementados.

A estrutura prevista será:

```text
Frontend -> aplicação React
Backend  -> API Node.js
Banco    -> PostgreSQL
```

---

## 3. Instruções para Desenvolvedores

### 3.1 Clonar o Repositório

```bash
git clone https://github.com/andreLuAlmeida/fieldops.git
cd fieldops
```

### 3.2 Verificar o Ambiente

Os principais comandos utilizados para verificar o ambiente são:

```bash
git --version
node --version
npm --version
psql --version
code --version
```

### 3.3 Instalação das Dependências

Quando os módulos forem inicializados, as dependências serão instaladas separadamente.

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd frontend
npm install
```

### 3.4 Execução

A execução prevista será feita em dois processos.

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

As portas e demais configurações serão registradas nesta documentação após a criação dos módulos.

### 3.5 Controle de Versão

O FieldOps utiliza Git e GitHub para controle de versão,
gerenciamento de tarefas e rastreabilidade dos requisitos.

#### 3.5.1 Organização das branches

| Branch | Finalidade |
|---|---|
| `main` | Versão principal e estável do sistema. |
| `feat/*` | Desenvolvimento de funcionalidades. |
| `fix/*` | Correção de defeitos. |
| `docs/*` | Atualização de documentação. |
| `test/*` | Desenvolvimento de testes. |
| `refactor/*` | Reestruturação de código. |
| `chore/*` | Configuração e manutenção do projeto. |

As branches deverão ser criadas a partir da main atualizada.
As alterações deverão ser integradas por Pull Requests.

#### 3.5.2 Padrão de commits

As mensagens deverão seguir o padrão:

`tipo(escopo): descrição da alteração`

| Tipo | Finalidade |
|---|---|
| feat | Nova funcionalidade. |
| fix | Correção de defeito. |
| docs | Alteração de documentação. |
| test | Criação ou alteração de testes. |
| refactor | Reestruturação de código. |
| style | Alteração de formatação. |
| chore | Manutenção e configuração. |
| build | Alteração de dependências ou compilação. |

Exemplos:

- `feat(clientes): implementar RF005 cadastrar cliente`
- `fix(ordens): corrigir conflito de agenda`
- `docs(uml): adicionar diagramas de sequencia`
- `test(clientes): verificar validacao de CPF`

Os commits deverão ser pequenos, objetivos e frequentes.
Quando aplicável, deverão identificar os requisitos relacionados.

#### 3.5.3 Fluxo de desenvolvimento

1. Selecionar uma tarefa no backlog da Sprint.
2. Mover a tarefa para Desenvolvendo no Kanban.
3. Atualizar a branch main.
4. Criar uma branch específica para a atividade.
5. Implementar e realizar commits incrementais.
6. Mover a tarefa para Teste de Sistema.
7. Executar as verificações e testes aplicáveis.
8. Criar um Pull Request.
9. Integrar as alterações à main após a verificação.
10. Mover a tarefa para Finalizado.

#### 3.5.4 Pull Requests

Os Pull Requests deverão conter:

- Título objetivo.
- Descrição das alterações realizadas.
- Referência às issues e aos requisitos relacionados.
- Informações sobre verificações e testes realizados.

Eventuais conflitos deverão ser resolvidos antes da integração.

#### 3.5.5 Organização dos arquivos

| Diretório | Conteúdo |
|---|---|
| `frontend/` | Código-fonte da interface web. |
| `backend/` | Código-fonte da API e regras de negócio. |
| `Requisitos/` | Documentação de requisitos. |
| `Diagramas/` | Diagramas UML e arquivos editáveis. |
| `Padroes-Adotados/` | Normas e padrões de desenvolvimento. |
| `tests/` | Testes automatizados do sistema. |

Os documentos deverão possuir nomes descritivos.
Preferencialmente, os nomes dos arquivos de documentação
não deverão conter espaços ou caracteres acentuados.

#### 3.5.6 Arquivos ignorados

O arquivo `.gitignore` deverá impedir o versionamento de:

- Dependências instaladas.
- Credenciais e variáveis de ambiente privadas.
- Arquivos temporários.
- Logs.
- Resultados de compilação.
- Relatórios de testes gerados automaticamente.

Arquivos `.env.example` poderão ser versionados,
desde que não contenham informações sensíveis.

#### 3.5.7 Tags e releases

As versões e baselines do projeto deverão ser identificadas
por tags Git e publicadas utilizando GitHub Releases.

Cada release deverá possuir notas descrevendo as funcionalidades,
correções e documentos disponibilizados.

---

## 4. Tecnologias

### Frontend

Tecnologias definidas para o frontend:

- **React** - biblioteca utilizada para construção da interface web.
- **TypeScript** - linguagem utilizada no frontend para adicionar tipagem estática ao JavaScript.
- **Vite** - ferramenta de desenvolvimento e build do frontend.
- **HTML5** - estrutura das interfaces.
- **CSS3** - estilização das interfaces.

As versões exatas serão registradas após a inicialização do projeto frontend.

### Backend

- **Node.js 22.23.2** - ambiente de execução JavaScript utilizado no backend.
- **npm 10.9.8** - gerenciador de pacotes utilizado para instalar e gerenciar as dependências do projeto.
- **JavaScript** - linguagem principal utilizada no backend.
- **Express** - framework planejado para implementação da API REST.

A versão do Express será registrada após sua instalação no projeto.

### Banco de Dados

- **PostgreSQL 18.6** - banco de dados relacional utilizado para persistência das informações.

### Outras Ferramentas

- **Git 2.53.0** - controle de versão.
- **GitHub** - hospedagem do repositório, colaboração, backlog e releases.
- **Visual Studio Code 1.146.0** - editor de código utilizado no desenvolvimento.
- **Astah UML** - ferramenta utilizada para criação dos diagramas UML.
- **Figma** - ferramenta prevista para prototipação das interfaces.

### Tecnologias Previstas para Etapas Posteriores

- React Leaflet - integração de mapas no frontend;
- OpenStreetMap - dados cartográficos;
- OSRM - cálculo de rotas;
- Zod - validação de dados da API;
- bcrypt - hash de senhas;
- JWT - autenticação baseada em token;
- Vitest - testes unitários;
- Supertest - testes da API;
- Playwright - testes automatizados de interface.

---

## 5. Organização do Projeto

A estrutura inicial do repositório é:

```text
fieldops/
│
├── backend/
│   └── src/
│
├── frontend/
│   └── src/
│
├── Requisitos/
│
├── Diagramas/
│
├── Padroes-Adotados/
│
├── tests/
│
├── .gitignore
└── README.md
```

### backend/

Contém o código responsável pela API, regras de negócio, autenticação, controle de acesso e comunicação com o PostgreSQL.

A estrutura interna será expandida durante a implementação.

### frontend/

Contém a aplicação web que será desenvolvida utilizando React e TypeScript.

### Requisitos/

Contém o documento de requisitos, casos de uso, arquivos dos diagramas relacionados aos requisitos e demais artefatos de especificação do produto.

### Diagramas/

Contém os diagramas de projeto, incluindo:

- diagrama de classes;
- diagrama de pacotes;
- diagramas de sequência;
- diagrama de implantação.

### Padroes-Adotados/

Contém as regras e padrões adotados durante o desenvolvimento, incluindo:

- critérios de verificação e análise de requisitos;
- boas práticas de codificação;
- outros padrões definidos durante o projeto.

### tests/

Contém os testes automatizados do sistema.

---

## 6. Arquitetura Prevista

A arquitetura geral prevista é:

```text
React + TypeScript
        |
        | HTTP / REST / JSON
        v
Node.js + Express
        |
        | SQL
        v
PostgreSQL
```

No backend, a aplicação será organizada utilizando separação de responsabilidades:

```text
Routes
  |
Controllers
  |
Services
  |
Repositories
  |
PostgreSQL
```

---

## 7. Arquitetura Multiempresa

O FieldOps será desenvolvido como uma aplicação multiempresa.

Cada organização utilizará a mesma plataforma, porém seus dados deverão permanecer isolados dos dados pertencentes às demais empresas.

Cada empresa poderá possuir seus próprios:

- usuários;
- clientes;
- técnicos;
- serviços;
- locais de atendimento;
- ordens de serviço.

Essa arquitetura permitirá que empresas de segmentos diferentes utilizem a mesma plataforma adaptando o catálogo de serviços às suas atividades.

---

## 8. Status do Projeto

O projeto encontra-se atualmente na etapa de preparação do ambiente e definição inicial da arquitetura.

Já foram realizados:

- criação do repositório GitHub;
- configuração do Git;
- configuração do ambiente de desenvolvimento;
- instalação do Node.js;
- instalação e inicialização do PostgreSQL;
- definição inicial da estrutura de diretórios;
- criação do arquivo `.gitignore`.

As próximas etapas incluem:

- especificação dos requisitos funcionais;
- especificação dos requisitos não funcionais;
- elaboração dos casos de uso;
- prototipação das interfaces;
- modelagem do domínio;
- implementação do backend;
- implementação do frontend;
- implementação dos testes automatizados.

---

## 9. Padrões de Desenvolvimento

Os padrões adotados no desenvolvimento do FieldOps
estão documentados nos seguintes arquivos:

- [Regras de verificação e análise de requisitos](Padroes-Adotados/Regras-de-Verificacao-e-Analise-de-Requisitos.md)
- [Boas práticas de codificação](Padroes-Adotados/Boas-Praticas-de-Codificacao.md)

--

## Terceira baseline — V0.4

### Funcionalidades implementadas

- Cadastro de empresas e administradores.
- Autenticação, encerramento de sessão e alteração de senha.
- CRUD de clientes.
- Cadastro e consulta de técnicos.
- Cadastro e consulta de serviços.
- CRUD composto de ordens de serviço, itens e reservas de agenda.
- Controle de conflitos de agendamento.
- Consulta e execução de atendimentos pelos técnicos.
- Controle de acesso por perfil e empresa.

### Tecnologias utilizadas

- Frontend: React, TypeScript, Vite e Tailwind CSS.
- Backend: Node.js, Express e JavaScript.
- Banco de dados: PostgreSQL.
- Autenticação: JWT e bcrypt.
- Validação de dados: Zod.
- Testes unitários: Node Test Runner.
- Testes de interface: Selenium IDE.

### Execução local

O sistema necessita de Node.js, npm e PostgreSQL, com o banco de dados e as variáveis de ambiente previamente configurados.

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend, em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:3000/api

### Testes unitários

```bash
cd backend
npm test
npm run test:coverage
```

Foram implementados seis testes unitários para três métodos:

- ItemOrdem.calcularSubtotal()
- ReservaAgenda.sobrepoe()
- OrdemServico.iniciar()

Os seis testes foram aprovados.

### Testes de validação

A pasta `teste/` contém:

- Documento com cinco casos de testes de validação.
- Capturas de tela dos resultados.
- Relatório dos testes unitários e análise de cobertura.
- Projeto de automação de interface desenvolvido com Selenium IDE.

Para executar a automação, abra o arquivo `teste/FieldOps-Testes-Automatizados.side` no Selenium IDE, mantendo o frontend e o backend ativos e os dados de demonstração cadastrados.

### Versionamento

As regras de versionamento previamente estabelecidas permanecem válidas. O desenvolvimento utiliza branches específicas, commits descritivos, integração à branch main e estabelecimento de baselines por meio de tags e releases.
