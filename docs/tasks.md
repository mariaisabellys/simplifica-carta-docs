# Tasks — Correções documentais sequenciais

Criado em 19 de outubro de 2026; ciclo documental encerrado em 23 de outubro de
2026. T001–T010 e T012–T021 foram concluídas documentalmente; T011 permaneceu
parcial naquela rodada.

> **Atualização de implementação — 04/12/2026:** este arquivo continua sendo o
> registro do ciclo documental, não um painel atual do código. O estado vigente
> das features está em
> [estado de implementação](verificacoes/estado-implementacao-2026-12-04.md).

Referências: [spec](spec.md) e [plan](plan.md). Execute preferencialmente uma tarefa por rodada para manter o resultado revisável.

## Como executar uma a uma

Pedido sugerido: `Execute a T001 de docs/tasks.md e registre a verificação; mantenha o escopo documental desta tarefa.` Depois, use o mesmo pedido para T002, T003 e assim por diante.

Ao concluir cada tarefa, preencher abaixo dela: data, arquivos alterados, decisões, evidência/checks, pendências e próxima tarefa. Marcar `[x]` apenas quando o aceite estiver atendido. Em caso de dependência aberta, manter `[ ]` e registrar `bloqueada por ...`; não marcar o lote inteiro como concluído.

As tarefas descrevem correções futuras. A criação deste arquivo não executa nenhuma delas. Alterações em conteúdo TypeScript autorizadas por um lote exigem verificação de compatibilidade; código funcional fica para `/spec:implementar`.

## Lote A — Base de trabalho

### [x] T001 — Confirmar inventário e classificar os achados

Dependência: nenhuma. Cobre DOC-01–DOC-14.

1. Conferir status do Git, arquivos novos e alterações preexistentes; preservar itens alheios ao lote.
2. Inventariar features, conteúdo, contratos compartilhados e testes existentes.
3. Classificar cada achado como conflito ativo, histórico resolvido, decisão de produto, dependência externa ou implementação ainda não entregue.
4. Verificar referências da auditoria no estado atual; não reabrir automaticamente problemas já corrigidos.
5. Registrar baseline datado em seção própria deste arquivo, com paths e responsáveis pelas decisões quando conhecidos.

Aceite: todos os DOC-01–DOC-14 têm classificação e tarefa de destino; inventário distingue ausência de artefato de ausência de funcionalidade.

Verificação em 19/10/2026: inventário e classificação registrados no baseline abaixo, sobre HEAD `7948d35` e alterações locais existentes. Arquivo alterado nesta execução: `docs/tasks.md`. Conferidos arquivos e referências locais, contagens e estados documentais; testes funcionais não foram executados nesta tarefa de inventário. Próxima tarefa: T002.

### [x] T002 — Definir padrão documental e tratamento do histórico

Dependência: T001. Cobre DOC-11/DOC-12.

1. Conciliar `specs/README.md`, constitution e convenção de planos de implementação.
2. Definir quando spec, plan, tasks, implementation-plan, quickstart, validation e verification são exigidos; documentar dispensa proporcional para fundação ou features sem interface.
3. Definir formato mínimo de validação atual: data/base, fontes efetivamente consultadas, resultado, pendências por ID e evidência de fechamento.
4. Definir onde preservar histórico sem deixá-lo misturado a tarefas executáveis.
5. Definir status distintos para prontidão documental, código parcial e aceite funcional/visual.

Aceite: convenção publicada e lista de artefatos a criar ou justificar; nenhuma evidência antiga reescrita como teste atual.

Verificação em 19/10/2026: convenção publicada em `specs/README.md`, vinculada e conciliada com `docs/processo/constitution.md` e `docs/implementation-plan.md`. Definidos sete artefatos por etapa, dispensa justificada, quatro dimensões independentes de estado, conteúdo mínimo dos relatórios e histórico datado. A lista de aplicação abaixo orienta T017/T018. Links locais e `git diff --check` conferidos; não foram executados testes funcionais nem migrados relatórios históricos nesta tarefa. Próxima tarefa: T003.

#### Aplicação do padrão ao inventário T001

| Área | Ação documental pendente | Destino |
| --- | --- | --- |
| 001 | Avaliar complexidade e criar implementation-plan ou justificar dispensa em plan, indicando cobertura equivalente. Criar validação atual e registro de verificação da fundação já existente, sem inventar testes. | T017 |
| 002–005 | Criar validation atual; criar verification com estado real e checks efetivamente executados, deixando aceite não executado quando aplicável. | T017/T019 |
| 006–009 e 011 | Criar quickstart com pré-condições, cenários e resultados esperados, distinguindo roteiro futuro de execução. | T017 |
| 010 e 012–015 | Atualizar artefatos presentes após correções de seus lotes; separar contratos vigentes e histórico. | T008–T014/T017/T019 |
| 016 | Criar validation atual; relacionar accessibility-matrix e verification sem confundir plano de teste com resultado. | T017/T019 |
| 017 | Criar spec, plan e tasks; plano detalhado requerido pelo escopo de deploy integrado. Preparar quickstart antes da verificação; validation na revisão e verification ao registrar checks/entrega. | T018/T019 |

Não há dispensa automática de validação por ausência de interface. A T002 define o padrão e a lista; as decisões particulares e a criação dos artefatos são registradas nas tarefas de destino.

## Lote B — Fonte central da Carta

### [x] T003 — Construir a matriz canônica de campos v3

Dependência: T002. Cobre DOC-01/DOC-02.

1. Comparar conteúdo da 007, types, catalogs, schema, validation e modelo central.
2. Registrar cada campo, incluindo filhos de documentos/etapas: parte, ID editorial, path, controle, valor e opções.
3. Acrescentar obrigatoriedade, limites, defaults, ativação e comportamento quando vazio/inativo.
4. Conferir dez paths gerais atuais e condicionais, distinguindo ausência, enum inválido, lista vazia e `false` legítimo.
5. Identificar decisões ainda abertas para prazo, URL, listas e estado ativo; não inventar regras de negócio.
6. Mapear cada campo a orientação 006, regras 008 e projeções 009/010/012; usar a matriz inicial da spec deste lote.

Arquivos: modelo central e referências da 007. Aceite: nenhum campo do formulário/modelo fica sem entrada; campos técnicos são classificados separadamente.

Verificação em 19/10/2026: criada a [matriz canônica v3](../specs/007-formulario-carta-servico/matriz-campos-v3.md) e vinculada ao modelo central. Conferidos conteúdo, tipos, catálogos, schema, validação e CSV: 25 definições de campos, dez paths gerais, cinco condicionais, 22 linhas CSV e 13 definições abertas copiáveis na 012. Mapeados IDs da 006, perfis editoriais candidatos da 008 e projeções 009/010/012. Registradas MC-01–MC-12 para decisões ou reconciliações futuras, incluindo defaults, listas, prazo, URLs e condição externa de agendamento. Verificados links, contagens e `git diff --check`; nenhum teste funcional foi executado. Alterados apenas esta tarefa e o modelo central, com criação da matriz. Próxima tarefa: T004.

### [x] T004 — Reconciliar integralmente os documentos da 007

Dependência: T003. Cobre DOC-01.

