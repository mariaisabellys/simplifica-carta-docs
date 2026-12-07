# Verificação: Cópia de dados no tutorial

> **Estado de código — 04/12/2026:** projeção, componentes, paginação e
> clipboard estão integrados à etapa 4 e possuem testes automatizados. TRs
> manuais em browser/clipboard/tecnologia assistiva continuam pendentes. Ver o
> [inventário vigente](../../docs/verificacoes/estado-implementacao-2026-12-04.md).

## Registro de 20/10/2026 — conclusão da T010 documental iniciada em 19/10

Autor: Codex. Base: HEAD 7948d35 e alterações locais anteriores.
[Histórico](historico/2026-10-19-pre-t010-verification.md) preserva testes isolados
executados em 05/10 e decisão de quebras de 07/10, sem atribuí-los a esta rodada.

Criado contrato-transferencia-v3.md; reconciliados sete artefatos da 012,
referência na matriz 007 e docs/tasks.md. Originais preservados com links
relativos ajustados. Não alterados src/tests/content ou documentos da 011.

## Checks documentais

- 25 paths conferidos com matriz central e decisão docs/spec.
- 13 definições abertas e 12 escolhas; documentos/etapas por propriedade/ID.
- CA01–CA20, TR01–TR17, rastreabilidade e pendências T011 explícitas.
- 36 links locais válidos, busca sem seletores antigos ativos e git diff --check sem erros.
- Nenhum diff em src/tests; não executados testes, build ou clipboard real.

Utilitário existente não entrega UI/coordenador; decisões de trava, manual e
retorno tardio precisam de testes previstos. ERS/copy e ambientes funcionais/
assistivos não foram executados. A extração visual foi concluída em 04/11/2026.

## Atualização de dependência — 27/10/2026

A sincronização de conteúdo T011 foi concluída e verificada por typecheck/build:
cinco grupos, 25 definições, 13 textos copiáveis e 12 escolhas informativas,
sem lista fixa, `copyLabel` ou valores ilustrativos. Em 04/12/2026, seletor,
componentes, clipboard integrado e paginação também existem; permanecem os
cenários manuais de TR01–TR17 que exigem browser e tecnologias assistivas.
