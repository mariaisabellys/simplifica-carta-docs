# Plan: Fluxo de ajuda

> **Estado — 09/12/2026:** T007–T011 implementadas parcialmente no código:
> AjudaPage usa FAQ extraída, breadcrumb, encaminhamento compartilhado,
> retorno fixo, âncora com foco/rolagem e navegação interna sem recarregar a
> aplicação. A seção de canal continua sendo apenas um CTA; cards são das
> features 014/015. Aceite e checks pendentes estão em `verification.md`.

> **Integracao atualizada em 16 de outubro de 2026:** a FAQ `169:495` encaminha
> para a escolha de canais `425:201`, compartilhada por 014 e 015.

## Objetivo e status

Substituir o placeholder de `/ajuda` por entrada de orientacao com FAQ,
escolha de atendimento agendado ou suporte por e-mail e retorno ao formulario.
Reutilizar shell/navegacao, preservar Carta e manter consulta independente
de preenchimento, backend ou leitura de dados da sessao.

Este plano orienta a implementação da entrada de ajuda. Ela não implementa
agenda, coleta de solicitações ou envio de e-mail.

> Atualizacao editorial de 2026-10-07: a fonte oficial e
> `src/content/pages/ajuda.ts`, com quatro perguntas e uma secao de apoio para
> a 014. Propostas anteriores de sete assuntos, titulo `Preciso de ajuda` e dois
> cards de canal estao substituidas e nao devem orientar a implementacao.

## Fontes e limites

- Spec 013; specs 014/015/016 e contratos de 006–012.
- Plano de implementacao da 002, especialmente `/ajuda#duvidas-frequentes`.
- Documentos locais de produto, arquitetura, processo e referencias visuais
  consultados durante a criacao da spec.
- AjudaPage implementada; páginas dos canais (014 placeholder e 015 parcial),
  rotas, AppShell, App e ButtonLink
  e estilos atuais.

Não houve consulta remota ao Figma, leitura do PDF do ERS ou verificação de
canal operacional. A composição usa a referência visual local; a copy ainda
requer validação institucional. Nenhuma mensagem/solicitação foi enviada.

## Estado atual

- Rota `/ajuda` existe, specId 013, layout support e node `169:495`.
- AjudaPage usa FAQ de quatro itens em `FaqSection`, chamada de apoio e retorno
  explícito ao formulário.
- `/ajuda#duvidas-frequentes` foca e posiciona a FAQ; verificar direto, recarga
  e histórico em navegador ainda está pendente.
- Rotas `/ajuda/atendimento-agendado` e `/ajuda/suporte-email` sao placeholders.
- Shell possui navegação SPA para links internos, Breadcrumb e FAQ reutilizados;
  sua integração foi ampliada nesta implementação e aguarda verificação manual.
- Não há framework de testes de interface configurado.
- Specs 014–016 agora existem; nota de ausencia na spec 013 e historica e nao
  comprova implementacao dos canais.

## Abordagem tecnica

### 1. Integracao com rota e shell

Manter rota existente sem router paralelo. Reutilizar links internos da 002
com href real, suporte a modificadores/nova aba, historico e foco. Nao usar
link com reload como caminho principal quando Carta existir apenas em memoria.

Breadcrumb: Inicio > Preciso de ajuda, com pagina atual identificada.
Pagina renderiza conteudo proprio, sem main, header ou footer duplicados.
Titulo visivel com acentuacao e titulo de documento administrado pelo shell.

Implementar destino `id="duvidas-frequentes"` na secao de FAQ, com foco
programatico quando o contrato da 002 exigir, scroll-margin para header sticky
e hash funcionando por link, acesso direto, recarga e voltar/avancar. Nao criar
handler global concorrente para hash se ja existir no shell.

### 2. Conteúdo versionado e composição

Consumir helpPageContent em src/content/pages/ajuda.ts, preservando as quatro
perguntas existentes e as âncoras da FAQ/apoio. Não recriar perguntas candidatas
ou dois cards na FAQ. O título/CTA/aviso de apoio usa o resolvedor do
[contrato compartilhado de canais](../../docs/arquitetura/contrato-canais-ajuda.md).

FAQ expansiva pode usar details/summary com múltiplas respostas abertas,
operação por teclado e foco previsível. Abrir resposta não exige Carta/login.
A entrada de dois canais pertence ao layout 425:201 nas rotas 014/015.

### 3. Fontes e ações compartilhadas

Estado/aviso e destinos derivam de supportChannels/supportDestinations;
endereço de supportContacts. Os objetos existem; estado atual é atendimento
pendente/e-mail ativo. Não confundir status editorial com agenda vazia,
falha de rede ou entrega funcional.

### 4. Estados e transições

Aplicar integralmente o [contrato compartilhado de canais](../../docs/arquitetura/contrato-canais-ajuda.md), incluindo nove combinações,
configuração inválida, acesso direto e ambos indisponíveis. Na FAQ: CTA neutro
leva à entrada 014; na própria 014: botão abre calendário interno, nunca link
para si mesma; na 015: atendimento navega à entrada 014 e e-mail copia localmente.
Em não ativo, sem ação operacional; e-mail de referência pode ser selecionável
sem instrução incentivando contato. Não alterar estado por falha de API.
Pausa durante tentativa não apaga payload/chave/resultado; sem nova solicitação,
recuperação/replay e regra de API serão fechados pela T014 global.

### 5. Continuidade e privacidade

AjudaPage nao importa hooks/storage da Carta ou diagnostico, nao recebe seus
valores como props e nao gera URLs/mensagens predefinidas com dados da sessao.
A preservacao decorre do provider e navegacao da 007/002 acima das rotas.

