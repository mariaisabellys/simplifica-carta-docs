import { CaseSensitive, CircleHelp, Lightbulb, Sparkles } from "lucide-react";
import type { GuidanceBlock, GuidanceOption, PreparationInformation } from "../../content/pages/organizar-informacoes";

/* "Ver orientação" panel, the same in "Organizar informações" (one per information card) and in "Elaborar a Carta"
   (one per field). Content comes from organizeInformationPageContent, so the text is not duplicated. */

export const guidanceLabels = {
  show: "Ver orientação",
  hide: "Ocultar orientação",
  howToIdentify: "Como identificar?",
  prefer: "Prefira",
  avoid: "Evite",
  tips: "Dicas",
} as const;

/* Toggle: "? Ver orientação" / "? Ocultar orientação". */
export function GuidanceToggle({ open, controls, onToggle }: { open: boolean; controls: string; onToggle: () => void }) {
  return <button type="button" className="field-guidance-toggle" aria-expanded={open} aria-controls={controls} onClick={onToggle}><CircleHelp size={16} aria-hidden="true" />{open ? guidanceLabels.hide : guidanceLabels.show}</button>;
}

/* Options ("Gratuito: …", "Online: …"): bold label + explanation, one per line; sub-options indented. */
function GuidanceOptions({ options, nested }: { options: readonly GuidanceOption[]; nested?: boolean }) {
  return <ul className={`field-guidance__options${nested ? " field-guidance__options--nested" : ""}`}>{options.map((option) => <li key={option.label}>
    <strong className="field-guidance__option-label">{option.label}</strong> {option.text}
    {option.children?.length ? <GuidanceOptions options={option.children} nested /> : null}
  </li>)}</ul>;
}

function GuidanceBlockView({ block }: { block: GuidanceBlock }) {
  if (typeof block === "string") return <p>{block}</p>;
  return <div className="field-guidance__options-block">{block.intro ? <p>{block.intro}</p> : null}<GuidanceOptions options={block.options} /></div>;
}

function CompareCards({ prefer, avoid }: { prefer?: string; avoid?: string }) {
  if (!prefer && !avoid) return null;
  return <div className="compare-cards">
    {prefer ? <div className="compare-card compare-card--prefer"><p className="compare-card__label">{guidanceLabels.prefer}</p><p className="compare-card__text">{prefer}</p></div> : null}
    {avoid ? <div className="compare-card compare-card--avoid"><p className="compare-card__label">{guidanceLabels.avoid}</p><p className="compare-card__text">{avoid}</p></div> : null}
  </div>;
}

type GuidancePanelProps = {
  id: string;
  info: PreparationInformation;
  open: boolean;
  /* Extra paragraph after "Como identificar?" (field-specific note in "Elaborar a Carta"). */
  note?: string;
  /* Also show info.additionalGuidance (extra subtopic), as "Organizar informações" does. */
  showAdditional?: boolean;
};

/* Layout: each section ("Como identificar?", extra subtopic) = title with icon + text + Prefira/Evite;
   sections separated by space only. "Dicas" closes the panel in its own bordered box. */
export function GuidancePanel({ id, info, open, note, showAdditional }: GuidancePanelProps) {
  const additional = showAdditional ? info.additionalGuidance : undefined;
  return <div id={id} className={`field-guidance${open ? " is-open" : ""}`} role="region" aria-label={`Orientação: ${info.title}`}><div className="field-guidance__inner"><div className="field-guidance__content">
    <section className="field-guidance__section">
      <p className="field-guidance__title"><Sparkles size={18} aria-hidden="true" />{guidanceLabels.howToIdentify}</p>
      {info.howToIdentify.map((block, index) => <GuidanceBlockView key={index} block={block} />)}
      {note ? <p>{note}</p> : null}
      <CompareCards prefer={info.prefer} avoid={info.avoid} />
    </section>
    {additional ? <section className="field-guidance__section">
      <p className="field-guidance__title"><CaseSensitive size={18} aria-hidden="true" />{additional.title}</p>
      {additional.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <CompareCards prefer={additional.prefer} avoid={additional.avoid} />
    </section> : null}
    {info.tips.length ? <section className="field-guidance__tips"><p className="field-guidance__title field-guidance__title--tips"><Lightbulb size={18} aria-hidden="true" />{guidanceLabels.tips}</p><ul>{info.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul></section> : null}
  </div></div></div>;
}
