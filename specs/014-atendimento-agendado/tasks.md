# Tasks: Atendimento agendado

> **Estado em 09/12/2026:** entregues apenas as partes frontend da jornada,
> cliente HTTP, estado de tentativa sem PII e estilos. As tarefas que envolvem
> backend, integração real, aceite, segurança operacional e produção permanecem
> abertas. Consulte [verification](verification.md).

> **Referencia atualizada em 16 de outubro de 2026:** ao consultar `425:201`,
> validar os dois cards e delegar o card de e-mail ao contrato da 015.

## Convencoes e status

- Base: spec.md e plan.md da 014, ADR-003 e contratos de 002/007/013/015/016.
- As tarefas de implementação estão pendentes. A abertura documental das
  decisões IN01–IN08 foi registrada em 27/10/2026; ela não comprova agenda, backend,
  notificacao, politica de dados validada, consulta Figma ou prontidao operacional.
- Codigo somente em `/spec:implementar`, depois de implementation-plan e
  `/spec:validar` sem bloqueios relevantes.
- Selecionar horario/revisar nao registra. Somente confirmacao explicita envia
  os dados minimos de atendimento; Carta e diagnostico ficam no navegador.
- Stack, agenda, fuso, limites, confirmacao e politica de dados do plan sao
  propostas a consolidar, sem assumir aprovacao institucional.
- Concorrencia exige PostgreSQL e conexoes reais; SQLite/mocks nao comprovam locks.
- Testes usam dados sinteticos e SMTP de teste, sem solicitacoes institucionais
  ou mensagens reais. Deploy pertence ao contrato já detalhado na feature 017.

## Fase 1 — Decisoes e contratos

- [x] **Abertura documental — IN01–IN08**
  - Oito consultas abertas em paralelo em 27/10/2026 no
    [registro G6/G7](../../docs/decisoes/registro-g6-g7-agenda-deploy.md).
  - Não houve encaminhamento comprovado, resposta ou aprovação; T002–T005 e
    os gates de implementação continuam pendentes.

- [ ] **T001 — Inventariar fontes e integracoes reais**
  - Conferir ERS, manual textual, MVP, arquitetura, ADR-003, constitution e regras de IA.
  - Inventariar pagina/rota/tipo inicial, shell/links, provider da 007 e destinos
    de 013/015; registrar placeholders, infraestrutura e testes inexistentes.
  - Conferir dependencias 016/017 sem presumir entrega ou infraestrutura operacional.
  - Evidencia: fontes lidas e inventario no implementation-plan; RF01/RF08, CA01/CA15/CA18.

- [ ] **T002 — Validar agenda e regra de confirmacao institucional**
  - Fechar modalidade, duracao, participacao, oferta, antecedencia, horizonte,
    feriados, capacidade por intervalo e responsavel pela manutencao.
  - Confirmar fuso IANA: America/Fortaleza e candidato, sem inferir fuso do dispositivo.
  - Definir se registro ocupa capacidade aguardando confirmacao institucional
    ou efetiva agendamento; conciliar estados, textos e testes com essa decisao.
  - Selecionar nao reserva; nao introduzir reserva temporaria sem decisao documental.
  - Evidencia: regras validadas com responsavel/data; dependencia T001;
    RF01–02/RF05–06, CA02–CA03/CA07/CA09/CA18.

- [ ] **T003 — Fechar campos, formatos e copy institucional**
  - Confirmar seis campos obrigatórios e descricaoDuvida opcional do conteúdo,
    seu limite ainda pendente e limites candidatos nome 150, orgao/setor
    200, e-mail 254, telefone 40 e assunto 2000, e formato de telefone.
  - Definir validacao equivalente frontend/backend, campos desconhecidos/tipos,
    texto em branco e sintaxe de e-mail sem lista de dominios inventada.
  - Preservar informacao digitada; nao coletar CPF/anexos/Carta nem adicionar
    consentimento generico. Fechar ajuda, erros, revisao e confirmacao verdadeira.
  - Validar destinatario/remetente/provedor e proximo passo com equipe; nao
    presumir atividade do contato citado em placeholders. E-mail ao solicitante
    permanece fora da entrega proposta.
  - Dependencias: T001–T002. Evidencia: contrato e copy versionados;
    RF03–04/RF06–07/RF09, CA04–CA05/CA09/CA13/CA18.