1. Atualizar spec, plan, tasks e implementation-plan para v3.
2. Substituir paths v2, cinco obrigatórios e snippets incompatíveis; preservar requisitos de foco, listas, perda de dados e campos condicionais ainda válidos.
3. Definir provider/fonte de sessão, IDs estáveis, retorno a partes/campos e recuperação de storage.
4. Conciliar `versao: 3` com política de legado inválido/futuro; remover instruções de implementar envelope v2.
5. Atualizar critérios e testes previstos para cinco partes, listas, custo/prazo estruturados e campos novos.
6. Revisar o estado “Tudo pronto para publicar”: visita às cinco partes não comprova completude; definir condição de exibição coerente.

Aceite: exemplos ativos compatíveis com a matriz; nenhum requisito de comportamento válido perdido durante a migração documental.

Verificação em 19/10/2026: reconciliados spec, plan, tasks e implementation-plan da 007 para v3; versões anteriores preservadas em `specs/007-formulario-carta-servico/historico/2026-10-19-pre-t004-*.md`. Mantidos CA01–CA28 com semântica v3 e acrescentados CA29–CA33 para campos novos e conclusão. Lista vigente F007-01–F007-22 substitui IDs de tarefas antigas, preservados no histórico. Definidos provider único, storage direto v3 com resultado discriminado e sem sobrescrita de registro inválido, IDs/foco, condições K/S/E e revisão atual para conclusão. MC-10/MC-11 receberam contrato técnico na matriz; demais decisões explicitadas permanecem nas tarefas correspondentes. Checks: links locais, rastreabilidade CA01–CA33 e busca de paths/snippets antigos nos quatro documentos ativos, além de `git diff --check`. Código, conteúdo TypeScript e relatórios históricos de validação não foram alterados; nenhum teste funcional foi executado. Prontidão integral da 007 permanece condicionada às decisões indicadas. Próxima tarefa: T005.

### [x] T005 — Unificar contagem de palavras significativas 007/008

Dependência: T004. Cobre DOC-05.

1. Documentar limite da descrição inteira e limite editorial por frase separadamente.
2. Centralizar definição de token e catálogo de artigos/preposições/contrações, com caixa, acentos, números, hífen e apóstrofo.
3. Conferir limitações da exclusão lexical, incluindo palavras que podem exercer outra classe; registrar abordagem determinística adotada.
4. Especificar fixtures de 20/21 significativas, várias frases e diferença entre total de palavras e contagem significativa.
5. Atualizar ajuda textual da 007 quando necessário e referências dos consumidores.
6. Registrar que `contarPalavras` atual precisa de adaptação futura; não declarar implementação concluída.

Aceite: uma definição de contagem; regras estruturais e editoriais não se contradizem sobre bloqueio de CSV.

Verificação em 19/10/2026: criado o [contrato único de contagem](arquitetura/contrato-contagem-palavras.md), com tokenização Unicode/NFC, comparação sem distinção de caixa e com acentos preservados, catálogo de 48 exclusões únicas, convenções para números/compostos e limitações da exclusão lexical. Separados limite estrutural da descrição inteira (007) e revisão editorial por frase (008), ambos de 20 significativas, com consequências distintas para CSV. Atualizados modelo central, matriz, spec, plan e implementation-plan da 007 e spec, plan e implementation-plan da 008. MC-01 resolvida documentalmente; adaptação de `contarPalavras` e testes de produção continuam pendentes. Ajuda atual da 007 conferida e complemento proposto no contrato, sem editar TypeScript. Checks: 13/13 fixtures normativas conferidas por cálculo de referência isolado, 28 links locais válidos e `git diff --check` sem erros. A conferência corrigiu o total inicialmente declarado de 47 para 48 sem alterar o catálogo. Nenhum teste funcional do aplicativo foi executado; código e relatórios históricos preservados. Próxima tarefa: T006.

### [x] T006 — Alinhar orientações da 006 ao formulário

Dependência: T003–T005. Cobre DOC-07.

1. Conferir três tópicos e 13 informações do conteúdo atual e sua ordem.
2. Mapear orientações aos IDs reais da 007, inclusive uma orientação reutilizada em vários controles.
3. Apresentar e registrar decisão sobre recorrência: complementar externa, retirada ou alteração deliberada do modelo. Preservar o conteúdo enquanto a decisão estiver aberta.
4. Resolver orientação de tópico como seleção versus campo aberto, prazo “Imediato” versus valor/unidade e sistema de agendamento online versus modalidades do v3.
5. Fechar contrato de progresso da preparação e distinguir `progressExample` de valor inicial real.
6. Propagar decisão a spec, plan, tasks, implementation-plan e conteúdo autorizado; recalcular contagem se houver mudança de itens.

Aceite: cada orientação tem destino explícito e nenhum texto promete controle ausente do formulário sem explicar a diferença.

Verificação em 19/10/2026: criado o [contrato de orientações v3](../specs/006-organizar-informacoes/contrato-orientacoes-v3.md) e reconciliados spec, plan, tasks e implementation-plan da 006. Quatro versões anteriores preservadas integralmente em `specs/006-organizar-informacoes/historico/2026-10-19-pre-t006-*.md`. Atualizados matriz, spec e implementation-plan da 007. Conferidos 3 tópicos, distribuição 7/2/4, ordem dos 13 IDs e destinos reais: 12 orientações cobrem 24 definições de campos; recorrência permanece complementar sem path, ratificando decisão de 06/10, e Ativo continua em MC-05. Definidos ajustes de tópico aberto, público por controle, descrição, custos, prazo valor/unidade e condições S/E. O exemplo atual da descrição tem 21 significativas; substituto documental tem 13 (18 tokens totais). Progresso inicia em zero, deriva de IDs únicos, preserva-se em memória nas rotas internas e reinicia na recarga; `progressExample` não inicializa estado. Checks: 43 links locais válidos, CA01–CA16 presentes, histórico comparado ao conteúdo anterior, `git diff --check` sem erros e nenhum diff em `src`. Conteúdo TypeScript não alterado: substituições e complementos registrados para F006-03 antes da renderização/reuso. MC-09 resolvida documentalmente; semântica de prazo imediato/zero/decimal (MC-03), Ativo (MC-05), caso presencial sem sistema representável, revisão institucional e aceites funcionais/visuais permanecem pendentes nas entregas afetadas. Relatórios históricos não reescritos; sem consulta externa Figma/ERS ou testes funcionais. Próxima tarefa: T007.

## Lote C — Validação e consumidores

### [x] T007 — Fechar o contrato completo da 008

Dependência: T005/T006. Cobre DOC-06.

1. Registrar aprovação ou pendência do catálogo, preservando os pares enviados; apontar termos que exigem reescrita contextual em vez de troca literal.
2. Definir detecção por termo/construção inteira, flexões, caixa, acentos, sobreposição de expressões e deduplicação.
3. Criar matriz campo × regra: evitar aplicar voz, hierarquia ou frases a seletores e listas de palavras-chave sem justificativa.
4. Versionar mensagens para orientação, revisão, sem ocorrências, falha e inconclusivo.
5. Fechar voz ativa, tratamento direto, jargão explicado e hierarquia: o que é automático, heurístico ou manual e como é mostrado.
6. Definir validade do checklist após edição e impossibilidade de concluir “aprovado” com análise necessária indisponível.
7. Revisar medição de parágrafos em zoom, campo oculto, textarea, parágrafos múltiplos e fontes carregando; documentar limitações sem aprovar por ausência de geometria.
8. Atualizar critérios, tarefas, plano técnico e relatório atual com testes previstos e pendências reais.

Aceite: regras/mensagens verificáveis, catálogo com estado explícito, contagem consolidada e ausência de bloqueio editorial em ações permitidas.

