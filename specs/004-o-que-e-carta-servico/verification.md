# Verificação: O que é uma Carta de Serviço

> **Atualização — 04/12/2026:** a página deixou de ser placeholder após esta
> verificação. O corpo abaixo preserva o resultado histórico da rodada. Ver o
> [estado vigente](../../docs/verificacoes/estado-implementacao-2026-12-04.md).

## Registro T017 — 22/10/2026

Escopo documental. Foram conferidos os sete artefatos, o conteúdo versionado,
a presença da rota e o estado placeholder da página.

| Check | Resultado observado |
| --- | --- |
| Artefatos esperados | Sete presentes após T017 |
| Conteúdo | fonte TypeScript existe e documentos apontam para ela |
| Página atual | implementada posteriormente; aceite visual/manual ainda pendente |
| Visual/jurídico | evidências atuais pendentes |

Não houve consulta externa, Figma, servidor, build ou teste funcional.

## Registro legal — 27/10/2026

| Check | Resultado observado |
| --- | --- |
| Fonte | Decreto nº 9.756/2019 aberto no domínio oficial do Planalto |
| Número e data | Decreto nº 9.756, de 11 de abril de 2019 |
| Ementa | Portal único `gov.br` e regras de unificação dos canais digitais do Governo federal |
| Conteúdo versionado | Resumo atualizado em `src/content/pages/o-que-e-carta.ts` |
| Documentos ativos | Plano, plano detalhado, tarefas, quickstart e validação alinhados |
| Limite | Sem execução de página, browser, link externo, build ou teste funcional |

Resultado: bloqueio V004-04 encerrado documentalmente. Os testes do link e a
verificação visual permanecem nas tarefas T035–T037.

## Registro visual local — 27/10/2026

O node `365:265` foi inspecionado e exportado. Captura, especificação e
manifesto estão em
`docs/design-system/referencias-locais/004-o-que-e-carta-servico/`; os SVGs
estão em `src/assets/o-que-e-carta-servico/`. A fonte visual deixou de ser
pendência. Permanecem a implementação, a comparação no browser, a
responsividade e os testes funcionais T035–T037.
