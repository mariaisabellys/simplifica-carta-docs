import { useEffect, useRef, useState } from "react";
import { ChevronDown, ClipboardCheck, MonitorCog, ScanSearch, FilePlusCorner, LogIn, Send } from "lucide-react";
import { VerifiedCheck } from "../components/ui/VerifiedCheck";
import { tutorialParaibaDigitalContent as content } from "../content/tutorial/paraiba-digital";
import { TutorialCartaData, TutorialTip } from "../components/tutorial/TutorialCartaData";
import acessarPlataformaIllustration from "../assets/tutorial/acessar-plataforma.png";
import computer from "../assets/tutorial/computer.svg";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { PageHeader, highlightTitle } from "../components/ui/PageHeader";
import { GuideStepper } from "../components/diagnostico/GuideStepper";
import { readFluxo, withFluxo } from "../features/fluxo/fluxo";
import { FlowStepBadge } from "../components/fluxo/StepBadge";
import "../styles/tutorial.css";
import { GuideCompletionDialog, preloadGuideCompletion } from "../components/fluxo/GuideCompletionDialog";
import { GuideFooter } from "../components/fluxo/GuideFooter";
import { SubtopicNav } from "../components/ui/SubtopicNav";
import { navegacaoEtapasContent } from "../content/fluxo/navegacao";

const icons = [MonitorCog, LogIn, ScanSearch, FilePlusCorner, ClipboardCheck, Send];

