import type { ExploreStep } from "../../content/pages/explorar-por-etapas";
import { ButtonLink } from "../ui/ButtonLink";
import { StepBadge } from "../fluxo/StepBadge";
import { ForwardArrow } from "../ui/NavArrow";

type ExploreStepCardProps = {
  step: ExploreStep;
  icon: string;
};

export function ExploreStepCard({ step, icon }: ExploreStepCardProps) {
  return (
    <article className={`explore-step-card explore-step-card--${step.tone}`}>
      <div className="explore-step-card__topline">
        <div className="explore-step-card__icon"><img src={icon} alt="" aria-hidden="true" /></div>
        <StepBadge number={step.number} tone={step.tone} />
      </div>
      <div>
        <h2>{step.title}</h2>
        <p>{step.description}</p>
      </div>
      <ButtonLink href={step.href} variant="step" iconRight={<ForwardArrow />}>
        {step.actionLabel}
      </ButtonLink>
    </article>
  );
}
