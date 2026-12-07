# Estado de implementação — 04/12/2026

Este documento é a fotografia vigente do código no commit `6f17624`. Ele
substitui, para consulta do estado atual, inventários de implementação datados
de outubro e novembro de 2026. Esses registros continuam válidos como evidência
histórica das rodadas em que foram produzidos.

## Escopo da conferência

Foram confrontados `src/`, `tests/`, registro de rotas, conteúdo versionado,
contratos das features 001–017, referências visuais locais, manifests, Git e
configuração de build/deploy. Esta conferência não representa homologação
institucional, aceite visual em navegador, auditoria WCAG completa nem operação
da agenda.

## Estado por feature

| Feature | Estado observado no código | Pendência principal |
| --- | --- | --- |
| 001 — Fundação | Implementada: React, TypeScript, Vite, CSS, conteúdo, sessão e utilitários. | Instalar dependências para repetir build/typecheck no ambiente atual. |
| 002 — Home e navegação | Home, shell, navbar, footer e navegação por History API implementados. | Centralização completa prevista no contrato, foco/título/skip link e 404 interna. |
| 003 — Explorar por etapas | Rota, página, quatro entradas e CTA do guia implementados. | Aceite visual, responsivo e assistivo real. |
| 004 — O que é a Carta | Página educativa, cards, legislação e assets implementados. | Revisão editorial/legal e aceite visual. |
| 005 — Diagnóstico | Oito perguntas, sessão, motor determinístico, resultado e navegação implementados. | Enumeração exaustiva `3^8` e aceite em navegador/tecnologia assistiva. |
| 006 — Organizar informações | Três tópicos, 13 informações, expansão, marcações e progresso implementados. | Aceite editorial, visual e assistivo. |
| 007 — Formulário | Modelo v3, provider, cinco partes, coleções, validação e sessão implementados. | Aceite funcional/visual completo e cenários de recuperação em navegador. |
| 008 — Linguagem simples | Motor, catálogo, geometria, revisão, checklist e integração com o formulário implementados. | Homologação editorial e testes assistivos/visuais. |
| 009 — Prévia HTML | Projeção v3, componente de prévia, estados vazios/parciais e rota implementados. | Aceite visual e de foco/retorno. |
| 010 — Exportação CSV | Matriz de 22 dados, proteção de fórmulas, snapshot, Blob e download implementados. | Homologação em Excel/Calc reais. |
| 011 — Tutorial | Uma rota com seis etapas, query string, progresso, retornos e assets implementados. | Validar o fluxo administrativo real e substituir previews provisórios autorizadamente. |
| 012 — Cópia no tutorial | Projeção 25/13/12, paginação interna e cópia por campo integradas à etapa 4. | Aceite com clipboard real e tecnologia assistiva. |
| 013 — Ajuda | FAQ com quatro itens, CTA e apresentação compartilhada de canais implementados. | Aceite visual/assistivo e integração final dos canais. |
| 014 — Atendimento agendado | Tipos e chave de tentativa existem; rota permanece placeholder. | IN01–IN08, ADR-004, API, banco, worker, SMTP e homologação operacional. |
| 015 — Suporte por e-mail | Fontes de contato/estado e utilitário de clipboard existem. | A página ainda não renderiza `copyAction` nem feedback de cópia. |
| 016 — Responsividade e acessibilidade | CSS responsivo e vários contratos de foco/semântica foram incorporados. | Executar a matriz completa em browser, teclado, zoom, reflow e leitores de tela. |
| 017 — Deploy | `vercel.json` configura fallback SPA e o repositório foi vinculado à Vercel no histórico Git. | Não há evidência versionada de pipeline, URL homologada, smoke tests publicados ou produção aprovada. |

## Rotas

O registro atual contém 13 rotas:

- 12 rotas oficiais do MVP, conforme o contrato de navegação;
- `/linguagem-simples`, mantida por decisão de produto como rota auxiliar de
  apoio editorial, sem criar nova etapa do fluxo principal.

Rota desconhecida ainda cai silenciosamente na home por `findRoute`; a 404
interna prevista no contrato continua pendente.

## Verificações desta fotografia

- Git limpo na branch `main`; `git fsck --full` e `git diff --check` aprovados.
- 21 JSONs válidos, 51 SVGs válidos e 32 PNGs legíveis.
- Nenhum import relativo quebrado em `src` ou `tests`.
- `package.json` e `package-lock.json` coerentes.
- 110 de 111 testes executáveis sem `node_modules` passaram. O teste restante
  requer o pacote `typescript`, ausente no ambiente local.
- Build e typecheck não foram repetidos nesta fotografia porque as dependências
  não estão instaladas (`tsc` indisponível).

## Pendências documentais corrigidas nesta rodada

- links que apontavam para o inventário inexistente de 18/11 foram redirecionados
  para este registro;
- o asset inexistente `src/assets/tutorial/lightbulb.svg` foi removido do
  manifesto da feature 011;
- relatórios T019/T020 e artefatos anteriores receberam indicação de que sua
  descrição de implementação é histórica;
- README, roteiro, navegação e deploy foram reconciliados com o código atual.
