# Matriz de Cenários

| ID | Jornada | Descrição | Tipo | Risco protegido | Prioridade | Automatizar? | Justificativa | Status inicial |
|---|---|---|---|---|---|---|---|---|
| USR-01 | Usuários | Validar tabela e cabeçalhos | UI/funcional | Estrutura indisponível/incorreta | P1 | Sim | Contrato central da tela | Implementado |
| USR-03 | Usuários | Pesquisar usuário existente | Funcional | Busca não localiza registros | P1 | Sim | Jornada de alto valor; requer seed | Implementado (condicional) |
| USR-04 | Usuários | Pesquisar usuário inexistente | Negativo | Estado vazio incorreto | P1 | Sim | Valida feedback de ausência | Implementado |
| USR-05 | Usuários | Acionar ordenação por nome | Funcional | Ordenação não acionável | P1 | Sim | Controle importante da tabela | Implementado |
| USR-06 | Usuários | Navegar entre páginas da tabela | Funcional/paginação | Navegação ou resumo incorreto | P1 | Sim | Valida mudança de página e intervalo exibido | Implementado |
| USR-07 | Usuários | Validar situação apresentada | Funcional/negativo | Status fora do contrato permitido | P1 | Sim | Confere active, inactive ou pending | Implementado |
| USR-08 | Usuários | Editar usuário e confirmar alteração | Funcional | Ação de edição não persiste | P1 | Sim | Exercita modal, edição e validação da tabela | Implementado |
| FRM-01 | Registro | Enviar dados válidos | Funcional | Cadastro não conclui | P1 | Sim | Caminho feliz do formulário | Implementado |
| DYN-01 | Dropdown | Carregar e selecionar opção | Assíncrono | Opções não carregam | P1 | Sim | Valida sincronização real | Implementado |
| A11Y-01 | Acessibilidade | Nome acessível e estado expandido | Acessibilidade | Estado não comunicado | P1 | Sim | Verifica contrato ARIA observável | Implementado |
| RSP-02 | Responsivo | Conteúdo em viewport mobile | Responsividade | Conteúdo inacessível em tela pequena | P1 | Sim | Requisito explícito | Implementado |
| UPL-01..05 | Upload | Tipos, tamanho, remoção | Funcional/negativo | Upload inválido | P2 | Não (nesta entrega) | Opcional; ampliar após estabilizar fluxo principal | Backlog |
| MOD-01 | Modal | Abrir/fechar e foco | UI/a11y | Diálogo não gerencia foco | P2 | Não | Menor prioridade para limite de 8 testes | Backlog |
| NET-01 | API | Resposta de sucesso/erro | Integração | Falha de comunicação | P2 | Não | Pode ser coberto em camada API dedicada | Backlog |
| DYN-03 | Tabela dinâmica | Validar colunas variáveis | Resiliência | Dependência de posição fixa | P2 | Não | Exige contrato de dados mais definido | Backlog |
