import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./ButtonLink";

type CtaBannerProps = {
  id: string;
  icon: React.ReactNode;
  label: string;
  title: string;
  description: string;
  notice?: string | null;
  actionLabel: string;
  actionHref: string;
  className?: string;
};

/* Highlight card: orange icon circle, label + title + description, orange primary action. */
export function CtaBanner({ id, icon, label, title, description, notice, actionLabel, actionHref, className }: CtaBannerProps) {
  const titleId = `${id}-title`;
  return (
    <section className={className ? `cta-banner ${className}` : "cta-banner"} aria-labelledby={titleId} tabIndex={-1}>
      <span className="cta-banner__icon" aria-hidden="true">{icon}</span>
      <div className="cta-banner__content">
        <p className="cta-banner__label">{label}</p>
        <h2 id={titleId}>{title}</h2>
        <p>{description}</p>
        {notice ? <p className="cta-banner__notice">{notice}</p> : null}
      </div>
      <ButtonLink href={actionHref} variant="primary" iconRight={<ArrowRight size={16} aria-hidden="true" />}>
        {actionLabel}
      </ButtonLink>
    </section>
  );
}
