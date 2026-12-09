# Plano de implementação: Suporte por e-mail

> **Estado em 09/12/2026:** página, controle neutro de clipboard, coordenação
> de tentativas e estilos estão implementados. A matriz EM01–EM12 ainda não foi
> executada. Os itens abaixo que descrevem arquivos futuros são plano original,
> não estado atual; consultar [verification](verification.md).

> **Atualização 04/11/2026:** a 015 reutiliza a captura compartilhada `425:201`,
> documentada em `docs/design-system/referencias-locais/015-suporte-email/`.
> Usar o pacote local e `src/assets/ajuda/mail.svg`; não depender de Figma Make
> remoto para implementar a composição.

Reconciliado em 20/10/2026 — T012 documental. [Spec](spec.md), [plan](plan.md),
[tasks](tasks.md), [quickstart](quickstart.md).
Código-base anterior preservado no [histórico](historico/2026-10-20-pre-t012-implementation-plan.md);
não usar seus controles de abertura de aplicativo ou geração de mensagem.

## Contratos ativos

Fonte: supportContacts.gesed.email. Estado: supportChannels["suporte-email"].
Destino: supportDestinations. Copy: emailSupportContent.copyAction.
Card compartilhado: helpChannelsContent com kind copy-email.
Ambos devem usar mesma ação/controlador; não inferir outro destinatário
de URL, DOM, storage ou dados da Carta.

Rótulo Copie o e-mail; sucesso E-mail copiado!; falha Não foi possível copiar.
Selecione o endereço e copie manualmente. Preservar exatamente os textos do
conteúdo existente, sem string divergente no JSX.
copyAction.value e contact.address derivam da fonte única.
action:null existente não autoriza preencher link de contato alternativo.

Página atual renderiza título, endereço e eventual action, mas não
copyAction: conteúdo pronto não significa interação entregue.
copiarTexto já existe e retorna success ou failed com unavailable/write-failed.
Reusar esse utilitário, sem recriar API de envio ou dependência da feature Carta.
O helper mailto é legado fora desta interface; não importá-lo na composição.

## Controlador e concorrência previstos

- Botão type=button, guarda síncrona antes de disparar copiarTexto(endereço).
  Sem operação em montagem/efeito, leitura de clipboard ou fallback oculto.
- Identidade estável por contato GESED; revisão monotônica por endereço/estado,
  requestId e geração de montagem distinguem tentativas, inclusive A/B/A.
- Coordenador neutro em memória acima dos pontos de montagem/rotas conserva
  trava de uma operação pendente do mesmo contato, inclusive nos cards
  compartilhados 014/015; não reter histórico nem usar storage.
- Não remover a trava ao mudar endereço/estado ou sair da rota: promessa pode
  continuar. Liberar ao concluir; somente tentativa/revisão/montagem atuais
  e canal ativo recebem feedback. Uma instância não deve anunciar sucesso
  herdado de outra. Nunca escrever automaticamente ao remontar.
- Copied por 5 s; failed até nova tentativa/mudança; pending por 10 s mostra
  demora/manual sem cancelar escrita. Timers de UI limpos ao desmontar.
  Se promessa não terminar, manual e navegação continuam disponíveis.
- Mudança para não ativo invalida feedback, suspende nova ação e não altera
  clipboard. Referência em não ativo segue o contrato T013, sem incentivo de contato.
- API ausente/erro/negação/rejeição inesperada produzem falha verdadeira.
  Catch/finally defensivos; retorno tardio não altera contato novo.
- Foco fica no botão; status local curto com anúncio acessível, sem copiar
  endereço inteiro para mensagem de status. Não prometer exclusão entre abas,
  cancelamento por reload ou ordenação de escritas externas.

Proposta técnica futura, não hook já entregue. Reuso de controlador neutro
com 012 só se contratos forem compatíveis; não importar useFieldCopy da Carta.
Não expandir modelo da Carta para guardar contato/operação.

