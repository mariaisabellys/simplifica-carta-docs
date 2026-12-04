import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "../ui/ButtonLink";
import { acaoVoltarInicioDiagnostico } from "../../content/diagnostico/acoes";
import { adjacentSteps, type GuideStepId } from "../../features/fluxo/fluxo";

/* Page footer between guide steps: previous step on the left (or "Voltar para página inicial"
   on the first step), next step on the right. Steps and links follow the current flow. */
export function GuideFooter({ current }: { current: GuideStepId }) {
  const { previous, next } = adjacentSteps(current);
  return (
    <nav className="guide-footer" aria-label="Navegação do guia">
      <ButtonLink href={previous?.href ?? acaoVoltarInicioDiagnostico.href} variant="outline-navy" iconLeft={<ArrowLeft size={16} aria-hidden="true" />}>
        {previous?.title ?? acaoVoltarInicioDiagnostico.label}
      </ButtonLink>
      {next ? (
        <ButtonLink href={next.href} variant="primary" iconRight={<ArrowRight size={16} aria-hidden="true" />}>
          {next.title}
        </ButtonLink>
      ) : null}
    </nav>
  );
}
