import { getStep, readFluxo, type GuideStepId, type StepTone } from "../../features/fluxo/fluxo";

/* "ETAPA X" pill in the step color. Used by the "Explorar por etapas" cards and, on that flow, on each step page. */
export function StepBadge({ number, tone, className = "" }: { number: number; tone: StepTone; className?: string }) {
  return <span className={`step-badge step-badge--${tone}${className ? ` ${className}` : ""}`}>Etapa {number}</span>;
}

/* Step indicator of the "Explorar por etapas" flow: the "ETAPA X" badge alone, in the same place as <GuideStepper>
   on the guide (right below the breadcrumb). Changing step is done from the page footer.
   Shown ONLY on "Explorar por etapas"; on "Iniciar guia" it renders nothing (the page shows <GuideStepper>). */
export function FlowStepBadge({ step }: { step: GuideStepId }) {
  if (readFluxo() === "guia") return null;
  const { number, tone } = getStep(step);
  return <div className="flow-step-badge"><StepBadge number={number} tone={tone} /></div>;
}
