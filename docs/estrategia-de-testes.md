# Estratégia de Testes — PlayLab

## Objetivo
Validar jornadas representativas de uma aplicação web de prática, priorizando comportamento observável, feedback ao usuário, sincronização assíncrona, acessibilidade básica e adaptação mobile.

## Escopo
- Gerenciamento de usuários: renderização, cabeçalhos, pesquisa, estado sem resultados, ordenação, paginação, situação e edição.
- Formulário de registro: preenchimento e submissão válida.
- Dropdown com carregamento atrasado: disponibilização e seleção de opção.
- Acessibilidade: nome acessível e estado `aria-expanded` de controle interativo.
- Responsividade: conteúdo adaptado ao viewport mobile e ausência de overflow horizontal.
- Compatibilidade: Chromium desktop e mobile em Chromium. A matriz GitHub Actions também prepara Firefox.

## Fora de escopo
Testes de carga/stress, segurança ofensiva, validação completa de regras de negócio de backend, cobertura exaustiva de todos os 50+ componentes, teste visual pixel-perfect e compatibilidade com navegadores não suportados pelo Playwright.

## Riscos identificados
| Risco | Impacto | Prioridade | Mitigação |
|---|---|---|---|
| Usuário não consegue localizar registros | Alto | P1 | Pesquisa por nome e resultado vazio |
| Tabela renderiza estrutura incorreta | Alto | P1 | Verificação semântica de cabeçalhos e estado |
| Ordenação não responde ao usuário | Médio | P1 | Acionamento e validação do indicador de ordenação |
| Formulário válido não conclui fluxo | Alto | P1 | Preenchimento e feedback de sucesso |
| Dropdown assíncrono não carrega opções | Médio | P1 | Aguardar opções observáveis, sem sleep |
| Controle não comunica estado a tecnologias assistivas | Médio | P1 | Verificar nome acessível e `aria-expanded` |
| Layout mobile oculta ou corta conteúdo | Médio | P1 | Viewport 390×844 e verificação de overflow |

## Critérios de priorização
P1 representa fluxo central ou falha com impacto direto na conclusão/entendimento de uma tarefa. P2 representa comportamento complementar com workaround. A cobertura principal segue a matriz de cenários e foi ampliada com as ações essenciais de gerenciamento de usuários.

## Estratégia de cobertura
A suíte contém cenários de usuários, formulário, dropdown assíncrono, acessibilidade e responsividade. Os cenários USR-06 a USR-08 ampliam a cobertura de usuários com paginação, situação e edição. Cenários condicionados a registros seed são explicitamente skipped quando não há dados disponíveis, sem fabricar massa ou assumir conteúdo que o ambiente não fornece.

## Estratégia de automação
- Page Object pequeno para navegação e componentes da tabela.
- Fixture para fornecer o Page Object aos testes.
- Locators semânticos (`getByRole`, `getByPlaceholder`, `getByLabel`) e escopo pelo componente.
- Asserções web-first e polling para estados assíncronos.
- Sem `waitForTimeout`; sincronização por visibilidade, habilitação, contagem e estado.
- Dados únicos por execução para pesquisa negativa e e-mail.
- Isolamento padrão do Playwright por contexto de teste.

## Navegadores e resoluções
- Chromium: execução principal desktop.
- Firefox: linha preparada na matriz GitHub Actions; requer projeto correspondente em `playwright.config.ts`.
- Mobile Chromium: perfil iPhone 13, viewport nominal 390×844.

## Critérios de entrada
Aplicação acessível pela URL configurada, Node.js 20+ instalado, dependências instaladas e navegadores Playwright disponíveis.

## Critérios de saída
Execução concluída, falhas triadas, relatório HTML gerado e evidências preservadas. Cenários skipped devem ter motivo registrado; não são contabilizados como aprovados.

## Limitações conhecidas
- O dataset inicial da tabela pode variar ou estar vazio. USR-03 depende de ao menos um registro preexistente.
- A interface pública pode mudar rótulos, acessibilidade ou estrutura; seletores devem ser atualizados após inspeção da versão vigente.
- O feedback de sucesso do formulário e o indicador de ordenação precisam ser confirmados na execução real; a extração estática do site não expõe todos os estados pós-interação.
- O teste de acessibilidade cobre um contrato ARIA específico, não equivale a auditoria WCAG completa. Recomenda-se axe-core mais validação manual com teclado/leitor de tela como evolução.

## Frequência recomendada
Pull request: executar pelo menos o projeto Chromium. Branch principal: Chromium, mobile Chromium e, após configurar o projeto Firefox, Firefox. Execução manual: pelo `workflow_dispatch` após alteração relevante ou investigação de falha.

## Próximos passos
1. Declarar o projeto Firefox na configuração local para alinhar a configuração com o workflow GitHub Actions.
2. Executar contra a instância real e ajustar seletores/feedbacks conforme DOM pós-interação.
3. Adicionar massa de dados controlada, se a aplicação oferecer API ou fluxo de criação.
4. Expandir acessibilidade com axe-core e critérios WCAG selecionados.
5. Adicionar upload, modal e interceptação de rede em ciclos posteriores.
