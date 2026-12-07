# Verificação: Exportação CSV

> **Estado de código — 04/12/2026:** exportação integrada à prévia e testes
> automatizados implementados. Os resultados documentais abaixo permanecem
> válidos; homologação em planilhas reais continua pendente. Ver o
> [inventário vigente](../../docs/verificacoes/estado-implementacao-2026-12-04.md).

## Implementação de 24/11/2026

Implementados snapshot profundo por gesto, validação estrutural da 007, matriz
normativa de 22 dados, rótulos legíveis, condições K/S/ON/E, proteção candidata
de fórmulas, quoting integral, BOM único, Blob e download local com cleanup. A
ação foi integrada ao cabeçalho da prévia com trava, estados verdadeiros,
retry e links que abrem e focalizam a pendência válida no formulário.

Evidência automatizada: `node --test tests/*.test.mjs` aprovou 93/93 testes;
`npm run typecheck` e `git diff --check` foram aprovados. Os sete testes novos
usam parser CSV independente e cobrem EX01–EX14 no recorte automatizável.
`npm run build` concluiu o TypeScript, mas o Vite permaneceu em `transforming…`
por 60 s e foi interrompido; build permanece inconclusivo neste workspace.

F010-02 permanece parcial pela ausência do ERS e da aprovação institucional da
copy/política. F010-09–11 continuam pendentes: Excel/Calc reais,
browsers/tecnologias assistivas e medições de 1/2 MiB. Portanto, a política
contra fórmulas segue candidata e não homologada, e F010-12 não pode ser
encerrada integralmente.

## Registro de 19/10/2026 — T009 documental

Autor: Codex. Base: HEAD 7948d35 e alterações locais anteriores preservadas.
[Verificação histórica](historico/2026-10-19-pre-t009-verification.md) mantém
os testes do serializador executados em 05/10, sem atribuí-los a esta rodada.

Criado contrato-exportacao-v3.md; reconciliados os sete artefatos da 010,
referência da matriz 007 e docs/tasks.md. Originais preservados no histórico,
com ajuste dos links relativos. Nenhum código, teste ou arquivo CSV criado/alterado.

## Checks documentais

- Ordem/chaves da matriz conferidas com os 22 registros atuais de carta.csv.ts.
- Cobertura dos 25 paths centrais pelas 22 linhas, com prazo/etapas agregados.
- CA01–CA20 e EX01–EX17 presentes, tarefas e quickstart alinhados.
- 36 links locais válidos, ausência de seletores antigos ativos e git diff --check sem erros.
- Sete históricos comparados integralmente com os originais, ajustando somente links relativos.
- Nenhum diff em src/tests; não executados build/typecheck/testes nesta rodada.
- Consulta OWASP sobre limitações de fórmulas registrada no contrato, sem
  abrir planilha nem declarar segurança do candidato local.

## Estado real e pendências

Serializador genérico já possui quoting integral/CRLF; helper possui 22 dados,
mas ainda usa enums internos/formatadores diferentes. Não equivale a pipeline
com snapshot/validação/safety/BOM/download. Histórico de três testes do serializador
não prova matriz completa, proteção, navegador ou Excel/Calc.
Fixtures são expectativas futuras. F010-01–12, compatibilidade, performance,
copy/ERS e decisões estruturais pertinentes permanecem pendentes. O pacote
visual integrado à 009 foi concluído em 04/11/2026.
