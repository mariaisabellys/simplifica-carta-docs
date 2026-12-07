# Verificacao: Formulario da Carta de Servicos

> **Estado de código — 04/12/2026:** provider, sessão, formulário v3 em cinco
> partes, validação, coleções, prévia e integração editorial estão
> implementados. O corpo abaixo preserva uma verificação anterior. Permanecem
> aceites manuais completos. Ver o
> [inventário vigente](../../docs/verificacoes/estado-implementacao-2026-12-04.md).

> **Baseline de 16 de outubro de 2026:** modelo e conteúdo foram consolidados
> na versão 3; interface, provider e aceite integrado continuam pendentes.

## Status e escopo

Rodada de `/spec:implementar 007-formulario-carta-servico` em 2026-10-05.
**Preparacao documental realizada; implementacao do formulario nao iniciada.**
O comando autoriza implementacao, mas as fontes e decisoes exigidas pelo plano
continuam pendentes. Nenhum criterio recebeu aceite funcional e nenhuma tarefa
foi marcada concluida.

## Preparacao realizada

Conferidos SPEC, PLAN, TASK, IMPLEMENTATION-PLAN e validation.md, modelo/factory,
página placeholder na linha de base, inventário src, package.json e regras locais de implementação.
Conferido o alinhamento documental da navegacao 002/003/006 realizado na rodada
anterior; componentes compartilhados ainda nao foram entregues.

| Referencia da validacao | Resultado nesta rodada |
| --- | --- |
| V007-01 | Matrizes PLAN/IMPLEMENTATION-PLAN completadas com CA19–CA24: sem agendamento, fluxo nativo, externo dentro/fora, troca e obrigatoriedade condicional. Plano detalhado vincula T018/T019/T022–T025. |
| V007-02 | Removida quebra entre CA18 e CA19 na tabela SPEC, preservando IDs e textos. |
| V007-03 | Resumo do consumidor 010 atualizado com tipos/sistema/link/exibicao, orientacao opcional e exclusao de campos externos inativos. |
| P007-02 | Contrato documental consolidado em `docs/arquitetura/contrato-navegacao.md`; entrega e testes do provider, localização, links, histórico e foco permanecem pendentes. |
| P007-03 | Algoritmo separa listas de objetos de tiposAgendamento, lista de enums; preserva modalidades seguras, distingue ausencia esperada em v2 anterior de dado invalido e exige recuperacao parcial sem sobrescrita inicial. T009/T023 incluem esses casos. |
| P007-07 | SPEC esclarece jornada diagnostico > organizacao > formulario, mantendo acesso independente sem gate. Ambientes continuam pendentes. |

validation.md permanece evidencia historica. As correcoes documentais acima
nao aprovam fontes, compilacao, migracao ou preservacao real de dados.

## Dependencias ainda abertas

### Atualizacao Figma — 2026-10-08

- Paginas/partes registradas: `653:1540`, `2024:269`, `641:58`, `647:650` e
  `660:2533`; a rota usa `653:1540` como node principal.
- Form-Card possui variantes sem/com orientacao em `811:306` e `811:382`.
- A previa embutida reutiliza `821:308` e o contrato da feature 009.
- O layout se adapta ao conteudo versionado; orientacoes vem da feature 006.
- A imagem de formulario em `2024:269` e referencia visual e deve virar
  formulario real, sem imagem interativa ou controles falsos.

Esta atualizacao e documental. Nao comprova consulta MCP detalhada,
implementacao, correspondencia pixel a pixel ou testes funcionais.

- Os cinco frames da página e os componentes `811:306`/`811:382`/`821:308`/
  `651:317` estão versionados no pacote visual local da 007; o Make é apenas
  proveniência histórica.
- Disposição simultânea/por partes, estados, tokens e assets devem seguir o
  pacote local e os contratos, sem inferir layout de snippets remotos.
- ERS PDF nao inspecionado e redacao institucional nao homologada. Nao
  substituir evidencia por existencia de manual textual ou plano.
- Limites candidatos de recuperacao (8 MiB/1000 itens) continuam sujeitos
  a confirmacao/medicao; nao transformar em maxLength de produto.
- Protocolos permitidos de URL externa precisam de decisao compartilhada
  com 008; nao inferir politica HTTPS exclusiva. A 007 apenas registra
  configuracao, sem iframe, redirecionamento ou agendamento executado.
- Retorno/foco e alvos condicionais precisam de consolidacao com 008/016;
  consumidores 009–012 e provider/navegacao reais precisam de testes integrados.

## Verificacoes e arquivos alterados

Busca confirmou CA19–CA24 nas matrizes e ausencia de mudancas em src via
git status. node_modules esta ausente e package.json nao possui suite.
Nao foram instaladas dependencias ou executados build/typecheck, testes de
browser/storage, migrations ou alteracoes em banco. Nenhum codigo foi escrito.

Alterados somente spec.md, plan.md, tasks.md e implementation-plan.md da 007;
criado este registro. Outras alteracoes existentes no workspace foram preservadas.

Retomar a implementacao com referencias e decisoes pertinentes resolvidas,
entregar modelo/reducer/decoder/storage/provider com testes de recuperacao,
depois formulario/estados/navegacao e checks reais. Registrar por criterio os
resultados e as dependencias que ainda impedirem aceite integral.

## Execução funcional — 19/11/2026

Implementados provider único acima das rotas, storage discriminado, decoder
defensivo, revisão por snapshot/revisão, cinco partes editáveis, orientações,
operações por ID e foco, reordenação de etapas, resumo navegável e integração da
mesma Carta com prévia e tutorial. Registros inválidos ou de outra versão não são
sobrescritos até confirmação explícita.

Correções de domínio incluídas: descrição com contagem significativa; zero
documentos válido; ao menos uma etapa completa; prazo inteiro positivo; sistema
de agendamento exigido apenas quando há modalidade on-line; link/exibição apenas
para sistema externo; valores condicionais inativos preservados e omitidos.

Evidências executadas:

- `node --test tests/carta-form.test.mjs`: 12/12 testes aprovados;
- `node --test tests/*.test.mjs`: 86/86 testes aprovados;
- `tsc -p tsconfig.app.json`: aprovado;
- `git diff --check`: aprovado;
- `npm run build`: typecheck aprovado; empacotamento Vite interrompido após 90 s
  sem erro por bloqueio de I/O na pasta sincronizada pelo OneDrive.

Permanecem abertos F007-19–F007-22: jornada real em navegador, integração CSV
010, matriz manual de teclado/leitor/zoom e aceite visual. Essas verificações não
invalidam o núcleo implementado, mas impedem declarar homologação integral.
