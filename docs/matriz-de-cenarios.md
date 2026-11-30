# Matriz de Cenários

A cobertura abaixo representa os cenários presentes na suíte Playwright atual. Alguns IDs são exercitados em mais de um arquivo para cobrir comportamento principal, estado dinâmico, acessibilidade ou responsividade.

| ID | Jornada | Descrição implementada | Tipo | Risco protegido | Prioridade | Arquivo principal | Status |
|---|---|---|---|---|---|---|---|
| USR-01 | Usuários | Validar tabela, cabeçalhos e presença de registro ou estado vazio | UI/funcional | Estrutura indisponível ou incorreta | P1 | `tests/users/users.spec.ts` | Implementado |
| USR-03 | Usuários | Pesquisar usuário existente pelo nome e validar uma única linha | Funcional | Busca não localiza registros | P1 | `tests/users/users.spec.ts` | Implementado (condicional) |
| USR-04 | Usuários | Pesquisar usuário inexistente e validar estado vazio | Negativo | Estado vazio incorreto | P1 | `tests/users/users.spec.ts` | Implementado |
| USR-05 | Usuários | Acionar ordenação pela coluna Name e observar alteração | Funcional | Ordenação não acionável | P1 | `tests/users/users.spec.ts` | Implementado |
| USR-06 | Usuários | Navegar da página 1 para página 2 e validar resumo e registros | Funcional/paginação | Navegação ou intervalo incorreto | P1 | `tests/users/users.spec.ts` | Implementado |
| USR-07 | Usuários | Validar status permitido do usuário Alice Johnson | Funcional/negativo | Situação fora de active, inactive ou pending | P1 | `tests/users/users.spec.ts` | Implementado |
| USR-08 | Usuários | Abrir edição do primeiro usuário, alterar o nome e validar a persistência | Funcional | Ação de edição não persiste | P1 | `tests/users/users.spec.ts` | Implementado |
| FRM-01 | Registro | Preencher e enviar o formulário de registro com dados válidos | Funcional | Cadastro não conclui | P1 | `tests/forms/registration.spec.ts` | Implementado |
| DYN-01 | Dropdown | Aguardar opções assíncronas, selecionar uma categoria e validar a seleção | Assíncrono | Opções não carregam ou seleção não ocorre | P1 | `tests/dynamic/delayed-dropdown.spec.ts` | Implementado |
| A11Y-01 | Acessibilidade | Validar nome acessível e estado `aria-expanded` de controle interativo | Acessibilidade | Estado não comunicado a tecnologias assistivas | P1 | `tests/accessibility/accessibility.spec.ts` | Implementado |
| RSP-02 | Responsivo | Validar conteúdo específico e ausência de overflow em 390×844 | Responsividade | Conteúdo inacessível ou cortado em tela pequena | P1 | `tests/responsive/responsive.spec.ts` | Implementado |

## Cobertura adicional por suíte

| Arquivo | Cenários complementares cobertos |
|---|---|
| `tests/users/users.spec.ts` | USR-01, USR-03, USR-04, USR-05, USR-06, USR-07, USR-08 |
| `tests/forms/registration.spec.ts` | FRM-01 |
| `tests/dynamic/delayed-dropdown.spec.ts` | DYN-01; variações dinâmicas de USR-01, USR-03, USR-04, USR-05 e FRM-01 |
| `tests/accessibility/accessibility.spec.ts` | A11Y-01; variações acessíveis de USR-01, USR-03, USR-04, USR-05 e FRM-01 |
| `tests/responsive/responsive.spec.ts` | RSP-02; variações mobile de USR-01, USR-03, USR-04, USR-05 e FRM-01 |

## Projetos configurados

| Projeto | Navegador/perfil | Cenários |
|---|---|---|
| `chromium` | Chromium desktop | Todos os cenários da suíte |
| `mobile-chromium` | Chromium com emulação iPhone 13, 390×844 | Cenários definidos em `tests/responsive/responsive.spec.ts` |

## Cenários futuros

| ID | Jornada | Descrição | Tipo | Risco protegido | Prioridade | Status |
|---|---|---|---|---|---|---|
| UPL-01..05 | Upload | Tipos, tamanho e remoção de arquivos | Funcional/negativo | Upload inválido | P2 | Backlog |
| MOD-01 | Modal | Abrir/fechar modal e validar foco | UI/a11y | Diálogo não gerencia foco | P2 | Backlog |
| NET-01 | API | Validar respostas de sucesso e erro | Integração | Falha de comunicação | P2 | Backlog |
| DYN-03 | Tabela dinâmica | Validar colunas e dados variáveis | Resiliência | Dependência de posição fixa | P2 | Backlog |
