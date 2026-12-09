# Plano: Suporte por e-mail

> **Estado em 09/12/2026:** interface da página e cópia implementadas em
> `SuporteEmailPage`/`EmailCopyControl`; a cópia é compartilhada com o card da
> 014. Ver [verification](verification.md) para os limites de validação.

20/10/2026 — T012 documental. Base: [spec RF01–RF07/CA01–CA13](spec.md),
[plano detalhado](implementation-plan.md), [tarefas](tasks.md).
Contrato único: exibir endereço da GESED e oferecer Copie o e-mail.
Versão anterior isolada no [histórico](historico/2026-10-20-pre-t012-plan.md).

## Propriedade e inventário

| Fonte existente | Responsabilidade |
| --- | --- |
| src/content/support/contatos.ts | supportContacts.gesed: ID/equipe/endereço e referência editorial |
| src/content/support/canais.ts | supportChannels: estado/aviso; supportDestinations: destinos |
| src/content/ajuda/suporte-email.ts | emailSupportContent: texto, instrução e mensagens de cópia |
| src/content/ajuda/canais.ts | helpChannelsContent: card copy-email derivado da mesma fonte |
| src/lib/clipboard.ts | copiarTexto, resultado success/failed; neutro e existente |
| src/pages/SuporteEmailPage.tsx | Renderiza contato/estado, mas ainda não renderiza copyAction nem feedback de cópia |
| src/lib/mailto.ts e tests/mailto.test.mjs | Legado preservado, fora da interface e do aceite atual |

Não recriar fontes já existentes nem usar src/content/pages/suporte-email.ts.
Contato ativo para exibição/cópia, não promessa de resposta operacional.
O contrato T013 define apresentação não ativa e transições dos consumidores;
T012 não altera estados/configuração TypeScript nem agenda.

## Implementação futura

1. Confirmar inventário, ERS e consulta Design/Make 425:201; registrar
   composição compartilhada e revisão de textos sem inventar homologação.
2. Consumir contato/estado/destino únicos e copyAction existente. Completar
   conteúdo auxiliar de pending/demora/retornos na implementação.
3. Substituir placeholder por composição dos cards e orientações, sem criar
   botão de envio, assunto predefinido ou abertura de aplicativo.
4. Reusar copiarTexto; implementar controlador de tentativa/identidade,
   trava, feedback e cleanup conforme plano detalhado.
5. Integrar links compartilhados sem ler Carta, criar backend ou persistência.
6. Executar matriz EM01–EM12 e checks após implementar; registrar evidências.

## Estados de cópia

idle → pending por gesto. Success → copied; failed/rejeição → failed.
Feedback copied dura 5 s; pending a partir de 10 s oferece aviso de demora e
manual, sem cancelar promessa ou liberar trava. Failed permanece até nova
tentativa/mudança. Contato/estado alterado invalida retorno antigo (inclusive
A/B/A); desmontagem limpa timers e ignora retorno para UI desmontada.
Coordenar tentativas por identidade de contato nos pontos compartilhados,
sem importar estado da Carta; detalhamento no implementation-plan.

No canal ativo, endereço sempre selecionável. Copiar não prova envio ou
conteúdo permanente do clipboard. Falha não pausa canal nem aciona rede.
Pendências de apresentação não ativa não autorizam instrução manual de
contato ativo em estado pausado; aplicar contrato compartilhado da T013.

## Navegação, visual e privacidade

Manter /ajuda/suporte-email, links explícitos de ajuda/formulário e alternativa
de atendimento coerente com estado. Usar contrato de navegação compartilhado,
sem history.back como único caminho nem limpeza de sessão.
A página não acessa hooks/storage da Carta/diagnóstico.

Layout 425:201 adapta-se ao conteúdo, Inter/tokens e ordem DOM coerente.
Endereço longo inteiro, seleção acessível, feedback junto do botão,
sem deslocar foco ou duplicar live regions. Imagens não são requisito para
entender a ação. Não adicionar provedor de e-mail específico ou formulário.

## Verificação

[Quickstart](quickstart.md) e matriz EM01–EM12 no plano detalhado cobrem
CA01–CA13. Usar mocks para escrita e fixtures sintéticas; gesto real somente
em ambiente controlado, sem enviar mensagem institucional.
Chrome/Edge/Firefox/Safari, mobile/teclado/leitores, 320–1440 px, texto 200%
e zoom 400%; registrar versões/ausências, defeitos e retestes.
Typecheck/build/suíte são verificações futuras, não executadas nesta T012.

## Integração compartilhada — T013, 20/10/2026

Aplicar o [contrato de canais](../../docs/arquitetura/contrato-canais-ajuda.md)
como definição única de estado/endereço/destino, apresentação, transições e
migração editorial. E-mail ativo: Copie o e-mail e alternativa manual. Pendente/pausado: aviso,
endereço de referência selecionável, sem botão ou instrução incentivando contato.
Ambos os canais indisponíveis: orientações e retornos, sem ação operacional.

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
