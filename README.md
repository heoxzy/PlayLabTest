# Front Web QA Challenge — PlayLab

Projeto de automação E2E criado a partir do enunciado **Case Técnico — Engenharia de Qualidade Front Web**.

**Aplicação-alvo:** https://playwrightlab.github.io/  
**Stack:** Node.js, TypeScript, Playwright Test e GitHub Actions.

## Escopo implementado

| ID | Cenário |
|---|---|
| USR-01 | Tabela de usuários e cabeçalhos |
| USR-03 | Pesquisa de usuário existente (skipped se a tabela estiver vazia) |
| USR-04 | Pesquisa sem resultados |
| USR-05 | Acionamento de ordenação |
| USR-06 | Navegação entre páginas da tabela |
| USR-07 | Validação dos estados/situações dos usuários |
| USR-08 | Edição de usuário e validação da alteração |
| FRM-01 | Submissão válida do registro |
| DYN-01 | Dropdown assíncrono |
| A11Y-01 | Nome acessível e estado ARIA |
| RSP-02 | Conteúdo e overflow em viewport mobile |

O conjunto cobre os cenários previstos no desafio e amplia a automação de usuários com paginação, situações e edição. A matriz e a justificativa estão em `docs/`.

## Pré-requisitos

- Node.js 20 ou superior (recomendado Node 22).
- npm.
- Acesso à aplicação PlayLab.

## Instalação

```bash
npm install
npx playwright install
```

Para instalar os navegadores disponíveis no ambiente local:

```bash
npx playwright install chromium
npx playwright install --with-deps chromium
```

## Execução

```bash
npm test                 # todos os projetos configurados
npm run test:chromium    # Chromium desktop
npm run test:mobile      # somente cenário mobile
npm run test:users       # grupo de usuários
npm run test:forms       # formulário
npm run test:dynamic     # componente assíncrono
npm run test:a11y        # acessibilidade
npm run test:headed      # navegador visível
npm run test:ui          # Playwright UI Mode
npm run typecheck        # verificação TypeScript
```

URL customizada:

```bash
# PowerShell
$env:BASE_URL="https://playwrightlab.github.io/"; npm test

# Linux/macOS
BASE_URL=https://playwrightlab.github.io/ npm test
```

## Relatório e evidências

Após a execução:

```bash
npm run report
```

O relatório HTML fica em `playwright-report/`. Falhas geram screenshot, vídeo e trace em `test-results/`. Esses diretórios são artefatos de execução e não devem ser versionados.

## Arquitetura

```text
front-web-qa-challenge/
├── .github/workflows/tests.yml
├── docs/
│   ├── estrategia-de-testes.md
│   └── matriz-de-cenarios.md
├── src/
│   ├── data/test-data.ts
│   ├── fixtures/test.fixture.ts
│   └── pages/playlab.page.ts
├── tests/
│   ├── users/users.spec.ts
│   ├── forms/registration.spec.ts
│   ├── dynamic/delayed-dropdown.spec.ts
│   ├── accessibility/accessibility.spec.ts
│   └── responsive/responsive.spec.ts
├── .env.example
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Seletores e sincronização

A preferência é por `getByRole`, `getByLabel` e `getByPlaceholder`, com escopo no componente. Não há XPath absoluto nem espera fixa. A sincronização utiliza auto-wait do Playwright, `expect` web-first e `expect.poll` para observar o carregamento de opções.

## Dados de teste

Os valores de formulário são fictícios. O e-mail de cadastro e a pesquisa negativa recebem sufixo temporal para reduzir colisões. O cenário de usuário existente usa o primeiro registro real retornado pela tabela; caso a aplicação não tenha registros seed, o teste é skipped explicitamente.

## Decisões técnicas e limitações

- Page Object é intencionalmente pequeno: encapsula navegação e seletores da tabela sem esconder a intenção dos testes.
- Chromium é o navegador principal e mobile usa emulação iPhone 13 com Chromium. O workflow GitHub Actions mantém uma matriz preparada para Chromium, Firefox e mobile; o projeto Firefox deve existir na configuração Playwright antes da execução desse item.
- A extração pública da página confirma os módulos e rótulos, mas não revela todos os estados dinâmicos pós-clique. Por isso, feedback de sucesso do formulário e indicador de ordenação devem ser confirmados na primeira execução real e os seletores ajustados ao DOM observado, se necessário.
- A validação de acessibilidade cobre um estado ARIA, não uma auditoria WCAG completa.
- A aplicação é externa e pode mudar; não há backend local ou massa de dados controlada neste projeto.

## Pipeline CI/CD

O workflow `.github/workflows/tests.yml` executa em `push`, `pull_request` e manualmente (`workflow_dispatch`). A matriz contém `chromium`, `firefox` e `mobile-chromium`, usa Node.js 22, `npm ci`, instala os navegadores no Ubuntu e publica relatório/evidências mesmo quando os testes falham. Como o projeto Firefox ainda não está declarado em `playwright.config.ts`, essa etapa deve ser habilitada adicionando o projeto correspondente antes de usar a matriz completa no GitHub Actions.

## Uso de Inteligência Artificial

O projeto foi estruturado com apoio de IA para leitura do enunciado, proposta de arquitetura, matriz de cenários, documentação e geração inicial dos testes. Antes da entrega, o responsável deve executar a suíte contra a aplicação real, conferir o DOM e os resultados, revisar cada seletor/asserção e registrar alterações manuais. A responsabilidade pela validação final e pela explicação técnica é do candidato.

## Próximos passos

1. Executar `npm ci`, instalar browsers e validar `npm test`.
2. Declarar o projeto Firefox em `playwright.config.ts` antes de ativar a linha Firefox da matriz de CI.
3. Ajustar locators/asserções com base nos resultados reais da versão corrente do PlayLab.
4. Anexar evidência de uma execução limpa no README ou no GitHub Actions.
5. Evoluir para axe-core, upload, modais, rede e dados de teste controlados, conforme prioridade.
