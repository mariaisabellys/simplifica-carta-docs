# Validação documental: Atendimento agendado

> **Implementação frontend — 09/12/2026:** a jornada interativa foi codificada
> contra `contrato-agenda.md`; endpoints, persistência e notificações seguem
> ausentes. O canal editorial permanece pendente. Esta entrega não fecha
> IN01–IN08/ADR-004 nem comprova integração ou aceite funcional. Ver
> [verificação atual](verification.md).

> **Estado confirmado — 04/12/2026:** a rota continua placeholder; não existem
> API, banco, worker ou SMTP. Tipos e criação de chave de tentativa estão
> implementados isoladamente. IN01–IN08 e ADR-004 continuam bloqueando a
> operação. Ver o [inventário vigente](../../docs/verificacoes/estado-implementacao-2026-12-04.md).

> **Revalidação vigente — 27/10/2026:** `/spec:validar` reexecutado após a
> abertura de IN01–IN08. O contrato técnico permanece coerente, mas operação e
> implementação dependente seguem bloqueadas até respostas e ADR-004 final.
> Evidência no [registro seletivo](../../docs/verificacoes/revalidacao-contratos-2026-10-27.md).

21/10/2026 — T014. **Contrato técnico reconciliado; produção/aceite funcional
bloqueados por IN01–IN08 e implementação ausente.**
[Validação anterior](historico/2026-10-21-pre-t014-validation.md) preservada.

## Resultado

- [Contrato único](contrato-agenda.md) substitui tabelas e snippets divergentes:
  quatro endpoints, payload/códigos, contexto/CSRF, recuperação e 410.
- Pausa editorial separada do gate de servidor; replay/lookup de registro
  válido preservados; criação nova serializada contra mudança do gate.
- Intervalo/fuso imutáveis por ID, snapshot no registro e Receipt do snapshot;
  oferta mudada não altera replay. R1–R6 conferido conceitualmente.
- Descrição opcional existente no conteúdo representada no contrato; tipos
  e helper antigos ainda precisam de migração, sem alteração nesta rodada.
- IN01–IN08 indicam evidência necessária, papéis responsáveis e impacto. As
  consultas foram abertas documentalmente em 27/10/2026 no
  [registro G6/G7](../../docs/decisoes/registro-g6-g7-agenda-deploy.md), sem
  encaminhamento, resposta ou aprovação inferidos.
- ADR-003 aceita não alterada; ADR-004 criada como proposta não aprovada.
  Versões/lock/worker/infra/testes reais continuam pendentes.
- CA01–CA20 preservados e CA21–CA22 acrescentados; AG01–AG13 cobrem critérios.
  Nenhuma aprovação funcional inferida de documentação ou helper isolado.

## Limites e próximos passos

T013 permanece parcial por migração de conteúdo; decisões documentais servem
de base, não prova de entrada implementada.
Dependências institucionais bloqueiam schema final/dados reais, agenda,
ativação, envio e deploy. Trabalho documental e fixtures sintéticas não
autoriza implementação neste comando.
Sem consulta Figma/ERS, browser, banco, API, CSRF ou SMTP nesta revisão.
Ver [verification](verification.md) para checks efetivamente executados.

### Encerramento T013 — 21/10/2026

A migração de conteúdo antes pendente foi aplicada e testada: fontes únicas,
CTA da FAQ, estados e ações por contexto. Ver [registro atualizado](../../docs/verificacoes/t013-canais-ajuda.md).
Onze testes novos, suíte 36/36, typecheck e build passaram. Não equivalem à
implementação/validação visual ou operacional desta feature; preservar suas pendências.

## Revalidação T019 — 22/10/2026

Parecer atual: **contrato técnico coerente; operação bloqueada**. A frase antiga
“T013 permanece parcial” está superada pela migração de conteúdo registrada no
encerramento acima; não altera IN01–IN08. RF01–RF09/CA01–CA22 seguem para
T001–T024 e AG01–AG13/R1–R6. Página, API, banco, worker e SMTP não existem. Os
quatro nodes responderam por metadados, sem validar a jornada. Ver a
[matriz T019](../../docs/verificacoes/t019-validacoes-features.md).
# Atualização visual — 04/11/2026

Os quatro estados da jornada foram extraídos e versionados no pacote local da
014. Agenda, ERS, implementação e testes de navegador/assistivos continuam
pendentes.