Verificação em 19/10/2026: criado o [contrato operacional da 008](../specs/008-validacao-linguagem-simples/contrato-validacao-editorial.md); atualizados spec, plan, tasks, implementation-plan, validation e verification, além de MC-12 na matriz da 007. Lista de tarefas e relatórios anteriores preservados em `specs/008-validacao-linguagem-simples/historico/2026-10-19-pre-t007-*.md`. Definidos detecção lexical/construções, flexões explícitas, acentos/NFC, offsets, sobreposição/deduplicação, matriz dos 25 campos, heurísticas limitadas, confirmação humana, validade por revisão, seis estados agregados e medição por parágrafo com limites de geometria. Conferidos 27 registros do catálogo (seis originais + 21 pares adicionais preservados), 17 mensagens, 18 fixtures previstas, CA01–CA18, IDs de destino e 25 links locais. `git diff --check` sem erros; nenhum diff em `src`. Aprovação editorial V008-01/V008-03 permanece pendente e não foi inferida; catálogo/copy não devem ser ativados antes dela. MC-12 resolvida documentalmente, sem resolver regras estruturais por analogia. Checks são documentais, não execução do motor, geometria, build ou testes funcionais/assistivos. Legado de 240 caracteres e contador total permanecem para implementação futura. Próxima tarefa: T008.

### [x] T008 — Atualizar a prévia 009 para v3

Dependência: T004/T007. Cobre DOC-02.

1. Substituir tabela e snippets antigos pela projeção da matriz central.
2. Incluir categoria, subcategoria, tópico, ativo, públicos, perfis, custo/prazo estruturados, etapas completas e palavras-chave.
3. Definir exibição de vazios, defaults, listas parciais e dados condicionais.
4. Compartilhar componente/view model entre `/previa` e prévia embutida da 007, node `821:308`.
5. Atualizar critérios e testes de fonte intacta, texto literal, foco e retorno à edição.

Aceite: cobertura integral da matriz aplicável, nenhum campo removido e nenhum seletor v2 ativo nos documentos.

Verificação em 19/10/2026: criado o [contrato de projeção v3](../specs/009-previa-html/contrato-projecao-v3.md), reconciliados os seis artefatos da 009 e vinculada a projeção na matriz da 007. Preservadas seis versões anteriores em `specs/009-previa-html/historico/2026-10-19-pre-t008-*.md`, conferidas integralmente com ajuste apenas dos links relativos. Matriz cobre 25 definições nas cinco partes, com K/S/E, campos aplicáveis vazios identificados, listas parciais sem descarte, ordem atual da 007 e seleções incluídas em hasContent. Ativo false recebe ressalva de default e não cria Carta com conteúdo sozinho; MC-05 continua pendente quanto à semântica de negócio. Um seletor/view model e um componente atendem /previa e a prévia embutida nas cinco partes, com IDs DOM únicos, referência local 821:308 e layout adaptável ao conteúdo. Validação estrutural atribuída à 007, editorial à 008 e exportação à 010. Checks: 25 paths comparados com a matriz central, CA01–CA21, PV01–PV18, 35 links locais válidos, busca sem seletores antigos nos documentos ativos e `git diff --check` sem erros. Nenhum diff em `src`; página continua placeholder. Sem consulta externa Figma/ERS, build, compilação dos snippets ou testes funcionais/visuais. Pendências de copy, MC-05, provider/foco/validação defensiva, ação 010 e ambientes de aceite permanecem delimitadas. Próxima tarefa: T009.

### [x] T009 — Consolidar matriz de exportação da 010

Dependência: T003/T007/T008. Cobre DOC-03.

1. Comparar 22 registros atuais do helper com os campos canônicos e as 17 linhas documentadas anteriormente.
2. Definir matriz oficial: identificador, ordem, path, regra de agregação, vazio/inativo e rótulos de escolhas.
3. Separar contagem de registros lógicos de quebras dentro de células; atualizar fixtures e expectativas.
4. Documentar representação de documentos, etapas, prazo, custo e multisseleções sem omitir dados do usuário.
5. Revalidar política de fórmulas, delimitador, BOM, multilinhas e preservação da fonte.
6. Garantir que exportação consulta validação estrutural do mesmo snapshot e não o estado editorial da 008.
7. Atualizar todos os artefatos e registrar diferenças entre código existente e contrato aprovado para a implementação futura.

Aceite: tabela única coerente com v3 e casos de teste derivados dela, sem número mágico herdado.

Verificação em 19/10/2026: criado o [contrato de exportação v3](../specs/010-exportacao-csv/contrato-exportacao-v3.md), reconciliados os sete artefatos da 010 (incluindo quickstart e relatórios) e vinculada a matriz na 007. Sete versões anteriores preservadas e comparadas em `specs/010-exportacao-csv/historico/2026-10-19-pre-t009-*.md`, com ajuste apenas dos links relativos. Conferidas as 22 chaves e ordem do helper atual, cobrindo 25 definições canônicas; definido total de 23 registros lógicos com cabeçalho, sem confundir quebras internas ou CRLF final. Registrada transição das 17 linhas antigas (três retiradas, oito acrescentadas e dois nomes substituídos), agregações sem perda de texto útil, rótulos, ausências e K/S/E. Validação estrutural da 007 e serialização usam o mesmo snapshot, sem gate editorial da 008. Política de fórmulas permanece candidata; OWASP consultada em 19/10, sem validar Excel/Calc por inferência. Checks documentais: 25 paths, CA01–CA20, EX01–EX17, 36 links locais, históricos preservados, busca sem seletores antigos nos documentos ativos, `git diff --check` sem erros e nenhum diff em `src`/`tests`. Não executados testes, build, download ou abertura de CSV/planilhas; nenhuma alteração de código/conteúdo TypeScript. Segurança/compatibilidade, provider/estrutura/foco, UI/Figma/ERS/copy e performance continuam pendentes para implementação/aceite. Próxima tarefa: T010.

### [x] T010 — Expandir a 012 para todos os campos da Carta

Dependência: T003/T004/T007. Cobre DOC-04.

1. Incorporar formalmente a decisão de 19/10/2026 à spec, plan, tasks e implementation-plan.
2. Conferir as 25 definições da matriz em `docs/spec.md` contra a Carta e registrar apresentação em cinco grupos.
3. Mapear campos abertos para botão de cópia; seletores, radios, checkboxes, modalidades e multisseleções apenas exibem escolhas.
4. Definir cópia por texto de documento e por título/orientação de etapa, usando IDs estáveis.
5. Definir estados de campos aplicáveis vazios, coleções vazias, `null`, `false` e campos condicionais inativos.
6. Remover restrições ativas de dez blocos/seis botões/17 campos e exemplos que acessam paths v2.
7. Preservar tratamento de clipboard: sucesso após conclusão, falha com alternativa manual, string original, ausência de gate global e descarte de retorno tardio.
8. Especificar testes de cobertura da matriz, nenhum botão em escolhas, todos os abertos preenchidos copiáveis e nenhum dado ilustrativo como valor real.

Aceite: todos os campos aplicáveis aparecem; controles abertos têm cópia conforme preenchimento; escolhas ficam legíveis sem botão; dados inativos não vazam.