- [ ] **T004 — Definir politica de dados e operacao restrita**
  - Obter decisao institucional sobre finalidade, responsaveis, acesso,
    retencao/exclusao, backups, aviso ao usuario e procedimento de incidente.
  - Conciliar validade da chave/recuperacao com retencao de solicitacao/outbox;
    exclusao nao pode reabrir duplicidade de operacao ainda valida.
  - Definir comandos autenticados, acesso a banco/segredos, alertas de falha
    e limpeza; sem painel completo ou listagem publica de solicitantes.
  - Nao inventar prazo/base legal ou declarar conformidade concluida.
  - Dependencias: T001–T003. Evidencia: politica e responsaveis registrados;
    RF08–09, CA10/CA14/CA16/CA18. Pendencia bloqueia prontidao para producao.

- [ ] **T005 — Consolidar stack, API e contratos transacionais**
  - Registrar escolha Django/DRF e PostgreSQL em arquitetura/ADR, fixando
    versoes suportadas e dependencias; backend/ e proposta de organizacao.
  - Aplicar os quatro endpoints/payloads/códigos do contrato-agenda.md,
    incluindo 403/413/415, contexto/CSRF, pausa, replay e 410.
    Resposta não reconhecida não autoriza novo envio cego.
  - Definir segredo criptografico de pelo menos 256 bits, hash no backend,
    payload canonico, chave unica, referencia aleatoria sem poder de acesso
    e recuperacao minima sem dados pessoais/segredos em URL.
  - Fechar modelos/invariantes, UTC/offset/IANA, lock de horario, ordem de locks,
    unicidade/savepoint e rollback de solicitacao/operacao/outbox juntos.
  - Definir same-origin/proxy, HTTPS, CSRF/origem, limites de payload/consulta/
    abuso, no-store e logs sem payload/segredos; CORS nao substitui acesso.
  - Dependencias: T002–T004. Evidencia: contratos e decisao arquitetural;
    RF02–08, CA06–CA08/CA10/CA16/CA18.

- [x] **T006 — Fechar fluxo frontend com pacote visual local**
  - Usar as capturas e o manifesto dos nodes `425:201`, `425:296`, `446:206`
    e `470:444`; `169:495` pertence a FAQ.
  - Tratar os nodes como estados da mesma rota: data, horario, dados/revisao e
    solicitacao registrada. Nao criar quatro rotas ou paginas independentes.
  - Registrar no pacote local tokens, controles, assets e estados de
    vazio/falha/conflito/processamento/resultado incerto.
  - Confirmar foco/resumo de erros, selecao nativa quando adequada, responsividade
    e breadcrumb; atualizar mapa de telas com frames efetivamente identificados.
  - Comparar cada frame com `scheduledServiceContent`; adaptar o layout ao
    conteudo e nao restaurar copy antiga, exemplos como dados reais, promessa
    de e-mail, atendimento confirmado ou acao de reagendar.
  - Dependencias: T002–T003. Evidencia: consultas e composicao no plano detalhado;
    CA01/CA17/CA18. Referencia insuficiente permanece pendencia visual.

- [ ] **T007 — Criar plano detalhado de implementacao**
  - Executar `/spec:plano-implementacao 014-atendimento-agendado`, consolidando
    T001–T006, arquivos/codigo base, API/modelos, migrations e componentes.
  - Fechar outbox/worker com lease, retry/backoff e comandos restritos, processo
    real de execucao e limites de SMTP; um evento logico nao garante entrega unica.
  - Definir estado de disponibilidade separado do formulario, respostas antigas,
    chave/payload da tentativa, resultado incerto e recuperacao sem novo envio cego.
  - Definir storage apenas de segredo/referencia/estado minimo, expiracao/cleanup,
    falha de storage/perda de segredo e ausencia de POST automatico apos recarga.
  - Definir infraestrutura de testes frontend/API, PostgreSQL concorrente,
    relogio controlado, SMTP falso e matriz de navegadores/documento de evidencias.
  - Mapear configuracao/hospedagem/proxy/worker/backup para 017 sem executar deploy.
  - Dependencias: T001–T006. Evidencia: implementation-plan.md completo.

