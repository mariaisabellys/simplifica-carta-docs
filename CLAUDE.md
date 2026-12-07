# SimplificaCarta — regras do projeto

## Uma página, dois caminhos ("Iniciar guia" e "Explorar por etapas")

As páginas de etapa — **Identificar um serviço** (`/diagnostico`, `/diagnostico/resultado`), **Organizar informações** (`/organizar-informacoes`), **Elaborar a Carta** (`/formulario-carta`, `/previa`) e **Tutorial de publicação** (`/tutorial-paraiba-digital`) — são acessadas pelos dois caminhos e devem ser **idênticas** neles: layout, componentes, estilos, textos, conteúdo e comportamento.

- Cada página tem **um único componente**, usado pelos dois caminhos. Nunca crie uma cópia ou variante da página para um dos fluxos.
- O fluxo vem só da URL: `?origem=guia` = "Iniciar guia"; sem o parâmetro = "Explorar por etapas". Leia e propague com `readFluxo()` / `withFluxo()` de `src/features/fluxo/fluxo.ts` — nunca com condições soltas nas páginas.
- **Únicas diferenças permitidas** entre os caminhos:
  1. **Indicador de etapa**
     - "Iniciar guia": `<GuideStepper>` logo abaixo do breadcrumb, com 3 etapas (Entenda, Desenvolva, Conclua — sem "Reúna").
     - "Explorar por etapas": **sem stepper**; no lugar, o selo `<FlowStepBadge>` ("ETAPA X", na cor da etapa, o mesmo `<StepBadge>` dos cards da página "Explorar por etapas") acima do título.
     - Os dois componentes decidem sozinhos se aparecem: coloque ambos em toda página de etapa, sem `if` de fluxo na página.
  2. **Navegação**: os destinos do breadcrumb e dos botões "Voltar"/"Continuar" seguem o fluxo (`getBreadcrumbTrail`, `adjacentSteps`, `withFluxo`).
- Qualquer mudança numa página de etapa vale automaticamente para os dois caminhos. Ao alterar uma, confira-a pelos dois (com e sem `?origem=guia`).
- Número, cor e nomes de cada etapa ficam só em `src/features/fluxo/fluxo.ts` (`getStep`, `guideSteps`).