Verificação concluída em 20/10/2026, retomando os ajustes iniciados em 19/10: criado o [contrato de transferência v3](../specs/012-copia-dados-tutorial/contrato-transferencia-v3.md), reconciliados os sete artefatos da 012 e vinculada a referência na matriz da 007. Preservadas sete versões anteriores em `specs/012-copia-dados-tutorial/historico/2026-10-19-pre-t010-*.md`, com links relativos ajustados. Conferidos os 25 paths contra a matriz central e a decisão de docs/spec: cinco grupos, 13 definições abertas copiáveis e 12 escolhas sem botão, com repetição por item e K/S/E. Documentados vazio/null/false/default Ativo, cópia de string original, alternativa manual, trava por identidade acima das rotas e descarte de respostas tardias. Checks: CA01–CA20, TR01–TR17, 36 links locais válidos, busca sem seletores antigos ativos, `git diff --check` sem erros e nenhum diff em `src`, `tests` ou documentos da 011. Nenhuma execução de clipboard, testes funcionais, build ou consulta externa Figma/ERS. Conteúdo atual ainda tem a lista antiga: sincronização de `paraiba-digital.ts`, da 011 e do mapa fica explicitamente para T011. Implementação, revisão editorial/visual e testes reais permanecem pendentes. Próxima tarefa: T011.

### [x] T011 — Sincronizar a 011 e o conteúdo da etapa 4

Dependência: T010. Cobre DOC-02/DOC-04/DOC-13.

1. Atualizar `paraiba-digital.ts` para representar todos os grupos/campos necessários, preservando as outras cinco etapas.
2. Substituir regras de cópia por lista fixa pelo mapeamento da 012, distinguindo conteúdo editorial e valores da sessão.
3. Manter exemplos apenas onde claramente ilustrativos, sem fallback para Carta vazia; conferir destino do lorem ipsum existente.
4. Adaptar specs, critérios e mapa Figma: `564:980` é variante ampliável; não limita quantidade de campos.
5. Derivar links/âncoras dos campos realmente apresentados, inclusive fallback de falha e retorno ao formulário.
6. Revisar matriz de correspondência externa v3 e registrar fonte/data, URL oficial, instruções e GIFs pendentes.
7. Atualizar teste integrado: etapa 4 somente, troca de etapa, edição/retorno, query/history e preservação de valores.

Aceite: conteúdo e 011/012 descrevem a mesma tela completa; nenhuma promessa de publicação automática ou correspondência externa sem evidência.

Execução documental em 20/10/2026: criado o [contrato de integração v3](../specs/011-tutorial-paraiba-digital/contrato-integracao-v3.md), reconciliados os seis documentos da 011 e atualizado o mapa Figma. Matriz externa com 25 paths, cinco grupos, integração da 012 (13 definições abertas/12 escolhas), condições K/S/E, âncoras/fallback, edição/retorno e IT01–IT11 registrados. Seis versões anteriores preservadas em histórico. Destino de exemplos/lorem ipsum e migração do conteúdo especificados, sem alterar TypeScript conforme o escopo solicitado. **T011 permanece desmarcada/parcial:** item 1 e aplicação no conteúdo dos itens 2–3 ainda pendentes; não afirmar conteúdo sincronizado. Fontes/URL administrativa, instruções e GIFs sem homologação presumida. Checks e limites em [verification.md](../specs/011-tutorial-paraiba-digital/verification.md). Retomada: autorizar alteração do conteúdo para concluir a sincronização; implementação e testes reais são etapas posteriores.

Conclusão em 27/10/2026, após autorização para sincronizar o conteúdo: a etapa
4 passou a referenciar a projeção 012 com cinco grupos, 25 definições, 13 textos
copiáveis e 12 escolhas informativas. Foram removidos lista fixa, valores de
certificado, lorem ipsum, URL e demais fallbacks ilustrativos; outras cinco
etapas, IDs, percentuais, ações e export foram preservados. Typecheck e build
passaram. T011 está concluída no escopo documental e de conteúdo; composição,
clipboard, IT01–IT11, fontes administrativas, assets, Figma/ERS e homologação
operacional permanecem nas tarefas de implementação da feature.

## Lote D — Ajuda, agenda e navegação

### [x] T012 — Limpar contrato ativo da 015

Dependência: T002. Cobre DOC-08.

1. Revisar todos os sete artefatos da 015 e referências dos consumidores.
2. Remover abertura de aplicativo, assunto predefinido e mailto de requisitos, exemplos, tarefas e critérios ativos.
3. Preservar histórico do helper entregue, identificado como fora da interface vigente.
4. Consolidar endereço de fonte única, rótulo “Copie o e-mail”, sucesso/falha e alternativa manual.
5. Atualizar quickstart e matriz de verificação para clipboard e layout compartilhado `425:201`.

Aceite: uma única ação oficial e nenhuma tarefa futura exigindo mailto.

Verificação documental em 20/10/2026: reconciliados os sete artefatos da 015, preservados os sete originais em `specs/015-suporte-email/historico/2026-10-20-pre-t012-*.md` e corrigidas referências pontuais em 013/016. Contrato ativo usa somente “Copie o e-mail”, endereço de `supportContacts.gesed.email`, mensagens existentes de sucesso/falha e alternativa manual. Retiradas exigências de abertura de aplicativo, assunto/URI e integração do helper antigo; entrega histórica preservada sem aceite funcional presumido. RF01–RF07/CA01–CA13 e matriz EM01–EM12 reconciliados para clipboard/layout `425:201`. Configuração e conteúdo atuais inspecionados sem alterar TypeScript. Checks e limites em [verification.md](../specs/015-suporte-email/verification.md). T013 permanece responsável pela apresentação não ativa e transições compartilhadas; T011 continua parcial, sem mudança de status nesta tarefa.

### [x] T013 — Consolidar estados e entrada compartilhada 013–015

Dependência: T012. Cobre DOC-09.

1. Comparar FAQ, cards, páginas de destino e `supportChannels`/`supportDestinations`/`supportContacts`.
2. Fixar uma fonte para estado, endereço e destino; distinguir ativo/pendente/pausado de agenda vazia e erro de rede.
3. Definir apresentação e ação em cada estado, inclusive quando ambos os canais estão indisponíveis.
4. Definir como a página compartilhada avança do card de atendimento ao calendário, sem link circular.
5. Alinhar CTA da FAQ ao estado do atendimento; evitar “Agendar” operacional quando só há orientação indisponível.
6. Propagar regras a 013/014/015, conteúdo e mapa; registrar o efeito de pausa sobre operação como dependência de T014.

Aceite: canais e acesso direto apresentam estados consistentes; transições possuem destino/estado definido.

Execução documental em 20/10/2026: criado [contrato compartilhado](arquitetura/contrato-canais-ajuda.md), propagado aos 21 artefatos 013/014/015, mapa Figma e navegação. Definidas fontes únicas, apresentação ativo/pendente/pausado/inválido, nove combinações, CTA da FAQ por estado, referência não ativa de e-mail, botão interno da 014 sem link circular e acesso direto. Pausa não apaga tentativa; autoridade da API e recuperação/replay ficam como dependência explícita da T014. Originais preservados nos históricos pre-t013. **T013 permanece parcial/desmarcada:** item 6 exige aplicação no conteúdo, não executada por restrição documental; FAQ/cards TypeScript ainda divergem do contrato. Implementação e testes CJ01–CJ12 não executados. Evidências em [verificação T013](verificacoes/t013-canais-ajuda.md). T014 pode usar as decisões documentais, mas não assumir conteúdo/interface sincronizados.