- [ ] **T008 — Validar documentos antes de codigo**
  - Executar `/spec:validar 014-atendimento-agendado` contra ERS, ADRs, MVP,
    constitution, Figma, regras institucionais e contratos de 002/007/013/015/016/017.
  - Resolver bloqueios de campos, agenda, capacidade, fuso, estados, politica,
    notificacao e recuperacao; nao declarar CA18 atendido com decisoes pendentes.
  - Dependencia: T007. Evidencia: validacao RF01–RF09/CA01–CA22 registrada.

## Fase 2 — Backend e operacao

- [ ] **T009 — Criar fundacao backend e integracao local**
  - Configurar Django/DRF, PostgreSQL e dependencias fixadas, configuracao por
    ambiente e proxy local Vite conforme T005/T007; exemplos sem segredos.
  - Separar API de atendimento de Carta/diagnostico; nenhum payload/store desses
    dominios e importado para persistencia de atendimento.
  - Dependencia: T008 e comando `/spec:implementar`.
  - Evidencia: ambiente local verificavel, RF08–09, CA15/CA18.

- [ ] **T010 — Implementar modelos, migrations e oferta restrita**
  - Criar horario/solicitacao/operacao/notificacao com invariantes e unicidades
    de T005, instantes UTC e capacidade positiva; validar fim posterior ao inicio.
  - Criar comando administrativo de oferta com verificacao antes de gravar;
    nao gerar horarios ao visitar pagina. Alteracoes usam locks comuns e nao
    reduzem capacidade abaixo da ocupacao vigente.
  - Dependencia: T009. Evidencia: schema/migrations e oferta sintetica;
    RF02/RF05, CA03/CA07/CA18.

- [ ] **T011 — Implementar disponibilidade e validacao de API**
  - Publicar consulta limitada de horarios futuros/habilitados/disponiveis,
    inicio/fim e fuso sem identidade ou assunto de solicitantes.
  - Implementar contrato de campos/erros de T003/T005, rejeitando tipos,
    excesso, desconhecidos, espacos e horarioId invalido; derivar horario no servidor.
  - Dependencias: T010/T003. Evidencia: RF02–03, CA02/CA04/CA06/CA16.

- [ ] **T012 — Implementar registro atomico e idempotencia**
  - Resolver chave concluida antes de revalidar horario agora lotado/passado;
    payload diferente com mesma chave produz conflito documentado.
  - Para operacao nova, bloquear horario, validar capacidade/inicio/habilitacao
    e criar solicitacao, associacao e outbox na mesma transacao.
  - Tratar corrida da chave unica com savepoint/releitura valida; rollback sem
    registros/ocupacao/eventos parciais. Responder sucesso apenas apos commit.
  - Dependencias: T010–T011. Evidencia: RF05–06, CA06–CA09/CA11.

- [ ] **T013 — Implementar recuperacao segura e protecao de endpoints**
  - Consultar somente resultado minimo da propria chave pelo hash, sem dados
    pessoais, enumeracao/listagem publica ou acesso por referencia publica.
  - Ausencia na consulta nao comprova que POST concorrente nao concluira;
    contrato permite repetir mesma chave/payload ou consultar novamente.
  - Aplicar expiracao, no-store, CSRF/origem e controles de abuso/payload de
    T004/T005, incluindo configuracao de proxy e erros sem detalhes internos.
  - Dependencias: T012/T004–T005. Evidencia: CA08/CA10/CA14/CA16.

- [ ] **T014 — Implementar outbox e worker de notificacao**
  - Processar evento duravel unico por solicitacao com claim atomico/lease,
    envio fora dos locks de registro, backoff/limites e atualizacao pelo lease vigente.
  - Usar destinatario/remetente configurados no servidor, assunto controlado,
    corpo texto simples e Message-ID estavel; entrada nao vira cabecalho/From.
  - Falha SMTP preserva registro; estado aceito nao significa entregue/lido.
    Documentar possibilidade de repeticao apos aceite com falha de gravacao.
  - Dependencias: T012/T003/T007. Evidencia: RF07, CA12–CA13.

