# SimplificaCarta — Diretrizes do Projeto (GEMINI.md)

Este arquivo estabelece as regras fundamentais de arquitetura e fluxo para o projeto SimplificaCarta. Estas instruções têm precedência absoluta.

## Referência Principal
- Consulte sempre o [CLAUDE.md](./CLAUDE.md) para regras detalhadas de desenvolvimento e padrões de código.

## Arquitetura de Fluxo: Uma Página, Dois Caminhos

O SimplificaCarta possui dois fluxos de navegação: **"Iniciar guia"** e **"Explorar por etapas"**.

### Regras de Ouro
1. **Identidade de Componentes:** Cada página de etapa deve ser um **único componente** compartilhado por ambos os fluxos. Nunca crie duplicatas ou variantes de páginas para fluxos específicos.
2. **Detecção de Fluxo:** O fluxo é determinado exclusivamente pelo parâmetro de URL `?origem=guia`.
   - `?origem=guia` -> Fluxo "Iniciar guia"
   - Sem parâmetro -> Fluxo "Explorar por etapas"
3. **Gerenciamento Centralizado:** Use sempre as utilidades em `src/features/fluxo/fluxo.ts` (`readFluxo`, `withFluxo`, `getBreadcrumbTrail`, `adjacentSteps`) para lidar com lógica de navegação e estado do fluxo. **Proibido** usar condições manuais baseadas na URL dentro das páginas.

### Diferenciação Visual (Automática)
A diferenciação entre os fluxos nas páginas de etapa deve ser tratada pelos próprios componentes indicadores, sem lógica condicional na página:
- **GuideStepper:** Exibido automaticamente no fluxo "Iniciar guia" (Entenda, Desenvolva, Conclua).
- **FlowStepBadge:** Exibido automaticamente no fluxo "Explorar por etapas" (ex: "ETAPA 2").
- **Ambos os componentes devem ser incluídos em todas as páginas de etapa**; eles decidem internamente se devem ser renderizados com base no fluxo atual.

### Navegação e Metadados
- Destinos de botões "Voltar"/"Continuar" e breadcrumbs devem seguir o contrato definido em `src/features/fluxo/fluxo.ts`.
- Definições de cores, nomes e números de etapas estão centralizadas em `src/features/fluxo/fluxo.ts`.

---
*Nota: Ao realizar qualquer alteração em uma página de etapa, valide sempre o comportamento em ambos os fluxos (com e sem `?origem=guia`).*