Conclusão em 21/10/2026, após autorização para encerrar a tarefa: aplicada a migração antes pendente. Criado resolvedor puro compartilhado de apresentação, atualizado conteúdo de FAQ/cards/e-mail/agenda e consumidores existentes, preservando quatro FAQs e estados atuais. Testadas nove combinações em ambos os contextos, configuração inválida e fontes reais: 11 testes novos passaram; suíte completa 36/36, typecheck e build passaram. T013 encerrada no escopo de contratos/conteúdo; calendário, composição Figma, mecanismo de cópia e API não foram implementados nem declarados aceitos. O registro de 20/10 acima permanece histórico; T014 já fechou o contrato técnico de pausa, mantendo decisões institucionais pendentes.

### [x] T014 — Fechar decisões e contratos da agenda 014

Dependência: T013. Cobre DOC-10.

1. Consolidar endpoints/payloads/códigos, incluindo contexto inicial, CSRF, recuperação e `410`, em todos os artefatos.
2. Definir pausa editorial versus bloqueio de API; preservar recuperação de tentativa incerta e impedir duplicação.
3. Definir estabilidade do intervalo/fuso escolhido e resposta quando oferta muda antes do registro; testar replay conceitualmente com snapshot imutável.
4. Registrar decisões institucionais de agenda, capacidade, fuso, contato, notificação, retenção e responsável operacional.
5. Consolidar stack/ADR, infraestrutura proposta, worker e ambiente de testes; propostas sem decisão ficam identificadas.
6. Atualizar critérios de concorrência, idempotência, falha de notificação e resultado verdadeiro ao usuário.
7. Separar tarefas liberadas das bloqueadas por instituição/infraestrutura, sem aprovar dependência por inferência.

Aceite: nenhuma divergência interna de API/horário/estado; decisões externas têm responsável e impacto; implementação dependente continua bloqueada quando necessário.

Verificação documental em 21/10/2026: criado [contrato da agenda](../specs/014-atendimento-agendado/contrato-agenda.md), reconciliados os sete artefatos 014 e preservados os originais em histórico pre-t014. Quatro endpoints com contexto/CSRF/recuperação/410, gate separado do estado editorial, snapshot imutável, replay conceitual R1–R6 e AG01–AG13 definidos. Descrição opcional do conteúdo incluída no contrato, com migração de tipos pendente. [ADR-004](decisoes/adr-004-stack-atendimento.md) criada como proposta; ADR-003 aceita preservada. IN01–IN08 registram papéis responsáveis a consultar, evidências e impactos, sem inventar aprovação nominal. Trabalho documental separado de schema final/ativação/infra/produção bloqueados. Checks em [verification.md](../specs/014-atendimento-agendado/verification.md). Nenhum código/teste executável, API ou infraestrutura alterado; T013 conteúdo continua parcial. Próxima tarefa: T015, observando dependências não encerradas.

### [x] T015 — Conferir navegação em todas as features

Dependência: T004/T011/T013. Cobre DOC-14.

1. Comparar exemplos com `contrato-navegacao.md`: provider, hooks, links, pathname/search/hash e 404.
2. Conferir rota 003, FAQ, resultado do diagnóstico, partes da Carta e query da etapa do tutorial.
3. Revisar cliques modificados, destinos externos, histórico, recarga, título, scroll e foco.
4. Atualizar snippets e tarefas divergentes, incluindo exemplos que perdem search ao navegar.
5. Distinguir rotas planejadas de rotas já registradas em código; registrar lacunas para implementação.

Aceite: nenhuma API concorrente de navegação nos documentos ativos; todos os destinos e retornos têm contrato.

Verificação documental concluída em 22/10/2026: reconciliados provider, hooks,
links e URL completa nas features 002, 003, 005, 011, 013 e 016; tarefas 002,
003 e 016 receberam referência ao contrato único e aos cenários NV01–NV12.
FAQ usa `#duvidas-frequentes`, com alias legado normalizado; resultado do
diagnóstico, retornos da Carta, etapa 4 e final do tutorial possuem destinos
explícitos. `Concluir Guia` retorna à home sem limpar Carta ou comprovar
publicação. O inventário diferencia 12 paths planejados de 11 registrados: a
rota 003, provider de URL completa, 404, foco/título/scroll, query do tutorial
e fallback SPA permanecem lacunas de implementação. T011 continua parcial por
conteúdo tipado, sem impedir o fechamento documental da navegação. Evidências e
limites em [verificação T015](verificacoes/t015-navegacao.md). Versões anteriores
dos artefatos tocados foram preservadas em `historico/*-pre-t015-*` (21–22/10).
Nenhum código, teste, build, browser ou servidor foi alterado/executado nesta
tarefa. Próxima tarefa: T016.

## Lote E — Referências, evidências e entrega

### [x] T016 — Conferir Figma e requisitos transversais da 016

Dependência: T008/T011/T013/T015. Cobre DOC-13.

1. Conferir mapa de páginas, variantes e componentes compartilhados com as specs.
2. Consultar referências pelos mecanismos disponíveis e registrar o que foi efetivamente inspecionado; acesso indisponível permanece pendência por tela.
3. Documentar adaptação da etapa 4 expandida, formulário real do frame em imagem, orientações e prévia compartilhada.
4. Definir estados de vazio, erro, revisão, falha, loading e conteúdo longo ausentes dos frames.
5. Atualizar matriz 016: foco, teclado, anúncios, contraste, reflow, zoom e alternativas à medição visual.

Aceite: cada tela possui referência e estados necessários ou pendência específica; link de Figma não é tratado como validação visual realizada.

Verificação documental concluída em 22/10/2026: mapa conciliado com as specs e
inventário por página/variante/componente registrado. Tentativas web nos nodes
`310:175`, `2024:269`, `564:980` e `425:201` falharam; não havia navegador
conectado nem MCP Figma. Todos os nodes continuam pendentes de inspeção visual,
sem transformar links em evidência. Plano/matriz 016 agora documentam etapa 4
ampliada, formulário HTML real, orientações, prévia compartilhada e estados de
loading, vazio, erro, revisão, falha e conteúdo longo. Foco, teclado, anúncios,
contraste, reflow, zoom/texto/espaçamento, toque e estados têm métodos próprios,
alternativos à mera medição visual. Correções de inventário: 006 usa três
tópicos/13 informações; frames já mapeados de resultado, organização, tutorial
e ajuda foram incorporados; 005/017 foram atualizadas. Evidências e pendências
em [verificação T016](verificacoes/t016-figma-acessibilidade.md). Originais
preservados em `historico/*-pre-t016-*`. Nenhum código, teste, build, servidor
ou auditoria assistiva foi alterado/executado. Próxima tarefa: T017.

### [x] T017 — Completar artefatos e baselines ausentes

Dependência: T002 e tarefas de correção pertinentes. Cobre DOC-11/DOC-12.

1. Reconfirmar inventário de faltantes no estado atual.
2. Criar/justificar validation e verification da 001–005, validation da 016 e implementation-plan da 001 conforme padrão definido.
3. Criar quickstarts necessários da 006–009 e 011 com pré-condições, dados sintéticos, passos e resultados esperados.
4. Preservar evidência de correções antigas e substituir listas de bloqueios obsoletos por baseline atual.
5. Atualizar inventários que afirmam ausência de modelo, testes ou conteúdo já existentes.
6. Garantir que nenhum comando/documento alega execução de testes futuros.

Aceite: cobertura documental completa segundo a convenção, com exceções justificadas e status atual verificável.