- [ ] **T015 — Implementar comandos operacionais e limpeza**
  - Criar consulta/repeticao restrita de eventos, recuperacao de lease vencido,
    alertas sem dados pessoais e limpeza conforme politica institucional.
  - Documentar execucao agendada do worker, acesso/banco/segredos/backups e
    recuperacao de falhas; outbox sem worker executavel nao e notificacao pronta.
  - Validar configuracao em ambiente de teste e preparar requisitos para 017;
    nao publicar ou enviar mensagens reais nesta verificacao.
  - Dependencias: T013–T014/T004. Evidencia: RF07–09, CA12/CA16/CA18.

## Fase 3 — Fluxo frontend

- [ ] **T016 — Implementar cliente API e selecao de disponibilidade**
  - Criar tipos/cliente/controlador de atendimento conforme T007; separar
    carregando/encontrado/vazio/falha e impedir respostas antigas de sobrescrever novas.
  - Exibir datas/intervalos no fuso institucional explicito, invalidar horario
    ao trocar data e oferecer retry/ajuda/alternativa sem horarios simulados.
  - Dependencias: T011/T007. Evidencia: RF01–02, CA01–CA03.

- [ ] **T017 — Implementar dados, validacao e revisao**
  - Criar conteudo versionado e formulario com contrato de T003, controles
    rotulados, ajuda/erros associados e resumo focavel.
  - Revisão mostra seis campos, descrição opcional e snapshot de data/horário/fuso e aviso validado; voltar
    preserva preenchimento. Selecionar/preencher/avancar nao faz POST de registro.
  - Dependencia: T016/T003. Evidencia: RF03–04/RF09, CA04–CA05/CA17.

- [ ] **T018 — Implementar confirmacao, conflito e recuperacao de tentativa**
  - Confirmar e a unica acao de envio; gerar chave para payload novo e travar
    imediatamente operacao pendente. Retry da tentativa usa mesma chave/payload.
  - Distinguir sucesso apos resposta de registro, erro anterior, conflito e
    resultado incerto; conflito atualiza oferta preservando todos os campos.
  - Timeout nao gera chave nova nem afirma ausencia de registro. Recuperar
    pela mesma operacao conforme API, sem reenvio cego ou gravacao automatica na recarga.
  - Guardar so segredo/referencia/estado minimo em chave de sessionStorage
    separada, com try/catch e expiracao; nunca campos pessoais, descrição opcional ou Carta.
  - Storage bloqueado funciona em memoria; perda de segredo em resultado incerto
    orienta contato validado, sem prometer recuperacao impossivel.
  - Dependencias: T013/T017. Evidencia: RF05–06/RF08, CA08–CA11/CA14–CA15.
  - Entrega isolada em 2026-10-05: createAttempt em atendimento.attempt.ts
    gera segredo criptografico e snapshot imutavel dos seis campos/horarioId.
    Tipos novos adicionados sem remover contrato legado. Controlador, storage,
    API e recuperacao permanecem pendentes; evidencia em verification.md.

- [ ] **T019 — Integrar pagina, resultado e estados acessiveis**
  - Substituir placeholder na rota existente, reutilizando shell/breadcrumb
    Inicio > Preciso de ajuda > Atendimento agendado e links para ajuda/e-mail/formulario.
  - Resultado mostra referencia/horario e estado institucional validado, sem
    confundir registro com confirmacao ou notificacao aceita com entrega.
  - Preservar Carta/provider; encerrar visita limpa dados pessoais da memoria
    conforme T007, sem apagar Carta ou recuperar rascunho entre sessoes.
  - Aplicar tokens/Inter, foco de etapas/erros, anuncios moderados, teclado,
    selecao por texto e layout responsivo conforme Figma/016.
  - Dependencias: T016–T018/T006. Evidencia: CA01/CA09/CA14–CA15/CA17.

## Fase 4 — Verificacao e fechamento

- [ ] **T020 — Testar API, capacidade e idempotencia com PostgreSQL**
  - Cobrir validacao e limites, oferta vazia/falha, fuso e horarios passados/
    forjados/inativos com relogio controlado; nenhum registro parcial em rejeicao.
  - Usar testes transacionais/conexoes concorrentes reais: ultima vaga,
    capacidade maior que um, mesma chave/payload e mesma chave/payload diferente.
  - Verificar locks nas alteracoes de capacidade e rollback atomico; repeticao
    concluida continua retornando resultado mesmo apos horario lotar/passar.
  - Simular resposta perdida depois de commit, recuperacao minima, chave
    invalida/expirada e ausencia de exposicao de outras operacoes.
  - Cobrir bootstrap contexto, recusa CSRF anonima, 410 e 429/Retry-After por
    endpoint conforme T005; falha de lookup nao significa operacao ausente.
  - Dependencias: T010–T013. Evidencia: CA02–CA04/CA06–CA11/CA16;
    SQLite/mocks nao substituem evidencia de concorrencia.

