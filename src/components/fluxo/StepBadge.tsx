import { getStep, readFluxo, type GuideStepId, type StepTone } from "../../features/fluxo/fluxo";

/* "ETAPA X" pill in the step color. Used by the "Explorar por etapas" cards and, on that flow, above the title of each step page. */
export function StepBadge({ number, tone, className = "" }: { number: number; tone: StepTone; className?: string }) {
  return <span className={`step-badge step-badge--${tone}${className ? ` ${className}` : ""}`}>Etapa {number}</span>;
}

/* Above the page title, ONLY on the "Explorar por etapas" flow (the guide flow shows <GuideStepper> instead). */
export function FlowStepBadge({ step }: { step: GuideStepId }) {
  if (readFluxo() === "guia") return null;
  const { number, tone } = getStep(step);
  return <p className="step-badge-row"><StepBadge number={number} tone={tone} /></p>;
}