Verificação documental concluída em 22/10/2026: features 001–016 possuem 7/7
artefatos convencionados. Criados implementation-plan/validation/verification
da 001; validation/verification da 002–005; validation da 016; quickstarts da
006–009 e 011. Quickstarts 002–005 deixaram de exigir o script `npm run test`
inexistente e registram suites próprias ainda pendentes. A pasta 017 permanece
0/7 deliberadamente para T018. Baseline
corrente registra 18 conteúdos TypeScript, sete testes `.test.mjs`, seis módulos
da Carta e ausência de script `test`; números do snapshot T001 permanecem
históricos. Pareceres não aprovam placeholders; quickstarts distinguem comandos
previstos de execução observada. T011 segue parcial e T016 sem aceite visual/
assistivo. Inventário, arquivos e limites em
[verificação T017](verificacoes/t017-artefatos-baseline.md). Nenhum código,
teste, typecheck, build, servidor, Figma, ERS ou deploy foi alterado/executado.
Próxima tarefa: T018.

### [x] T018 — Estruturar a feature 017 e dependências de deploy

Dependência: T014/T015/T017. Cobre DOC-12.

1. Confirmar existência da pasta e escopo atual antes de criar artefatos.
2. Documentar hospedagem frontend, fallback SPA, URLs diretas, HTTPS, assets e variáveis públicas.
3. Documentar necessidades de backend da 014, proxy, banco, worker, segredos e ambiente sintético sem escolher fornecedor por inferência.
4. Separar deploy estático liberável de agenda operacional ainda dependente.
5. Criar spec/plan/tasks e demais artefatos aplicáveis, registrando decisões de infraestrutura pendentes.

Aceite: 017 deixa de ser referência sem plano; testes publicados e dependências têm destino. Esta tarefa não publica o produto.

Verificação documental concluída em 22/10/2026: confirmado que
`specs/017-deploy/` existia vazia; criados os sete artefatos convencionados da
017. O contrato separa frontend estático e agenda operacional, cobre build,
base pública, 12 URLs diretas, fallback SPA, 404 interna, HTTPS, assets, cache,
headers e variáveis públicas. API/proxy, banco, migrations, worker/outbox,
segredos, backup e ambiente sintético foram planejados sem selecionar provedor
ou aprovar a ADR-004. INF01–INF10 e IN01–IN08 mantêm as decisões externas
visíveis; o frontend poderá ser avaliado separadamente, com a agenda
indisponível/pausada até o gate DP17. Evidências e limites em
[verificação T018](verificacoes/t018-deploy.md). Conferidos links,
rastreabilidade, `git diff --check` e preservação da linha de base de `src/` e
`tests/`. Nenhum código, teste, typecheck, build, preview, servidor, migration,
recurso de nuvem ou deploy foi alterado/executado. Próxima tarefa: T019.

## Lote F — Fechamento

### [x] T019 — Reexecutar validações por feature

Dependência: T003–T018, respeitando bloqueios locais.

1. Confrontar spec/plan/tasks/implementation-plan/conteúdo de cada feature.
2. Atualizar rastreabilidade requisito → tarefa → teste previsto/evidência.
3. Conferir fontes oficiais e visuais realmente disponíveis; registrar limites de consulta.
4. Emitir relatório atual com problemas encerrados, pendências e prontidão documental.
5. Não exigir implementação funcional para marcar uma correção documental como concluída; manter os dois status separados.

Aceite: cada feature possui parecer atual e bloqueios delimitados, sem reaproveitar automaticamente aprovação histórica.

Verificação documental concluída em 22/10/2026: os sete artefatos, contratos,
conteúdos e evidências existentes das features 001–017 foram confrontados. Cada
`validation.md` recebeu um parecer T019 sem apagar registros anteriores; a
rastreabilidade requisito/critério → tarefa → teste previsto/evidência foi
consolidada. Confirmados 7/7 artefatos por feature, 12 rotas planejadas contra
11 registradas, sete arquivos de teste sem script agregado e a divergência
ativa da etapa 4 da 011. Fontes Planalto, Paraíba Digital, W3C e Vite foram
consultadas. O Figma respondeu metadados para 26/26 nodes ativos, comprovando
disponibilidade/identidade, não aceite visual. Pendências prioritárias: paráfrase
legal 004, MC-02–MC-08 da 007, aprovação editorial 008, migração de conteúdo
011 e decisões IN/INF da agenda/deploy. Evidências, matriz e limites em
[verificação T019](verificacoes/t019-validacoes-features.md). Links locais,
`git diff --check` e preservação do baseline de `src/`/`tests/` foram
conferidos. Nenhum código, teste, typecheck, build, browser, deploy ou operação
real foi alterado/executado. Próxima tarefa: T020.

### [x] T020 — Executar auditoria cruzada final

Dependência: T019. Cobre AC01–AC13.

1. Buscar paths v2, contagens antigas, seis botões/dez blocos da 012, mailto ativo e contratos divergentes de navegação.
2. Conferir campos, condições e valores de ponta a ponta: 006 → 007 → 008 → 009/010 → 011/012.
3. Conferir 013 → entrada compartilhada → 014/015, acesso direto e estados de canais.
4. Conferir links locais, IDs, matrizes e `git diff --check`.
5. Para conteúdo TypeScript alterado, executar checks pertinentes e registrar eventuais incompatibilidades com código ainda provisório.
6. Revisar todos os AC da spec e registrar evidência ou pendência concreta.

Aceite: nenhum conflito documental crítico ativo nas áreas liberadas; os restantes têm dono, impacto e tarefa de resolução.

Verificação documental concluída em 22/10/2026: buscas de regressão não
encontraram paths v2, cardinalidades antigas, restrição 10/6, `mailto` ou API
de navegação concorrente como instrução normativa ativa. As matrizes 007, 009 e
012 foram comparadas automaticamente: 25/25/25 entradas, zero divergências de
ID/path/condição e 13 campos copiáveis/12 escolhas na transferência. O CSV
mantém 22 registros de dados. A cadeia 006–012 e o fluxo 013–015 foram
conferidos; os 22 testes direcionados de navegação, clipboard e apresentação
dos canais passaram, assim como `npm run typecheck`. Permanecem delimitados o
conteúdo 011 em 10/6, 11 rotas implementadas contra 12 contratadas, decisões
MC/editoriais, interface de cópia da 015, dependências da agenda/deploy e revisão
legal da 004. Todos têm impacto e destino registrados. AC01–AC13 foram
revisados; AC14 permanece reservado à T021. Evidências completas em
[verificação T020](verificacoes/t020-auditoria-cruzada-final.md). Links locais,
baseline de `src`/`tests` e `git diff --check` conferidos. Nenhum código,
conteúdo TypeScript ou teste foi alterado pela T020. Próxima tarefa: T021.

### [x] T021 — Publicar o roteiro de implementação por dependência

Dependência: T020. Cobre AC14.

1. Atualizar este documento com estado final e arquivos de evidência.
2. Classificar cada feature como pronta documentalmente, pronta com dependência explícita ou bloqueada por decisão.
3. Definir lotes de implementação: fundação/navegação; páginas/diagnóstico; provider/formulário; regras/projeções; tutorial/cópia; ajuda; agenda.
4. Incorporar verificação visual e acessibilidade em cada lote, com deploy preparado para testes publicados.
5. Indicar a primeira tarefa de código liberada e o comando interno correspondente; não iniciar implementação nesta tarefa.

Aceite: roteiro acionável com dependências, checks e bloqueios locais; encerramento documental não é apresentado como produto concluído.

