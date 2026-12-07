# Simplifica Carta

O Simplifica Carta e um manual web informativo e interativo para apoiar servidores publicos no levantamento, organizacao e preparacao das informacoes necessarias para a Carta de Servicos.

O projeto nao substitui o Paraiba Digital e nao publica servicos automaticamente. Sua funcao no MVP e orientar, validar, organizar, pre-visualizar, exportar e facilitar a copia das informacoes que serao cadastradas manualmente na plataforma oficial.

## Estado do projeto

O frontend do MVP esta implementado em grande parte. Home, exploracao por
etapas, pagina educativa, diagnostico, organizacao, formulario v3, validacao de
linguagem simples, previa HTML, CSV, tutorial, copia de dados e FAQ ja possuem
codigo funcional. O atendimento agendado continua bloqueado por decisoes
institucionais e backend; o suporte por e-mail ainda precisa integrar o botao
de copia na interface.

O desenvolvimento continua guiado por documentacao, em uma metodologia
inspirada no GitHub Spec Kit, sem depender dos comandos oficiais. A fotografia
vigente esta em
[Estado de implementacao — 04/12/2026](docs/verificacoes/estado-implementacao-2026-12-04.md).

Fluxo de trabalho adotado:

1. Constitution
2. Spec
3. Plan
4. Tasks
5. Implementation Plan
6. Implementacao
7. Testes
8. Deploy

## Stack definida para o MVP

- Frontend: React, TypeScript e Vite.
- Estilizacao: CSS global/modular baseado nos tokens versionados no projeto;
  Tailwind nao e dependencia do MVP.
- Conteudo: arquivos versionados no projeto, em TypeScript, JSON, Markdown ou MDX.
- Validacao: executada no navegador.
- Previa HTML: gerada dinamicamente no frontend.
- Exportacao: CSV gerado localmente.
- Armazenamento dos dados da Carta: temporario durante a sessao.
- Backend: simples, apenas para atendimento agendado.
- Banco de dados: minimo, apenas para solicitacoes de atendimento.
- E-mail: SMTP ou provedor institucional para notificacoes de suporte/atendimento.

## Desenvolvimento local

Depois de instalar as dependencias:

```bash
npm install
npm run dev
npm run build
```

O app frontend fica em `src/` e a fundacao tecnica inicial ja contem rotas
funcionais, tokens CSS, conteudo versionado, modelo v3 da Carta, armazenamento
de sessao, validacao obrigatoria, revisao de linguagem simples, previa, CSV e
tutorial. A rota de atendimento agendado permanece placeholder.

## Documentacao principal

- [Visao do produto](docs/produto/visao-produto.md)
- [MVP](docs/produto/mvp.md)
- [Escopo](docs/produto/escopo.md)
- [Fluxos](docs/produto/fluxos.md)
- [Arquitetura do sistema](docs/arquitetura/arquitetura-sistema.md)
- [Decisoes tecnicas](docs/arquitetura/decisoes-tecnicas.md)
- [Referencia Figma do prototipo](docs/design-system/referencia-figma-prototipo.md)
- [Mapa Figma das telas](docs/design-system/mapa-figma-telas.md)
- [Referências visuais locais](docs/design-system/referencias-locais/README.md)
- [Referencia Figma Make](docs/design-system/referencia-figma-make.md)
- [Tokens e componentes](docs/design-system/tokens-e-componentes.md)
- [Implementation Plan](docs/implementation-plan.md)
- [Regras para IA](docs/ia/regras-para-ia.md)
- [Constitution manual](docs/processo/constitution.md)

## Specs

As funcionalidades serao organizadas em `specs/`, cada uma com:

- `spec.md`: problema, objetivo, requisitos e criterios de aceite.
- `plan.md`: abordagem tecnica.
- `tasks.md`: tarefas pequenas e implementaveis.
- `implementation-plan.md`: plano de implementacao com mapeamento visual, arquivos afetados e codigo base.
- `quickstart.md`: como verificar a funcionalidade.

A primeira especificacao do projeto esta em [specs/001-fundacao-do-projeto](specs/001-fundacao-do-projeto/spec.md).

## Mini comandos internos

Use estes comandos na conversa com o Codex:

- `/spec:criar`: cria ou revisa o `spec.md`.
- `/spec:planejar`: cria ou revisa o `plan.md`.
- `/spec:tarefas`: cria ou revisa o `tasks.md`.
- `/spec:plano-implementacao`: cria ou revisa o `implementation-plan.md` com codigo base e referencias visuais.
- `/spec:validar`: verifica consistencia entre documentação, ERS, referências
  visuais locais, implementation-plan e roadmap.
- `/spec:implementar`: implementa a funcionalidade no codigo.
- `/spec:revisar`: revisa requisitos, acessibilidade, responsividade e aderencia visual.

Codigo so deve ser implementado quando o comando `/spec:implementar` for usado. Quando existir `implementation-plan.md`, a implementacao deve segui-lo como base principal.