## Composição e arquivos futuros

| Arquivo/área | Trabalho |
| --- | --- |
| src/content/support/contatos.ts | Consumir fonte existente; não duplicar endereço |
| src/content/support/canais.ts | Consumir estado/destinos; política transversal na T013 |
| src/content/ajuda/suporte-email.ts e canais.ts | Consumir instruções/copy; completar mensagens auxiliares sem segunda configuração |
| src/pages/SuporteEmailPage.tsx / card compartilhado | Substituir placeholder, uma ação de cópia, endereço selecionável e retornos |
| src/lib/clipboard.ts | Reusar utilitário; alterar apenas se houver necessidade demonstrada |
| Controlador neutro e coordenador de cópia | Implementar contrato de tentativas; sem dependência da Carta |
| Estilos/tokens/shell | Inter, reflow, foco, breadcrumb e status local |
| Testes de componente/integração | Matriz abaixo, sem rede/envio real |

A referência visual é a captura compartilhada `425:201` no pacote local da 015,
documentada no [mapa](../../docs/design-system/mapa-figma-telas.md). Figma e Make
permanecem somente como proveniência histórica.
FAQ 169:495 não substitui esse frame. Layout deve acomodar copy atual,
endereço longo e estados de cópia, sem reprodução de texto antigo do desenho.

No ativo, endereço integral em texto selecionável/controle readOnly rotulado,
nunca disabled para seleção, sem espaços/quebras artificiais no payload.
Sem cortar com ellipsis. Validar seleção teclado/toque e quebra visual.
Um shell/main/h1 e sem CTA duplicado. Entradas compartilhadas, alternativas
não ativas e ambos os canais indisponíveis seguem as decisões do contrato T013. Nenhuma falha de backend da agenda remove contato ativo.

## Matriz de verificação futura

| ID | Cenário | Esperado / critérios |
| --- | --- | --- |
| EM01 | Ajuda/014/URL direta/recarga | Acesso livre e destinos explícitos; CA01/10 |
| EM02 | Fonte de contato alterada em fixture | Endereço e payload iguais em página/card, sem literal duplicado; CA02/09 |
| EM03 | Montagem e gesto explícito | Nenhuma escrita automática; um botão Copie o e-mail; só endereço, sem abrir aplicativo; CA03/08 |
| EM04 | Success/failed/API ausente/rejeição | Mensagens exatas e sucesso só após resolução; manual sempre disponível no ativo; CA04/05 |
| EM05 | Duplo clique/mesmo contato em dois pontos | Uma operação por identidade, guarda imediata; CA05 |
| EM06 | Troca de contato A/B/A ou estado durante pending | Sem feedback obsoleto nem nova escrita; trava até resolução; CA05/09/12 |
| EM07 | Sair/remontar e timers 5 s/10 s | Cleanup da UI, trava pendente preservada, demora não cancela; CA05 |
| EM08 | Carta preenchida, navegação e storage bloqueado | Preservar sessão, sem ler/transmitir Carta no suporte; CA07/10 |
| EM09 | Copy, segurança e rede | Sem coleta/anexos/rascunho/envio/protocolo; endereço não vai a endpoint; CA06/08/13 |
| EM10 | Estado compartilhado ativo/pendente/pausado | Não duplicar configuração; não ativo suspende ação; apresentação final segue contrato T013; CA12 |
| EM11 | Teclado/leitor/toque/zoom/endereço longo | Foco, status e seleção integral; sem corte/overflow; CA11 |
| EM12 | Comparar 425:201 e consumidores | Dois cards no layout compartilhado, um fluxo de cópia, conteúdo prevalece; CA02/13 |

Matriz é plano, não resultado. Não usar testes do helper legado como aceite
desta interface. Após implementação executar suíte, typecheck e build; registrar
browser/OS/assistivo, versões, resultado e reteste. Usar ambientes controlados e
fixtures sintéticas; não enviar e-mail ou alterar clipboard real automaticamente.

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
