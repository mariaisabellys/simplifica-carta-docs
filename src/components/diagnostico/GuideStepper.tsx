import { Check } from "lucide-react";
import { guideSteps, readFluxo, withFluxo, type GuideStepId } from "../../features/fluxo/fluxo";
import { isStepUnlocked } from "../../features/fluxo/progresso";

type GuideStepperProps = {
  /* The current guide step. Earlier steps of the flow show a check. */
  current: GuideStepId;
  /* Whether the current step is already complete, when the page knows it live (e.g. the form's validation). */
  currentComplete?: boolean;
};

/* Centered stepper: numbered circles joined by a thin line, small uppercase label below each.
   The quick flow ("Iniciar guia") has no "Organizar informações".
   Earlier steps are links (going back is always free); a later step is a link only once every step before it
   is complete, so the guide cannot be skipped ahead.
   Shown ONLY on the "Iniciar guia" flow; on "Explorar por etapas" the page shows <StepBadge> above its title instead. */
export function GuideStepper({ current, currentComplete }: GuideStepperProps) {
  const fluxo = readFluxo();
  const steps = guideSteps(fluxo);
  const currentIndex = steps.findIndex((item) => item.id === current);
  if (fluxo !== "guia" || currentIndex < 0) return null;
  const known = currentComplete === undefined ? {} : { [current]: currentComplete };
  return (
    <ol className={`guide-stepper guide-stepper--${steps.length}`} aria-label="Etapas do guia">
      {steps.map((item, index) => {
        const state = index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming";
        const linked = state === "done" || (state === "upcoming" && isStepUnlocked(item.id, fluxo, known));
        const content = <>
          <span className="guide-stepper__marker" aria-hidden="true">
            {state === "done" ? <Check size={16} strokeWidth={3} /> : index + 1}
          </span>
          <span className="guide-stepper__label">
            {item.label}
            {state === "done" ? <span className="sr-only"> (concluída)</span> : null}
          </span>
        </>;
        return (
          <li key={item.id} className={`guide-stepper__step guide-stepper__step--${state}`} aria-current={state === "current" ? "step" : undefined}>
            {linked ? <a className="guide-stepper__link" href={withFluxo(item.href, fluxo)}>{content}</a> : content}
          </li>
        );
      })}
    </ol>
  );
}