Verificação documental concluída em 23/10/2026: publicado o
[roteiro de implementação](roteiro-implementacao.md), classificando as features
001–017 e separando sete gates locais de sete lotes: fundação/navegação;
páginas/diagnóstico; provider/formulário; regras/projeções; tutorial/cópia;
ajuda; agenda. A 016 acompanha todos os lotes e a 017 distingue preparação,
ambiente não produtivo e agenda operacional. AC14 foi atendido com ordem,
bloqueios, checks e liberação incremental explícitos. A primeira tarefa de
código liberada é 002/T007, pelo comando futuro
`/spec:implementar 002-home-e-navegacao`; ele não foi executado. Evidências e
limites em [verificação T021](verificacoes/t021-roteiro-implementacao.md).
Links locais, referências, baseline de `src`/`tests` e `git diff --check` foram
conferidos. Nenhum código, conteúdo TypeScript, teste, build, navegador, Figma,
deploy ou infraestrutura foi alterado/executado nesta tarefa.

## Registro de execução

### Baseline T001 — 19/10/2026

> **Snapshot histórico, não inventário corrente.** As contagens e faltantes
> abaixo registram o estado observado em 19/10 e foram preservados como
> evidência. O baseline atual após as correções está na
> [verificação T017](verificacoes/t017-artefatos-baseline.md): 001–016 com 7/7,
> 18 conteúdos TypeScript e sete testes; 017 permanece 0/7 para a T018.

Base: HEAD `7948d35`, acrescido das alterações locais. No início desta execução havia seis documentos modificados da 008; `docs/spec.md`, `docs/plan.md`, `docs/tasks.md` e `prompts.md` estavam não rastreados. Essas alterações não são um baseline commitado. `prompts.md` é alheio à tarefa e foi preservado. Nenhum `AGENTS.md` foi localizado pela busca no repositório.

#### Inventário confirmado

| Área | Estado observado | Interpretação |
| --- | --- | --- |
| Features | Pastas 001–017 presentes; 001–016 possuem spec, plan e tasks. | A afirmação anterior de que a pasta 017 não existia estava incorreta; ela existe sem os sete artefatos esperados. |
| 001 | Faltam implementation-plan, validation e verification. | T002 decide aplicabilidade; T017 cria ou justifica dispensa. |
| 002–005 | Faltam validation e verification. | Ausência de relatório não comprova ausência de validação anterior; falta evidência atual no formato inventariado. |
| 006–009 e 011 | Falta quickstart. | Roteiro reproduzível a criar conforme convenção da T002. |
| 010 e 012–015 | Sete artefatos presentes. | Presença não equivale a coerência ou aceite funcional. |
| 016 | Falta validation; possui accessibility-matrix. | A matriz não substitui automaticamente um parecer atual. |
| Conteúdo | 17 arquivos TypeScript em `src/content`: páginas, diagnóstico, fluxo, tutorial, ajuda e fontes de suporte. | Conteúdo versionado existe; precisa da reconciliação prevista nos lotes seguintes. |
| Carta | Types, catalogs, schema, storage, validation e CSV em `src/features/carta`. | V3 executável já existe; provider/interface integrada não são comprovados pela existência desses helpers. |
| Outros domínios | Tipos do diagnóstico e tipos/helper de tentativa de atendimento em `src/features`. | Entrega parcial, sem evidência de agenda operacional por esses arquivos. |
| Contratos compartilhados | Arquitetura, fundação técnica, decisões técnicas, contrato de navegação, mapa Figma e ADRs 001–003. | Fontes presentes; decisão de stack operacional da 014 continua dependente de consolidação. |
| Testes | Seis arquivos: `carta-model.test.mjs`, `csv.test.mjs`, `clipboard.test.mjs`, `navigation.test.mjs`, `mailto.test.mjs`, `atendimento.attempt.test.mjs`. | Há testes locais; não foram executados nesta tarefa. Testes do helper mailto não autorizam restaurar essa ação na 015. |
| Scripts | `package.json`: dev, build, preview e typecheck; sem script test. | Ausência de script test não significa ausência de arquivos de teste. |
| Navegação/interface | `src/app/App.tsx` mantém pathname local; páginas e rotas existem, mas os contratos compartilhados completos ainda precisam de integração. | Distinguir falta de implementação da correção documental de API já realizada. |

#### Classificação e destino dos achados

Classes: **conflito ativo** = instruções incompatíveis; **decisão de produto** = escolha ainda aberta; **dependência externa** = fonte/operação necessária; **implementação não entregue** = contrato sem execução integrada; **histórico resolvido** = correção já registrada, sem reabertura automática.

| ID | Classificação atual | Evidência local confirmada | Encaminhamento e responsável |
| --- | --- | --- | --- |
| DOC-01 | Conflito ativo | `007/plan.md` ainda propõe `{ version: 2, carta }`; modelo central e `carta.types.ts` usam v3; schema lista dez paths gerais. | T003/T004; execução técnica documental, decisões de produto pelo usuário. |
| DOC-02 | Conflito ativo + implementação não entregue | Specs e planos de 009–012 conservam paths `identificacao`, `requisitos` e campos removidos, com notas de precedência v3. Essas notas não tornam snippets reutilizáveis. | T003/T008–T011; matriz central e consumidores. |
| DOC-03 | Conflito ativo | `010/spec.md` exige 17 registros; contagem das entradas de `carta.csv.ts` confirma 22 dados mais cabeçalho. | T009; definir matriz oficial, sem homologar helper apenas por existir. |
| DOC-04 | Histórico resolvido em 27/10/2026 | 012 e conteúdo do tutorial adotam cinco grupos, 25 definições, 13 textos copiáveis e 12 escolhas; lista fixa e `copyLabel` removidos. | T010/T011 concluídas no escopo documental/conteúdo; implementação e aceite permanecem locais. |
| DOC-05 | Conflito ativo; limite decidido | Modelo central da 007 descreve tokens totais; conteúdo diz palavras significativas e 008 já exclui catálogo de artigos/preposições. | T005; contagem única com dois escopos. V008-02 não deve ser reaberta. |
| DOC-06 | Decisão de produto + implementação não entregue | `008/validation.md` mantém V008-01 e V008-03–05 pendentes; catálogo proposto, mensagens e matriz campo × regra ainda incompletos. | T007; usuário aprova conteúdo; implementação posterior verifica comportamento. |
| DOC-07 | Decisão de produto + conflito de orientação | `organizar-informacoes.ts` contém recorrência e exemplo de progresso 2/13; modelo central exclui recorrência do v3, permitindo orientação complementar. | T006; recorrência não é defeito por si só: esclarecer destino e instrução com o usuário. |
| DOC-08 | Conflito ativo com precedência já definida | `015/spec.md` determina copiar e-mail, mas `015/tasks.md` T009 ainda manda construir anchor mailto. | T012; limpar instruções superadas, preservar histórico do helper. |
| DOC-09 | Decisão de produto/operacional + implementação não entregue | `support/canais.ts` define e-mail ativo e atendimento pendente; fontes únicas já existem. Transições da página compartilhada e pausa precisam de fechamento. | T013/T014; usuário e equipe responsável pelo atendimento, responsável nominal ainda não identificado. |
| DOC-10 | Dependência externa + decisões abertas; parte histórica resolvida | `014/verification.md` registra V014-02 alinhada; plan/tasks já incluem contexto/CSRF e 410. Permanecem payload/classificação final, V014-01 (pausa) e V014-03 (intervalo/fuso). | T014; não tratar inclusão de contexto/410 como ausente. Operação depende da equipe institucional, sem nome registrado. |
| DOC-11 | Conflito de status + histórico resolvido | `009/verification.md` registra correções V009-01–03; `012/verification.md` encerra documentalmente V012-01–04, embora validações anteriores ainda listem os achados. | T002/T017/T019; preservar evidência antiga e emitir baseline novo. |
| DOC-12 | Ausência de artefatos; aplicabilidade a decidir | Inventário acima, `specs/README.md` e pasta 017 existente sem documentos esperados. | T002/T017/T018; processo documental e decisões de deploy, sem presumir bloqueio universal. |
| DOC-13 | Dependência externa + implementação visual não verificada | Mapa Figma contém nodes; relatórios registram consulta detalhada/aceite visual pendentes. Nesta tarefa nenhuma consulta Figma ou ERS foi realizada. | T016/T019; registrar fontes efetivamente acessadas e pendências por tela. |
| DOC-14 | Conflito em exemplo antigo + implementação não entregue | Contrato de navegação já está consolidado; snippet de `002/implementation-plan.md` concatena pathname/hash e omite search. App atual não entrega toda a API planejada. | T015; conciliar exemplos e registrar implementação futura, sem reabrir escolha da API. |

