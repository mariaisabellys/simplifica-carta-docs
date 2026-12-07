import { Check } from "lucide-react";
import { guideSteps, readFluxo, type GuideStepId } from "../../features/fluxo/fluxo";

type GuideStepperProps = {
  /* The current guide step. Earlier steps of the flow show a check. */
  current: GuideStepId;
};

/* Centered stepper: numbered circles joined by a thin line, small uppercase label below each.
   The quick flow ("Iniciar guia") has no "Organizar informações".
   Shown ONLY on the "Iniciar guia" flow; on "Explorar por etapas" the page shows <StepBadge> above its title instead. */
export function GuideStepper({ current }: GuideStepperProps) {
  const fluxo = readFluxo();
  const steps = guideSteps(fluxo);
  const currentIndex = steps.findIndex((item) => item.id === current);
  if (fluxo !== "guia" || currentIndex < 0) return null;
  return (
    <ol className={`guide-stepper guide-stepper--${steps.length}`} aria-label="Etapas do guia">
      {steps.map((item, index) => {
        const state = index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming";
        return (
          <li key={item.id} className={`guide-stepper__step guide-stepper__step--${state}`} aria-current={state === "current" ? "step" : undefined}>
            <span className="guide-stepper__marker" aria-hidden="true">
              {state === "done" ? <Check size={16} strokeWidth={3} /> : index + 1}
            </span>
            <span className="guide-stepper__label">
              {item.label}
              {state === "done" ? <span className="sr-only"> (concluída)</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
