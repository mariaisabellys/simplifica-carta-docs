# Validacao: Fluxo de ajuda

> **Revisão de implementação — 09/12/2026:** os contratos locais autorizam a
> composição de FAQ/apoio já versionada, o retorno explícito e a navegação SPA
> sem depender de operação 014/015. T007–T011 foram implementadas; esta revisão
> não valida o ERS PDF, a copy com a equipe, os canais reais ou o aceite em
> navegadores/tecnologias assistivas. T006 permanece aberta para esses itens.

> **Estado de código — 04/12/2026:** FAQ com quatro itens, CTA e apresentação
> compartilhada de canais estão implementados. Atendimento segue pendente e a
> cópia de e-mail ainda não foi integrada à página 015. Ver o
> [inventário vigente](../../docs/verificacoes/estado-implementacao-2026-12-04.md).

Fontes consultadas nesta revisão: spec/plan/tasks/implementation-plan 013,
constituição, pacote visual local (`visual-spec.md`, manifesto e captura),
`src/content/pages/ajuda.ts`, resolvedor/contrato de canais, rotas, App,
AppShell, Breadcrumb, estilos e provider Carta no entrypoint. A referência
local define FAQ/CTA, enquanto estados e links de apoio vêm do conteúdo
compartilhado. O código mantém atendimento pendente e e-mail editorialmente
ativo; isso não comprova operação.

Pendências que continuam abertas: extrair/conferir o PDF do ERS, validar a
redação com a equipe responsável, testar entrada direta/hash/histórico e
preservação da Carta em navegador, avaliar leitores de tela/reflow e verificar
os fluxos operacionais 014/015 quando entregues. A implementação atual não
coleta dados nem altera API, estado de canal ou payload da Carta.

> **Atualização visual — 04/11/2026:** `169:495` foi extraído, conferido e
> versionado no pacote local da 013. ERS, operação, implementação e testes
> de navegador/assistivos ainda não foram executados.

Revisão atual: [verificação T013](../../docs/verificacoes/t013-canais-ajuda.md).
A seção “Integração compartilhada — T013” ao final registra o contrato vigente.

## Registro anterior — evidência histórica, não estado atual dos canais

## Resultado e escopo

Executado `/spec:validar 013-fluxo-de-ajuda` em 2026-10-05.
**Resultado: requer consolidacao documental dos estados compartilhados;
ERS, copy e aceite dos canais reais permanecem pendentes. A referência visual
local foi concluída no lote 013–015.**

Foram avaliados SPEC, PLAN, TASK e IMPLEMENTATION-PLAN. Somente este relatorio
foi criado; os quatro artefatos e codigo-fonte nao foram alterados. Nenhuma
tarefa foi marcada como concluida. T006 registra validacao com pendencias,
sem aprovar canais operacionais ou implementacao visual.

## Fontes analisadas e limites

- [spec.md](spec.md), [plan.md](plan.md), [tasks.md](tasks.md) e
  [implementation-plan.md](implementation-plan.md): FAQ, destinos, estados,
  navegacao, exemplos tecnicos e cobertura RF01–RF05/CA01–CA14.
- 014: frontend, disponibilidade e alternativa por e-mail; 015: fonte unica
  contatos/canais e comportamento ativo/pendente/pausado, especialmente seus
  planos detalhados. Busca nos artefatos da 014 por estados editoriais.
- Contratos e validacoes anteriores de 002/003/007–012: navegacao compartilhada,
  provider acima das rotas, sessao e limites de validacao/transferencia.
- `src/pages/AjudaPage.tsx` e ADR-003; contexto local de constitution,
  produto/roadmap/design inspecionado nas rodadas anteriores.

O ERS PDF nao foi extraido/inspecionado. A verificacao de ferramentas registrada
na 006 nao encontrou Python/py/Poppler; nao houve instalacao nesta rodada.
Manual textual nao substitui PDF. Nao ha ferramenta Figma utilizavel exposta;
node 169:495 e referencia local de FAQ, sem confirmacao da composicao completa.
Nao houve validacao editorial pela equipe, verificacao operacional de canais,
envio de mensagem, criacao de solicitacao ou teste de interface.

## Lacunas documentais e consolidacao