- [ ] **T021 — Testar notificacao, acesso e politica operacional**
  - Usar SMTP falso: aceite/falha/retry, worker concorrente, crash/lease vencido
    e falha entre aceite e gravacao, mantendo um evento logico por registro.
  - Conferir destinatario fixo, dados minimos, referencia, cabecalhos controlados
    e segredo ausente do bundle/logs/erros; entrada sintetica nao altera envio.
  - Verificar comandos restritos, alertas, cleanup/retencao e estados separados;
    falha de notificacao nunca pede nova solicitacao ou desfaz registro.
  - Dependencias: T014–T015/T020. Evidencia: CA12–CA13/CA16/CA18.

- [ ] **T022 — Testar jornada, rede e recuperacao frontend**
  - Exercitar entrada direta/recarga/ajuda, troca de data, consulta fora de
    ordem, dados/revisao/correcao e confirmacao unica com fixtures sinteticas.
  - Simular rede lenta, conflito, erro anterior, resposta perdida, retry mesma
    chave, storage bloqueado, perda de segredo e recarga/voltar apos sucesso.
  - Confirmar ausencia de POST automatico e de sucesso antecipado; falha preserva
    campos e alternativas, sucesso respeita politica institucional.
  - Com Carta preenchida, comparar estado preservado e inspecionar payloads/
    URLs/storage para confirmar separacao de Carta/diagnostico/dados pessoais.
  - Dependencias: T019–T020 e provider real da 007.
  - Evidencia: CA01–CA05/CA08–CA11/CA14–CA15.

- [ ] **T023 — Verificar teclado, leitura assistiva e reflow**
  - Percorrer selecao, dados, resumo, correcao, envio e resultados por teclado/
    leitor de tela; conferir foco/labels/erros/anuncios e fuso compreensivel.
  - Testar Chrome/Edge/Firefox/Safari incluindo mobile conforme 016,
    1440/1024/768/390/320 px e intermediarias, texto 200% e zoom/reflow.
  - Usar conteudo longo/fonte fallback e medir contraste; registrar ambientes,
    defeitos/retestes. Ambiente indisponivel permanece pendente.
  - Dependencias: T019/T022. Evidencia: CA17 e aderencia visual de CA18.

- [ ] **T024 — Executar checks e consolidar prontidao**
  - Executar typecheck/build/suite frontend, checks Django, verificacao de
    migrations e suites API/transacional/PostgreSQL/notificacao definidas em T007.
  - Criar quickstart.md para ambiente sintetico, agenda, API, worker,
    concorrencia, rede/recuperacao e operacao sem dados institucionais reais.
  - Consolidar CA01–CA22, Figma/copy, decisoes, ambientes, defeitos/retestes e
    pendencias; verificar banco/proxy/HTTPS/worker/politica e requisitos de 017.
  - Conferir ausencia de segredos frontend, banco de Cartas, logs pessoais,
    listagem publica, anexos, automacao externa e promessas de entrega unica SMTP.
  - Dependencias: T020–T023. Evidencia: checks e criterios com resultados reais;
    decisoes/infraestrutura/ambientes pendentes impedem declarar prontidao integral.

## Rastreabilidade

| Requisito/criterios | Tarefas principais |
| --- | --- |
| RF01, CA01 | T001–T003, T006, T016, T019, T022 |
| RF02, CA02/CA03 | T002, T005, T010–T011, T016, T020, T022 |
| RF03, CA04 | T003, T011, T017, T020, T022 |
| RF04, CA05 | T003, T017–T018, T022 |
| RF05, CA06/CA07/CA08 | T005, T010–T013, T018, T020 |
| RF06, CA09/CA10/CA11/CA14 | T002–T005, T012–T013, T018–T020, T022 |
| RF07, CA12/CA13 | T003, T007, T012, T014–T015, T021 |
| RF08, CA15 | T001, T004, T009, T018–T019, T022 |
| Acesso e privacidade, CA16 | T004–T005, T011, T013, T015, T020–T021 |
| Acessibilidade/reflow, CA17 | T006, T017, T019, T023 |
| RF09/prontidao, CA18 | T001–T009, T015, T021, T023–T024 |
| Jornada Figma/conteudo, CA19–CA20 | T006–T008, T017–T019, T022–T024 |