#### Correções da interpretação da auditoria

- A pasta `specs/017-deploy` existe. A lacuna é de documentos; T018 deve partir desse estado.
- Contexto/CSRF e código 410 já constam no plano e nas tarefas da 014. T014 verifica detalhes restantes, não repete a inclusão como se nada tivesse sido corrigido.
- V009-01–03 e V012-01–04 têm encerramento documental registrado. Atualizar para v3 e para a expansão da 012 é trabalho novo, distinto de reabrir esses achados históricos.
- A presença de recorrência na 006 é admitida como orientação complementar pelo modelo central. A pendência é explicitar seu uso e conferir a experiência, não adicionar um campo automaticamente.
- Há seis arquivos de testes, embora `package.json` não tenha script test. Esta rodada não certifica seus resultados.

#### Evidência e limites da T001

Executados inventário por `rg --files`, leitura de contratos/trechos citados, `git status --short`, identificação de HEAD e checagem de existência dos sete artefatos por pasta via Node. A contagem do CSV foi conferida diretamente nas entradas do helper. A classificação cobre os 14 achados e os vincula às tarefas futuras. A verificação final inclui `git diff --check` e conferência dos estados T001–T021.

Somente este arquivo foi editado nesta execução. Nenhuma correção dos contratos, conteúdo, código ou documentos das features foi antecipada. Nenhum teste funcional, build, inspeção visual ou homologação institucional é declarado como executado. Pendências classificadas seguem para seus lotes; não impedem concluir o inventário T001.

### Acompanhamento

| Tarefa | Estado | Data | Arquivos/evidência | Pendência ou próxima ação |
| --- | --- | --- | --- | --- |
| T001 | Concluída documentalmente | 19/10/2026 | Baseline e classificação DOC-01–DOC-14 neste arquivo | Executar T002 |
| T002 | Concluída documentalmente | 19/10/2026 | Convenção em specs/README.md; constitution e guia de implementation-plan alinhados; aplicação ao inventário acima | Executar T003 |
| T003 | Concluída documentalmente | 19/10/2026 | Matriz canônica v3 e referência no modelo central; MC-01–MC-12 registradas | Executar T004 |
| T004 | Concluída documentalmente | 19/10/2026 | Quatro artefatos 007 reconciliados, histórico preservado e matriz atualizada | Executar T005; decisões abertas continuam identificadas |
| T005 | Concluída documentalmente | 19/10/2026 | Contrato único 007/008, 13 fixtures conferidas e MC-01 resolvida no plano documental | Executar T006; implementar contagem posteriormente |
| T006 | Concluída documentalmente | 19/10/2026 | Mapa 13 orientações/24 campos, quatro artefatos reconciliados e contrato de progresso | Executar T007; aplicar conteúdo em F006-03 posteriormente |
| T007 | Concluída documentalmente | 19/10/2026 | Contrato editorial completo, 25 campos, 17 mensagens e 18 cenários previstos; MC-12 resolvida documentalmente | Executar T008; aprovações editoriais e implementação seguem pendentes |
| T008 | Concluída documentalmente | 19/10/2026 | Projeção v3 com 25 campos, 21 critérios, 18 cenários e componente compartilhado documentado | Executar T009; implementação/aceites continuam pendentes |
| T009 | Concluída documentalmente | 19/10/2026 | Matriz CSV v3 de 22 dados/25 campos, pipeline/snapshot e 17 cenários documentados | Executar T010; segurança e aceite integrado seguem pendentes |
| T010 | Concluída documentalmente | 20/10/2026 | Matriz 012 de 25 campos, 13 abertos/12 escolhas, clipboard e testes previstos reconciliados | Executar T011 para sincronizar tutorial/conteúdo/mapa |
| T011 | Concluída — documentação e conteúdo | 27/10/2026 | Contrato v3 e conteúdo sincronizados em 25/13/12; exemplos removidos; typecheck/build aprovados | Implementar composição 011/012, obter fontes/assets e executar testes/aceites |
| T012 | Concluída documentalmente | 20/10/2026 | Sete documentos 015 reconciliados, histórico preservado, referências 013/016 e matriz de cópia atualizadas | Executar T013; implementação e testes reais da 015 pendentes |
| T013 | Concluída — documentação e conteúdo | 21/10/2026 | Resolvedor único, conteúdo/consumidores migrados, 11 novos testes; typecheck/build e suíte 36/36 | Implementação visual/calendário/clipboard e API continuam nas features; IN01–IN08 não aprovadas |
| T014 | Concluída documentalmente | 21/10/2026 | Contrato da agenda, sete artefatos, ADR proposta, IN01–IN08 e replay conceitual verificados | Obter decisões externas antes da implementação dependente; seguir T015 documental |
| T015 | Concluída documentalmente | 22/10/2026 | Contrato único de navegação e registro `verificacoes/t015-navegacao.md` | Implementação permanece futura |
| T016 | Concluída documentalmente | 22/10/2026 | Mapa/estados/matriz e registro `verificacoes/t016-figma-acessibilidade.md` | Inspeção Figma e auditorias reais pendentes |
| T017 | Concluída documentalmente | 22/10/2026 | 001–016 com 7/7 e registro `verificacoes/t017-artefatos-baseline.md` | Baselines não substituem implementação |
| T018 | Concluída documentalmente | 22/10/2026 | 017 com 7/7 e registro `verificacoes/t018-deploy.md` | INF01–INF10, IN01–IN08 e implementação pendentes; executar T019 |
| T019 | Concluída documentalmente | 22/10/2026 | Parecer atual 001–017 e registro `verificacoes/t019-validacoes-features.md` | Corrigir pendências delimitadas; executar T020 |
| T020 | Concluída documentalmente | 22/10/2026 | Auditoria AC01–AC13 e registro `verificacoes/t020-auditoria-cruzada-final.md`; 22 testes direcionados e typecheck aprovados | Incorporar pendências delimitadas ao roteiro T021 |
| T021 | Concluída documentalmente | 23/10/2026 | Roteiro por dependência e registro `verificacoes/t021-roteiro-implementacao.md`; AC14 atendido | Criar checkpoint documental; depois iniciar 002/T007 mediante pedido de implementação |
