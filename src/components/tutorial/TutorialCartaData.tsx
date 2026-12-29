import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Copy, Info } from "lucide-react";
import { tutorialCartaDataContent as content } from "../../content/tutorial/paraiba-digital";
import { useCartaSession } from "../../features/carta/CartaSessionProvider";
import { hasMissingTutorialInformation, projectCartaForTutorial, type TutorialField } from "../../features/carta/carta.tutorial";
import { TutorialMiniStepper } from "./TutorialMiniStepper";
import { organizeTutorialSteps } from "./tutorial.steps";
import { copiarTexto } from "../../lib/clipboard";
import { withFluxo } from "../../features/fluxo/fluxo";

// Locks survive a step unmount while the browser's clipboard write is pending.
const pendingCopies = new Set<string>();

function CopyField({ field }: { field: TutorialField }) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(pendingCopies.has(field.id));
  const mounted = useRef(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = `tutorial-carta-${field.id}`;
  useEffect(() => {
    mounted.current = true;
    const interval = setInterval(() => setPending(pendingCopies.has(field.id)), 500);
    return () => { mounted.current = false; clearTimeout(timer.current); clearInterval(interval); };
  }, [field.id]);

  async function copy() {
    if (pendingCopies.has(field.id)) return;
    pendingCopies.add(field.id);
    setPending(true);
    setStatus("Copiando…");
    timer.current = setTimeout(() => {
      if (mounted.current) setStatus("A cópia está demorando. Você pode selecionar o texto e copiar manualmente.");
    }, 10000);
    try {
      const result = await copiarTexto(field.value);
      if (mounted.current) {
        clearTimeout(timer.current);
        setStatus(result.status === "success" ? "Texto copiado." : "Não foi possível copiar. Selecione o texto e copie manualmente.");
        if (result.status === "success") timer.current = setTimeout(() => setStatus(""), 5000);
      }
    } finally {
      pendingCopies.delete(field.id);
      if (mounted.current) setPending(false);
    }
  }

  const hasText = field.value.trim().length > 0;
  return <div className="tutorial-data-row" id={id}>
    {field.copyable && hasText ? <>
      <div className="tutorial-data-value">
        <label htmlFor={`${id}-text`}>{field.label}</label>
        <div className="tutorial-data-text" data-value={field.value}>
          <textarea id={`${id}-text`} rows={1} readOnly value={field.value} aria-describedby={`${id}-status`} />
        </div>
      </div>
      <button className="tutorial-button tutorial-button--secondary" type="button" aria-disabled={pending} onClick={copy} aria-label={content.copyActionLabelTemplate.replace("{field}", field.label)}><Copy size={16} aria-hidden="true" />{pending ? "Copiando…" : "Copiar"}</button>
      <p id={`${id}-status`} role="status">{status || (pending ? "Cópia em andamento. A seleção manual continua disponível." : "")}</p>
    </> : <dl><dt>{field.label}</dt><dd>{hasText ? field.value : content.emptyTextValue}</dd></dl>}
  </div>;
}

/* Same compact card as "Dica importante" in Organizar informações (ciano variant). Always shown. */
export function TutorialTip() {
  return <aside className="cta-banner cta-banner--ciano organize-tip tutorial-tip" aria-labelledby="tutorial-tip-title">
    <span className="cta-banner__icon" aria-hidden="true"><Info size={20} strokeWidth={2.5} /></span>
    <div className="cta-banner__content organize-tip__copy">
      <p className="cta-banner__label organize-tip__label">{content.tip.label}</p>
      <p className="cta-banner__title" id="tutorial-tip-title">{content.tip.title}</p>
      <p>{content.tip.text}</p>
    </div>
  </aside>;
}

export function TutorialCartaData() {
  const { carta } = useCartaSession();
  const groups = organizeTutorialSteps(projectCartaForTutorial(carta));
  return <section id="tutorial-dados" className="tutorial-data" aria-labelledby="tutorial-step-title" tabIndex={-1}>
    <p className="tutorial-description">{content.description}</p>
    {hasMissingTutorialInformation(carta) && <div className="tutorial-notice">
      <span className="tutorial-notice-icon" aria-hidden="true"><AlertTriangle size={16} /></span>
      <div className="tutorial-notice-content">
        <p>Sua Carta ainda está incompleta</p>
        <a href={withFluxo("/formulario-carta")}>Preencher Carta</a>
      </div>
    </div>}
    <TutorialMiniStepper title={content.title} emptyText={content.emptyTextValue}
      steps={groups.flatMap((group, index) => group.steps.length ? group.steps.map(step => ({
        id: `${index}-${step.id}`,
        title: step.title,
        content: <>{step.fields.map(field => <CopyField key={field.id} field={field} />)}</>,
      })) : [{
        id: `${index}-empty`,
        title: group.title,
        content: <p className="tutorial-description">{content.emptyTextValue}</p>,
      }])} />
  </section>;
}