## Proximo passo

Executar `/spec:plano-implementacao 014-atendimento-agendado`, consolidando
decisoes institucionais, stack/API/PostgreSQL, notificacao/operacao, recuperacao,
politica de dados e Figma. Depois executar `/spec:validar` antes de
`/spec:implementar`. Esta etapa criou somente tarefas.

## Integração compartilhada — T013, 20/10/2026

Aplicar o [contrato de canais](../../docs/arquitetura/contrato-canais-ajuda.md)
como definição única de estado/endereço/destino, apresentação, transições e
migração editorial. Entrada 425:201 com dois cards; atendimento ativo usa botão interno para abrir
calendário, sem link à própria rota. Pendente/pausado não inicia calendário ou
nova solicitação; dados/tentativa já existentes não são apagados.

Estado atual inspecionado: atendimento pendente, e-mail ativo editorialmente.
Ativo não prova vagas, recebimento ou implementação. Agenda vazia/erro de rede
e falha de clipboard são estados operacionais distintos, não mudam supportChannels.
As decisões de apresentação antes abertas em V013-01/V015-02 estão definidas
no contrato; efeitos de pausa na API/recuperação seguem o contrato-agenda.md da T014.
Migração de conteúdo concluída em 21/10/2026; resolvedor compartilhado e
consumidores conferidos em tests/support.presentation.test.mjs. Isso não entrega
calendário/API/clipboard ou composição visual completa. Não há aceite
funcional nesta revisão; testar CJ01–CJ12 e critérios locais após implementar.

### Complemento executável após autorização

- [ ] Aplicar a migração de conteúdo do contrato sem duplicar fontes.
- [ ] Integrar estados/transições e foco conforme contexto de entrada.
- [ ] Executar CJ01–CJ12, incluindo as nove combinações e acesso direto.
- [ ] Aplicar efeitos de pausa sobre tentativa/API conforme contrato T014,
  sem cancelar operação ou criar nova chave por inferência.

## Execução por bloqueio — revisão T014, 21/10/2026

Fonte normativa: [contrato-agenda.md](contrato-agenda.md). Usar CA01–CA22,
AG01–AG13, snapshot imutável e descrição opcional, inclusive nos testes.
IN01–IN08 relacionam decisões externas, responsáveis por confirmar e impacto.
Sua abertura documental está registrada, mas não fecha nenhuma tarefa de decisão.
T001 e revisão/fixtures documentais estão liberadas no escopo documental.
T002–T004 dependem de confirmação institucional; T005 depende ADR-004 proposta
antes da configuração concreta. Tarefas de backend, schema final, oferta,
worker, ativação e deploy dependem IN01–IN08 e autorização de implementação.
Nenhuma tarefa funcional local foi marcada concluída nesta revisão.

- [ ] Migrar tipos/helper/conteúdo para descricaoDuvida opcional e snapshots.
- [ ] Aplicar gate serializado; replay existente precede nova autorização.
- [ ] Executar AG07/08 com pausa e oferta/fuso alterados antes/depois do registro.
- [ ] Executar AG09: 410 nunca prova ausência, retenção não reabre duplicidade.
- [ ] Executar AG10: falha de worker não desfaz solicitação nem duplica evento.
- [ ] Obter evidência nominal/data/fonte para IN01–IN08 antes de produção.

### Encerramento T013 — 21/10/2026

A migração de conteúdo antes pendente foi aplicada e testada: fontes únicas,
CTA da FAQ, estados e ações por contexto. Ver [registro atualizado](../../docs/verificacoes/t013-canais-ajuda.md).
Onze testes novos, suíte 36/36, typecheck e build passaram. Não equivalem à
implementação/validação visual ou operacional desta feature; preservar suas pendências.