/* The names between quotes are what the user looks for on the platform (menus, buttons): shown in bold. */
function boldQuoted(text: string) {
  return text.split(/("[^"]+")/).map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part);
}

function readStep() {
  const values = new URLSearchParams(window.location.search).getAll("etapa");
  const value = values.length === 1 ? values[0] : null;
  return value && /^[1-6]$/.test(value) ? Number(value) : 1;
}

export function TutorialParaibaDigitalPage() {
  const [number, setNumber] = useState(readStep);
  /* Mobile only: the step list of the compact progress panel is collapsible (always shown on desktop). */
  const [stepsOpen, setStepsOpen] = useState(false);
  const [completed, setCompleted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const explicitChange = useRef(false);
  const step = content.steps[number - 1];
  const StepIcon = icons[number - 1];
  const stepLabel = content.progress.stepLabelTemplate.replace("{current}", String(number)).replace("{total}", String(content.progress.totalSteps));

  useEffect(() => {
    const onPopState = () => {
      explicitChange.current = true;
      setNumber(readStep());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${step.title} | Tutorial Paraíba Digital | Simplifica Carta`;
    if (explicitChange.current) {
      heading.current?.focus();
      explicitChange.current = false;
    }
    return () => { document.title = previousTitle; };
  }, [step]);

  useEffect(() => {
    const url = new URL(window.location.href);
    const values = url.searchParams.getAll("etapa");
    if (values.length !== 1 || values[0] !== String(number)) {
      url.searchParams.delete("etapa");
      url.searchParams.append("etapa", String(number));
      window.history.replaceState(window.history.state, "", url);
    }
  }, [number]);

  useEffect(() => {
    if (number === content.steps.length) preloadGuideCompletion();
  }, [number]);

  function navigate(next: number) {
    if (next === number) return;
    const url = new URL(window.location.href);
    url.searchParams.set("etapa", String(next));
    window.history.pushState(null, "", url);
    explicitChange.current = true;
    setNumber(next);
  }

  /* Congratulations in both flows; only the texts and the destination change. */
  const completion = navegacaoEtapasContent.completion[readFluxo()];

  function finish() {
    setCompleted(true);
  }

  function leave() {
    setCompleted(false);
    window.location.assign(completion.href);
  }

  return (
    <div className="tutorial-page">
      <div className="page-container tutorial-header">
        <Breadcrumb path="/tutorial-paraiba-digital" />
        {/* Same as every step page: stepper on the guide flow, "ETAPA 4" badge on "Explorar por etapas". */}
        <GuideStepper current="publicar" /><FlowStepBadge step="publicar" />
        <PageHeader eyebrow={content.eyebrow} title={highlightTitle(content.title, content.titleHighlight)} description={content.description} />
      </div>
      <div className="page-container tutorial-workspace">
        {/* Same card as "Preparação da Carta" in Organizar informações (same classes): label, divider and "Etapas"
            list (no counter or bar: the progress is shown in the panel); on mobile the collapsible list. */}
        <aside className="organize-sidebar tutorial-sidebar" aria-label={content.progress.title}>
          <div className="organize-progress">
            <h2 className="organize-progress__label">{content.progress.title}</h2>
            <p className="organize-progress__current tutorial-sidebar__current">{content.progress.currentStepLabel} <strong>{content.progress.navigation[number - 1].label}</strong></p>
          </div>
          <nav className={`organize-topics${stepsOpen ? " is-open" : ""}`} aria-label={content.progress.stepsLabel}>
            <h2 className="organize-topics__title">{content.progress.stepsLabel}</h2>
            <button type="button" className="organize-topics__toggle" aria-expanded={stepsOpen} aria-controls="tutorial-step-list" onClick={() => setStepsOpen((open) => !open)}>
              {content.progress.stepsLabel}<ChevronDown className="organize-topics__chevron" size={18} aria-hidden="true" />
            </button>
            <ol className="step-list" id="tutorial-step-list">
              {content.progress.navigation.map((item, index) => {
                const done = index + 1 < number;
                return (
                  <li key={item.id}>
                    <button type="button" className="step-list__item" aria-current={index + 1 === number ? "step" : undefined} onClick={() => { setStepsOpen(false); navigate(index + 1); }}>
                      {/* Left circle: check (as in Organizar) when done, laranja number when active, grey number ahead. */}
                      <span className={done ? "step-list__marker" : "step-list__marker tutorial-step-number"} aria-hidden="true">
                        {done ? <VerifiedCheck className="tutorial-step-check" size={28} /> : index + 1}
                      </span>
                      <span className="step-list__label">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>
        <section className="content-card tutorial-panel" aria-labelledby="tutorial-step-title">
          <div className="tutorial-progress-label"><span>{stepLabel}</span><span>{content.progress.completionLabelTemplate.replace("{percentage}", String(step.percentage))}</span></div>
          <progress max={100} value={step.percentage} aria-label={content.progress.title} />
          <h2 id="tutorial-step-title" ref={heading} tabIndex={-1}>
            <span className="tutorial-title-icon" aria-hidden="true"><StepIcon aria-hidden="true" /></span>{step.title}
          </h2>
          {"description" in step && <p className="tutorial-description">{step.description}</p>}
          {"instructions" in step && <section className="tutorial-instructions">
            <h3>{step.instructionsTitle}</h3>
            <ol>{step.instructions.map((instruction, index) => <li key={instruction}><span aria-hidden="true">{index + 1}</span><div>{boldQuoted(instruction)}</div></li>)}</ol>
          </section>}
          {"cartaData" in step ? <>
            <TutorialCartaData />
            <p className="tutorial-edit">{step.editPrompt} <a href={withFluxo(step.editAction.href)}>{step.editAction.label}</a></p>
            <TutorialTip />
          </> : "accessImage" in step ? <a className="tutorial-access-link" href={content.officialPlatformUrl} target="_blank" rel="noopener noreferrer">
            <img className="tutorial-access-illustration" src={acessarPlataformaIllustration} alt={step.accessImage.alt} />
          </a> : <section className="tutorial-preview" aria-label={step.platformPreview.title}>
            <div className="tutorial-preview-bar"><span aria-hidden="true">🔴 🟠 🟢</span><span>{step.platformPreview.title}</span></div>
            <div className="tutorial-preview-body"><img src={computer} alt="" /><h3>{step.platformPreview.title}</h3><p>{step.platformPreview.placeholder}</p></div>
          </section>}
          {/* Subtopic navigation: no "Voltar" on the first subtopic, so "Próxima etapa" stays alone on the right. */}
          <SubtopicNav label={content.progress.title} actions={step.actions.map(action => ({
            kind: action.kind === "previous" ? "back" : action.kind,
            label: action.label,
            onClick: () => action.kind === "finish" ? finish() : navigate(number + (action.kind === "previous" ? -1 : 1)),
          }))} />
        </section>
      </div>
      {/* Below the tutorial: back to the previous page of the flow (not the previous tutorial step).
          Finishing is only in the card, on step 6. */}
      <div className="page-container">
        <GuideFooter current="publicar" />
      </div>
      {completed && <GuideCompletionDialog content={completion} onStay={() => setCompleted(false)} onLeave={leave} />}
    </div>
  );
}
