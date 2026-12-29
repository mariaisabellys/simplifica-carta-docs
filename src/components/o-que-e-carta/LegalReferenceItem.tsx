import { ExternalLink, Scale } from "lucide-react";
import type { LegalReference } from "../../content/pages/o-que-e-carta";

type LegalReferenceItemProps = {
  reference: LegalReference;
};

export function LegalReferenceItem({ reference }: LegalReferenceItemProps) {
  return (
    <article className="legal-reference-item">
      <span className="charter-icon charter-icon--azul" aria-hidden="true"><Scale /></span>
      <div className="legal-reference-item__body">
        <h4>{reference.kind} nº {reference.number}/{reference.year}</h4>
        <p>{reference.summary}</p>
      </div>
      <a className="button-link button-link--outline-navy" href={reference.href} target="_blank" rel="noopener noreferrer">
        {reference.actionLabel}<ExternalLink aria-hidden="true" />
        <span className="sr-only"> {reference.kind} nº {reference.number}/{reference.year} (abre em nova aba)</span>
      </a>
    </article>
  );
}