Usar acao fixa `Ir para o formulário da Carta` para `/formulario-carta`,
comportando inicio/retomada sem ler Carta para decidir label. Voltar/avancar
continuam normais; acesso direto tem destinos explicitos sem history.back
como unico retorno.

Nenhum formulario de duvida, anexos, envio, leitura de clipboard, coleta ou
persistencia de estado FAQ. Expandir resposta e navegar nao cria solicitacao.
Nao duplicar endereco institucional na 013; se visual exigir contato, importar
fonte compartilhada validada da 015 sem dependencia da UI de suporte.

## Arquivos provaveis

| Arquivo | Intervencao |
| --- | --- |
| `src/pages/AjudaPage.tsx` | Compor introdução, FAQ, CTA e retorno |
| `src/content/pages/ajuda.ts` | Conteúdo versionado e destino de retorno |
| `src/components/ajuda/FaqSection.tsx` | FAQ semântica e âncora |
| `src/components/ui/CtaBanner.tsx` | Exibir aviso editorial separado quando presente |
| `src/app/breadcrumbs.ts` | Registrar trilha de ajuda e canais |
| `src/app/App.tsx`, `src/components/layout/AppShell.tsx`, `src/lib/navigation.ts` | Navegação interna, foco de hash e preservação de estado SPA |
| `src/styles/globals.css` | Layout, foco, expansão e responsividade |
| `src/app/routes.tsx` | Rota/node existentes preservados |
| `docs/design-system/mapa-figma-telas.md` | Confirmar associacao FAQ/ajuda no plano detalhado |

Breadcrumb, links e navegacao/hash/foco podem exigir ajustes minimos se 002
ainda nao os entregar. Conferir codigo real antes de criar componentes
compartilhados. Não alterar tipos de solicitação, backend da 014, mecanismo
de cópia da 015 ou estado/storage da Carta como parte da página de entrada.

## Visual, responsividade e acessibilidade

Usar o pacote local de 013 (`visual-spec.md`, `desktop.png` e `manifest.json`)
para FAQ, ações e adaptação responsiva. A entrada de canais é coberta pelos
pacotes locais de 014/015; Figma Design/Make é apenas proveniência histórica.
Registrar layout, estados, assets e adaptação responsiva no implementation-plan.

Usar um h1 e h2 por regiao, nav/breadcrumb com nomes claros, labels de links
especificos e icones decorativos ocultos. Textos extensos crescem naturalmente;
cards em colunas viram uma coluna antes de comprimir leitura/acoes.

Garantir foco visivel, teclado nos paineis, contraste e hash nao encoberto
pelo header. Seguir 016 em zoom/reflow, toque, fonte fallback e ordem do DOM,
sem esperar sua implementacao para corrigir barreiras. Nao usar busca/chat
ou formulario para preencher espaco adicional do prototipo.

## Estrategia de verificacao

Esta etapa e documental: conferir RF01–RF05/CA01–CA14, fontes e contrato de
ancora da 002. Nenhum teste de interface ou build foi executado.

Reutilizar infraestrutura de testes do projeto quando existir. Para pagina
orientativa, nao instalar framework apenas para contar perguntas; usar suite
compartilhada quando disponivel e verificacoes manuais de comportamento.

Testes significativos se houver infraestrutura:

- Destinos dos dois canais e retorno ao formulario sem handlers de envio.
- FAQ expansiva por teclado/estado e links em resposta visivel.
- Destino `duvidas-frequentes` real com hash e foco pelo shell.
- Configuracao de indisponibilidade nao remove FAQ ou alternativa correta.
- Integracao com Carta preenchida: navegar ajuda/canal/voltar preserva valores,
  sem leitura/envio ou storage proprio na pagina de ajuda.

| Criterios | Evidencia futura |
| --- | --- |
| CA01/CA06 | URL direta, recarga, breadcrumb, hash e retorno explicito |
| CA02/CA12 | Checklist editorial da cobertura e limites das respostas |
| CA03–CA04/CA13 | Destinos corretos e verificacao integrada de 014/015 reais |
| CA05/CA07 | Preservacao da Carta e ausencia de coleta/transmissao |
| CA08–CA10 | FAQ, teclado/leitor de tela, foco e textos longos |
| CA11 | Indisponibilidade confirmada e alternativa sem promessa ficticia |
| CA14 | Arquitetura, conteudo e consultas Figma |

Apos implementar, executar typecheck/build e suite disponivel. Validar Chrome,
Edge, Firefox e Safari conforme 016, larguras 1440/1024/768/390/320 px,
zoom/reflow, foco de ancora e navegacao pela header/footer. Conferir copy
institucional e estado publicado dos canais separadamente dos testes de links.
Nao enviar e-mails ou criar solicitacoes reais para verificar a pagina de entrada.

## Riscos e mitigacoes

- A âncora `duvidas-frequentes` usa foco após renderização, rolagem e offset
  medido do header; acesso direto/histórico ainda requer verificação manual.
- FAQ vira requisito para canal: ambos links independentes, sem progresso/gate.
- Card promete canal inexistente: validar entrega de 014/015 e registrar pendencias.
- Indisponibilidade confundida com agenda vazia: aviso confirmado sem consulta
  de agenda na entrada e alternativa verdadeira.
- Carta perdida por reload: usar navegacao interna e provider da 007.
- Contato divergente: fonte unica da 015, sem endereco duplicado.
- Escopo visual incompleto: conferir frame e contratos antes de estilos.

## Proximo passo

Executar revisão manual da interface e dos cenários T012–T015. A validação do
ERS, da copy com a equipe e da operação dos canais continua aberta; essas
dependências não alteram a composição implementada da página de entrada.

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
