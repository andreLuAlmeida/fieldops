# FieldOps - Boas Práticas de Codificação

## 1. Objetivo

Este documento estabelece as regras de codificação
adotadas no desenvolvimento do FieldOps, buscando
garantir legibilidade, consistência, segurança,
manutenibilidade e qualidade do software.

## 2. Regras de codificação

### BC01 - Padronização de nomenclatura

Os identificadores deverão possuir nomes descritivos
e seguir os padrões estabelecidos abaixo.

| Elemento | Notação | Exemplo |
|---|---|---|
| Classes | PascalCase | ClienteService |
| Componentes React | PascalCase | ClientFormPage |
| Interfaces e tipos | PascalCase | OrderInput |
| Variáveis | camelCase | clienteId |
| Funções e métodos | camelCase | buscarPorId |
| Constantes globais | UPPER_SNAKE_CASE | MAX_ATTEMPTS |
| Tabelas e colunas SQL | snake_case | ordens_servico |
| Diretórios de código | minúsculas | repositories |

Deverão ser evitadas abreviações desnecessárias
e identificadores que não expressem sua finalidade.

### BC02 - Documentação e comentários

Métodos complexos, regras de negócio relevantes
e comportamentos não evidentes deverão possuir
documentação ou comentários explicativos.

Os comentários deverão explicar a finalidade
ou justificativa da implementação, evitando
repetir informações evidentes no código.

Sempre que pertinente, deverão ser referenciados
os identificadores das regras de negócio.

### BC03 - Responsabilidade única (SRP)

Cada classe, função, componente ou módulo deverá
possuir uma responsabilidade principal bem definida.

Controllers deverão tratar requisições e respostas.
Services deverão concentrar regras de negócio.
Repositories deverão realizar operações de persistência.

Essa regra aplica o princípio da responsabilidade
única, pertencente aos princípios SOLID.

### BC04 - Funções pequenas e coesas

As funções deverão executar operações com
finalidades claramente definidas.

Funções que acumulem responsabilidades distintas
deverão ser divididas em operações menores,
facilitando leitura, manutenção e testes.

### BC05 - Evitar duplicação de código (DRY)

Regras de negócio e operações utilizadas em
diferentes partes do sistema deverão ser
centralizadas em funções ou módulos reutilizáveis.

Por exemplo, as validações de CPF e CNPJ
não deverão ser duplicadas entre diferentes
funcionalidades de cadastro.

### BC06 - Tratamento adequado de erros

Erros de validação, autenticação, autorização,
regras de negócio e persistência deverão
ser tratados adequadamente.

As mensagens apresentadas aos usuários deverão
ser compreensíveis e não deverão expor
credenciais ou detalhes internos da aplicação.

A API deverá utilizar códigos de resposta HTTP
compatíveis com o resultado das operações.

### BC07 - Validação e segurança dos dados

Os dados recebidos pela API deverão ser
validados antes de serem processados.

Consultas SQL deverão utilizar parâmetros,
evitando concatenação direta de entradas
fornecidas pelos usuários.

Credenciais deverão permanecer em variáveis
de ambiente e senhas deverão ser armazenadas
utilizando mecanismos seguros de hash.

### BC08 - Organização em camadas

A implementação deverá respeitar a arquitetura
e as responsabilidades estabelecidas nos
diagramas de projeto do FieldOps.

A interface deverá comunicar-se com a API.
As rotas deverão encaminhar requisições aos controllers.
Os controllers deverão utilizar os services.
Os services deverão utilizar os repositories.

A interface não deverá acessar diretamente
o banco de dados.

### BC09 - Consistência de formatação

O código deverá utilizar indentação de dois
espaços, organização dos imports e formatação
consistente.

As ferramentas de análise estática disponíveis,
como ESLint, deverão ser utilizadas para
identificar problemas de codificação.

### BC10 - Testabilidade e verificação

As regras de negócio deverão ser implementadas
de forma que possam ser testadas isoladamente
sempre que possível.

Os testes deverão possuir nomes descritivos
que identifiquem o comportamento verificado.

As alterações deverão ser verificadas antes
da integração à branch principal.

## 3. Checklist de verificação

Antes da integração de alterações, verificar:

- [ ] Os identificadores seguem a notação definida?
- [ ] As regras complexas estão documentadas?
- [ ] Os módulos possuem responsabilidades bem definidas?
- [ ] As funções são coesas e legíveis?
- [ ] Foi evitada duplicação desnecessária de código?
- [ ] Os erros são tratados adequadamente?
- [ ] Os dados recebidos são validados?
- [ ] A arquitetura em camadas foi respeitada?
- [ ] A formatação está consistente?
- [ ] As verificações e testes disponíveis foram executados?

## 4. Aplicação das regras

As regras deste documento deverão ser aplicadas
durante a implementação e manutenção do FieldOps.

Não conformidades identificadas deverão ser
corrigidas ou registradas como tarefas técnicas
no backlog do projeto.
