# Validação atual: Explorar por etapas

> **Estado de código — 04/12/2026:** rota e página estão implementadas com os
> quatro destinos e CTA do fluxo completo. Permanecem aceites visuais,
> responsivos e assistivos. Ver o
> [inventário vigente](../../docs/verificacoes/estado-implementacao-2026-12-04.md).

## Parecer

Validação documental de 22/10/2026. Spec, plan, tasks, implementation-plan,
quickstart e conteúdo tipado foram comparados com os contratos T015/T016.

Resultado: **documentação pronta com lacuna funcional explícita**. Os quatro
cards e o CTA final possuem destinos definidos, mas página e rota ainda não
existem no registro do aplicativo.

## Achados

| ID | Estado | Evidência/encaminhamento |
| --- | --- | --- |
| V003-01 | resolvido documentalmente | Identificador/pasta normalizados e conteúdo final versionado. |
| V003-02 | resolvido documentalmente | Breadcrumb/links usam AppLink e contrato de URL completa, sem handler local. |
| V003-03 | aberto para implementação | Registrar `/explorar-por-etapas`, página e metadata; hoje são 12 paths planejados e 11 registrados. |
| V003-04 | dependência de destinos | 005/006/007/011 podem estar parciais; card não deve fingir maturidade do destino. |
| V003-05 | fonte local resolvida; aceite pendente | Node `575:483` inspecionado e exportado em 27/10/2026. Captura, spec, manifesto e SVGs estão locais; falta comparação no browser e responsividade. |

Nenhum teste, build, browser ou Figma foi executado nesta validação.

## Revalidação T019 — 22/10/2026

Parecer de 04/12/2026: **documentação/conteúdo coerentes; rota e página
implementadas; aceites visual, responsivo e assistivo pendentes**.
`explorar-por-etapas.ts` permanece fonte editorial, enquanto as tarefas
T011–T032 cobrem assets, rota, composição e testes. O node `575:483` existe e
respondeu por metadados; isso não valida layout. Ver a
[matriz T019](../../docs/verificacoes/t019-validacoes-features.md).

## Lote visual local — 27/10/2026

A lacuna de fonte da T016/T019 foi encerrada para a 003. O pacote em
`docs/design-system/referencias-locais/003-explorar-por-etapas/` registra o
frame desktop, adaptações e limites; os seis SVGs necessários estão em
`src/assets/explorar-por-etapas/`. A rota/página e o aceite visual continuam
pendentes.
