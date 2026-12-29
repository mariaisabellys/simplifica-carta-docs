import type { ReactNode } from "react";
import { FooterNav, type FooterNavAction } from "../ui/FooterNav";
import { navegacaoEtapasContent } from "../../content/fluxo/navegacao";
import { adjacentSteps, getStep, pageBackLink, readFluxo, type GuideStepId } from "../../features/fluxo/fluxo";

/* Forward button of a step page, by flow:
   - "Explorar por etapas": "Próxima etapa: {etapa}", always enabled (nothing is locked); none on the last step;
   - "Iniciar guia": "{etapa}", disabled with `lockedHint` while the step is not complete. */
export function stepNextAction(current: GuideStepId, lockedHint?: string): FooterNavAction | undefined {
  const fluxo = readFluxo();
  const { next } = adjacentSteps(current, fluxo);
  if (!next) return undefined;
  if (fluxo !== "guia") return { href: next.href, label: `${navegacaoEtapasContent.nextStepPrefix} ${next.title}` };
  return { href: next.href, label: next.title, disabledHint: lockedHint };
}

type GuideFooterProps = {
  current: GuideStepId;
  /* Why the step is not complete yet (only locks on "Iniciar guia"); undefined when complete. */
  lockedHint?: string;
  extra?: ReactNode;
  className?: string;
};

/* Page footer of a step page. Left: "Voltar para {página}" (previous guide step, or "Explorar por etapas").
   Right: the next step (see stepNextAction); none on the last step. */
export function GuideFooter({ current, lockedHint, extra, className }: GuideFooterProps) {
  const back = pageBackLink(getStep(current).path, current);
  return (
    <FooterNav
      label="Navegação entre etapas"
      className={className}
      back={{ href: back.href, label: back.label }}
      extra={extra}
      next={stepNextAction(current, lockedHint)}
    />
  );
}