| ID | Gravidade | Evidencia | Impacto e correcao indicada |
| --- | --- | --- | --- |
| V013-01 | Media, dependencia compartilhada | IMPLEMENTATION-PLAN Estados editoriais exige configuracao unica consumida por 013/014/015, incluindo acesso ao destino pausado com explicacao. A 015 detalha canais.ts e os tres estados. A 014 referencia estado editorial apenas para alternativa por e-mail; nao detalha estado do proprio canal nem sua pagina em pendente/pausado. | Consolidar o contrato no dono 014 com 013/015: aviso, acesso direto ao destino e comportamento da consulta/solicitacao quando canal esta pendente ou pausado. Nao supor que aviso no card desativa API, cancela solicitacao ou substitui estados de agenda. Decidir impacto sobre tentativa em andamento antes de implementar gate. |
| V013-02 | Baixa | TASK T003 e PLAN usam publicado/pausado; IMPLEMENTATION-PLAN escolhe pendente/ativo/pausado e declara ativo equivalente a publicado. T009/T012 detalham pausa, mas nao os casos pendente ou ambos sem alternativa. | Sincronizar vocabulario do contrato e listar casos de pendente, ambos pendentes/pausados e alternativa somente confirmada. Nao ha conflito semantico provado entre ativo/publicado, pois equivalencia esta explicita; a lacuna e de consistencia operacional e cobertura das tarefas. |

O codigo-base da 013 propoe apenas links de orientacao, inclusive para estado
nao ativo, sem executar fluxo de atendimento. V013-01 nao autoriza inserir
consulta de agenda, backend, mailto ou monitoramento na entrada de ajuda.

## Requisitos e contratos consistentes

- RF01–RF05 e todos os 14 criterios constam nas matrizes de PLAN, TASK e
  IMPLEMENTATION-PLAN; nao ha criterio novo de agendamento da Carta a inserir
  artificialmente numa pagina que nao configura ou transfere esses dados.
- Ajuda acessivel sem Carta, diagnostico, CSV ou login, por URL/recarga e
  navegacao compartilhada. FAQ nao e requisito para escolher canal.
- Sete assuntos editoriais cobrem preparacao, etapas, sessao, validacao,
  previa/CSV/copia e orientacao, sem aprovacao ou importacao externa prometidas.
- details/summary nativos sao estrategia proposta unica, multiplas respostas
  abertas, sem estado persistido; referencia visual ainda precisa confirmar
  apresentacao. Expandir nao cria solicitacao ou coleta informacoes.
- Destinos fechados por ID: atendimento-agendado e suporte-email. Selecionar
  apenas navega; nao reserva, envia, notifica ou confirma recebimento.
- Ativo indica fluxo validado/publicado, nao vagas ou resposta imediata;
  pendente nao comprova falha, pausado exige confirmacao e aviso verdadeiro.
  Agenda vazia/erro de API pertence a 014 e nao muda automaticamente estado
  editorial. Ambos inativos nao autorizam alternativa ficticia.
- Fonte unica de estados proposta; contato pertence a 015 e nao e duplicado
  na entrada. Endereco placeholder nao e canal confirmado.
- Carta/diagnostico preservados pelo provider e navegacao acima das rotas,
  sem leitura, props de dominio, storage, dados em URLs ou mensagens da ajuda.
- Retorno fixo ao formulario funciona sem historico anterior ou consulta da
  Carta para escolher label. Nenhum provider substituto ou segunda Carta.
- Ancora exata /ajuda#duvidas-frequentes, foco seguro, historico/hash e offset
  sticky compartilhados; sem handler global concorrente ou foco repetido.
- FAQ/cards locais nao dependem de backend, SMTP ou agenda. Indisponibilidade
  de canal nao remove respostas. Criterio integrado CA13 depende dos destinos
  reais, distinto de verificar href para placeholders.

Nao foi encontrada referencia que transforme agendamento da Carta em pedido
de atendimento GESED, nem envio automatico de Carta/diagnostico aos canais.
As notas de ausencia de specs na criacao estao identificadas como historicas;
PLAN/TASK/plano detalhado reconhecem documentos atuais e codigo pendente.

## Pendencias e impactos para implementacao futura

