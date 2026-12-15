import { CircleHelp, Lightbulb, Sparkles } from "lucide-react";
import type { PreparationInformation } from "../../content/pages/organizar-informacoes";

/* "Ver orientação" panel, the same in "Organizar informações" (one per information card) and in "Elaborar a Carta"
   (one per field). Content comes from organizeInformationPageContent, so the text is not duplicated. */

export const guidanceLabels = {
  show: "Ver orientação",
  hide: "Ocultar orientação",
  howToIdentify: "Como identificar?",
  prefer: "Exemplo recomendado",
  avoid: "Evite",
  tips: "Dicas",
} as const;

/* Toggle: "? Ver orientação" / "? Ocultar orientação". */
export function GuidanceToggle({ open, controls, onToggle }: { open: boolean; controls: string; onToggle: () => void }) {
  return <button type="button" className="field-guidance-toggle" aria-expanded={open} aria-controls={controls} onClick={onToggle}><CircleHelp size={16} aria-hidden="true" />{open ? guidanceLabels.hide : guidanceLabels.show}</button>;
}

type GuidancePanelProps = {
  id: string;
  info: PreparationInformation;
  open: boolean;
  /* Extra paragraph after "Como identificar?" (field-specific note in "Elaborar a Carta"). */
  note?: string;
  /* Also show info.additionalGuidance (title + paragraphs), as "Organizar informações" does. */
  showAdditional?: boolean;
};

export function GuidancePanel({ id, info, open, note, showAdditional }: GuidancePanelProps) {
  const additional = showAdditional ? info.additionalGuidance : undefined;
  return <div id={id} className={`field-guidance${open ? " is-open" : ""}`} role="region" aria-label={`Orientação: ${info.title}`}><div className="field-guidance__inner"><div className="field-guidance__content">
    <p className="field-guidance__title"><Sparkles size={18} aria-hidden="true" />{guidanceLabels.howToIdentify}</p>
    {info.howToIdentify.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    {note ? <p>{note}</p> : null}
    {info.avoid || info.prefer ? <div className="compare-cards">
      {info.prefer ? <div className="compare-card compare-card--prefer"><p className="compare-card__label">{guidanceLabels.prefer}</p><p className="compare-card__text">{info.prefer}</p></div> : null}
      {info.avoid ? <div className="compare-card compare-card--avoid"><p className="compare-card__label">{guidanceLabels.avoid}</p><p className="compare-card__text">{info.avoid}</p></div> : null}
    </div> : null}
    {additional ? <div className="field-guidance__additional"><p className="field-guidance__subtitle">{additional.title}</p>{additional.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div> : null}
    {info.tips.length ? <div className="field-guidance__tips"><p className="field-guidance__title field-guidance__title--tips"><Lightbulb size={18} aria-hidden="true" />{guidanceLabels.tips}</p><ul>{info.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul></div> : null}
  </div></div></div>;
}
