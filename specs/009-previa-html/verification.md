# Verificação: Prévia HTML

> **Estado de código — 04/12/2026:** a página deixou de ser placeholder;
> projeção v3, componente de prévia, provider e ação CSV estão integrados. O
> corpo abaixo preserva a rodada anterior. Ver o
> [inventário vigente](../../docs/verificacoes/estado-implementacao-2026-12-04.md).

## Registro de 19/10/2026 — T008 documental

Autor: Codex. Base: HEAD 7948d35 + alterações documentais locais anteriores.
[Registro anterior](historico/2026-10-19-pre-t008-verification.md).
Implementação, build/typecheck, testes funcionais e aceite visual não executados.

## Alterações

Criado contrato-projecao-v3.md. Reconciliados spec, plan, tasks, implementation-plan,
validation e verification da 009. Seis versões anteriores preservadas no histórico,
com links relativos ajustados quando necessário. Referenciada projeção na matriz
da 007 e registrada tarefa global. Nenhum arquivo de src alterado.

## Conferências documentais

- Matriz de 25 definições de campos/paths alinhada à matriz central v3.
- Ordem de cinco partes, condições K/S/ON/E e rótulos de escolhas coerentes.
- PV01–PV18 e CA01–CA21 presentes, com rastreabilidade em F009-01–12.
- Documentos ativos sem seletores antigos, atributos removidos ou required da 008.
- Mesmo view model/componente para rota e formulário; fonte intacta/texto literal,
  foco, recuperação e ausência de bloqueio editorial explicitados.
- 35 links locais válidos; git diff --check sem erros; ausência de diff em src.
- Seis arquivos históricos comparados com as versões anteriores: conteúdo
  preservado, ajustados apenas os links relativos para a nova localização.

Esses checks verificaram a documentação daquela rodada, não execução dos
exemplos ou das fixtures. Em 04/12/2026, a página e a jornada integrada estão
implementadas; fidelidade visual e aceites manuais continuam pendentes.

## Próximos passos

T009 global trata exportação CSV; implementação 009 segue F009-01–12.
Pendências editoriais, implementação de MC-02–MC-08, provider/foco, 010, ERS,
deploy e ambientes assistivos continuam explícitas em validation e plano detalhado.
O pacote visual local foi extraído e validado estruturalmente em 04/11/2026.

## Execução funcional — 18/11/2026

Implementados o view model readonly, o conteúdo versionado, `CartaPreview`, a
rota `/previa` e a instância embutida no formulário. A referência visual local
foi aplicada com cabeçalho azul, rótulos, divisores, cartões de etapas e reflow;
o botão de download foi deliberadamente omitido até a feature 010.

Evidências executadas:

- `node --test tests/carta-preview.test.mjs`: 11/11 testes aprovados;
- `npm run typecheck`: aprovado;
- `npm run build`: aprovado;
- `node --test tests/*.test.mjs`: 74/74 testes aprovados;
- consulta via Computer Use: indisponível por ausência de navegador no ambiente.

Permanecem abertos ERS/copy institucional, provider global e retorno com foco,
integração CSV 010, PV15–PV18 e matriz manual de navegadores/leitores/zoom.