| Ponto | Acao necessaria |
| --- | --- |
| ERS/copy | Confrontar PDF e validar FAQ, descricoes e avisos com equipe, registrando fonte/responsavel/data; criacao do plano nao e homologacao. |
| Figma | Consultar Design/Make, confirmar FAQ, dois canais e retorno ou frames adicionais; node FAQ nao comprova formularios 014/015. |
| Estados compartilhados | Fechar V013-01/V013-02 e dono da configuracao neutra canais.ts. Nao usar ativo por default ou pausa baseada em falha isolada de agenda. |
| Canais operacionais | Confirmar contato da 015 e entrega real da 014 antes de alternativa operacional/CA13. Nao enviar e-mail nem submeter atendimento real para testar encaminhamento. |
| Navegacao | Conciliar useAppNavigate/useNavigation de 002/003, conforme validacoes anteriores; entregar AppLink/Breadcrumb e tratamento de pathname/hash/popstate antes de usar exemplos. |
| Providers | Carta e diagnostico acima das rotas sem key por pathname; testar memoria com storage indisponivel. Preservar estado nao exige que AjudaPage importe hooks de dominio. |
| Ambientes | Registrar browsers/leitores/dispositivos, foco/expansao, respostas longas, zoom/reflow e recarga SPA. Ambiente nao executado permanece pendente. |

Nenhum novo contato, prazo, horario, mecanismo de pausa ou regra de backend
foi inventado. A decisao sobre comportamento do destino 014 pausado permanece
explicita para fechamento conjunto, sem expandir escopo da 013.

## Verificacoes e arquivos alterados

Na rodada original, AjudaPage ainda usava placeholders. Em 04/12/2026, a FAQ,
âncoras, CTA e apresentação compartilhada estão implementados. Isso ainda não
comprova acessibilidade completa nem operação dos canais 014/015.

Nao foram instaladas dependencias nem executados build/typecheck ou testes
como evidencia de comportamento ainda planejado. Verificacoes futuras devem
cobrir FAQ/teclado, hash/historico, estados/alternativas, memoria preservada,
ausencia de leitura/envio e destinos reais, com evidencias em verification.md.

Somente `specs/013-fluxo-de-ajuda/validation.md` foi criado.
Os quatro artefatos e src permaneceram intocados, sem tarefas concluidas
automaticamente. Consolidar V013-01/V013-02 e dependencias aplicaveis antes
de repetir a validacao e implementar trabalho dependente. Este relatorio
nao aprova canais, copy ou implementacao visual/funcional.

## Integração compartilhada — T013, 20/10/2026

Aplicar o [contrato de canais](../../docs/arquitetura/contrato-canais-ajuda.md)
como definição única de estado/endereço/destino, apresentação, transições e
migração editorial. FAQ sem cards adicionais, CTA de apoio por estado, destino canônico da 014.
Na entrada compartilhada, atendimento ativo abre calendário interno na própria
014, e-mail ativo copia; a FAQ apenas navega.

Estado atual inspecionado: atendimento pendente, e-mail ativo editorialmente.
Ativo não prova vagas, recebimento ou implementação. Agenda vazia/erro de rede
e falha de clipboard são estados operacionais distintos, não mudam supportChannels.
As decisões de apresentação antes abertas em V013-01/V015-02 estão definidas
no contrato; efeitos de pausa na API/recuperação seguem contrato-agenda.md da 014;
as decisões institucionais IN01–IN08 permanecem pendentes.
Migração de conteúdo concluída em 21/10/2026; resolvedor compartilhado e
consumidores conferidos em tests/support.presentation.test.mjs. Isso não entrega
calendário/API/clipboard ou composição visual completa. Não há aceite
funcional nesta revisão; testar CJ01–CJ12 e critérios locais após implementar.

### Encerramento T013 — 21/10/2026

A migração de conteúdo antes pendente foi aplicada e testada: fontes únicas,
CTA da FAQ, estados e ações por contexto. Ver [registro atualizado](../../docs/verificacoes/t013-canais-ajuda.md).
Onze testes novos, suíte 36/36, typecheck e build passaram. Não equivalem à
implementação/validação visual ou operacional desta feature; preservar suas pendências.

## Revalidação T019 — 22/10/2026

Parecer atual: **documentação e conteúdo compartilhado coerentes; interface
completa pendente**. V013-01/V013-02 continuam encerrados pelo contrato de
canais e pelo resolvedor; RF01–RF05/CA01–CA14 seguem para T001–T015 e CJ01–CJ12.
AjudaPage já renderiza FAQ e CTA, mas isso não comprova jornada integral dos
canais. O node `169:495` respondeu por metadados, sem aceite visual. Ver a
[matriz T019](../../docs/verificacoes/t019-validacoes-features.md).
