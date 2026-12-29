import { useEffect, useRef, useState } from "react";
import { ClipboardCheck, MonitorCog, ScanSearch, FilePlusCorner, Rocket, ListChecks } from "lucide-react";
import { tutorialParaibaDigitalContent as content } from "../content/tutorial/paraiba-digital";
import { TutorialCartaData } from "../components/tutorial/TutorialCartaData";
import acessarPlataformaIllustration from "../assets/tutorial/acessar-plataforma.png";
import computer from "../assets/tutorial/computer.svg";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { PageHeader, highlightTitle } from "../components/ui/PageHeader";
import { GuideStepper } from "../components/diagnostico/GuideStepper";
import { withFluxo } from "../features/fluxo/fluxo";
import { FlowStepBadge } from "../components/fluxo/StepBadge";
import "../styles/tutorial.css";
import { GuideFooter } from "../components/fluxo/GuideFooter";
import { SubtopicNav } from "../components/ui/SubtopicNav";
import { navegacaoEtapasContent } from "../content/fluxo/navegacao";

const icons = [ListChecks, MonitorCog, ScanSearch, FilePlusCorner, ClipboardCheck, Rocket];

function readStep() {
  const values = new URLSearchParams(window.location.search).getAll("etapa");
  const value = values.length === 1 ? values[0] : null;
  return value && /^[1-6]$/.test(value) ? Number(value) : 1;
}

export function TutorialParaibaDigitalPage() {
  const [number, setNumber] = useState(readStep);
  const heading = useRef<HTMLHeadingElement>(null);
  const explicitChange = useRef(false);
  const step = content.steps[number - 1];
  const StepIcon = icons[number - 1];
  const officialUrl = content.officialPlatformUrl;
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

  function navigate(next: number) {
    if (next === number) return;
    const url = new URL(window.location.href);
    url.searchParams.set("etapa", String(next));
    window.history.pushState(null, "", url);
    explicitChange.current = true;
    setNumber(next);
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
        <nav className="tutorial-sidebar" aria-label={content.progress.title}>
          <p>{content.progress.title}</p>
          <strong>{stepLabel}</strong>
          <ol className="step-list">
            {content.progress.navigation.map((item, index) => (
              <li key={item.id}>
                <button type="button" className="step-list__item" aria-current={index + 1 === number ? "step" : undefined} onClick={() => navigate(index + 1)}>
                  <span className={index + 1 < number ? "step-list__marker tutorial-step-number tutorial-step-number--past" : "step-list__marker tutorial-step-number"} aria-hidden="true">{index + 1 < number ? "✓" : index + 1}</span>
                  <span className="step-list__label">{item.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <section className="content-card tutorial-panel" aria-labelledby="tutorial-step-title">
          <div className="tutorial-progress-label"><span>{stepLabel}</span><span>{content.progress.completionLabelTemplate.replace("{percentage}", String(step.percentage))}</span></div>
          <progress max={100} value={step.percentage} aria-label={content.progress.title} />
          <h2 id="tutorial-step-title" ref={heading} tabIndex={-1}>
            <span className="tutorial-title-icon" aria-hidden="true"><StepIcon aria-hidden="true" /></span>{step.title}
          </h2>
          {"description" in step && <p className="tutorial-description">{step.description}</p>}
          {"instructions" in step && <section className="tutorial-instructions">
            <h3>{step.instructionsTitle}</h3>
            <ol>{step.instructions.map((instruction, index) => <li key={instruction}><span aria-hidden="true">{index + 1}</span>{instruction}</li>)}</ol>
          </section>}
          {"cartaData" in step ? <>
            <TutorialCartaData />
            <p className="tutorial-edit">{step.editPrompt} <a href={withFluxo(step.editAction.href)}>{step.editAction.label}</a></p>
          </> : number === 1 ? <a className="tutorial-access-link" href={officialUrl} target="_blank" rel="noopener noreferrer"
            aria-label="Acessar a plataforma oficial do Paraíba Digital (abre em nova aba)">
            <img className="tutorial-access-illustration" src={acessarPlataformaIllustration}
            alt="Ilustração indicando o acesso à plataforma oficial do Paraíba Digital" />
          </a> : <section className="tutorial-preview" aria-label={step.platformPreview.title}>
            <div className="tutorial-preview-bar"><span aria-hidden="true">🔴 🟠 🟢</span><span>{step.platformPreview.title}</span></div>
            <div className="tutorial-preview-body"><img src={computer} alt="" /><h3>{step.platformPreview.title}</h3><p>{step.platformPreview.placeholder}</p></div>
          </section>}
          {/* Subtopic navigation: no "Voltar" on the first subtopic, so "Próxima etapa" stays alone on the right. */}
          <SubtopicNav label={content.progress.title} actions={step.actions.map(action => ({
            kind: action.kind === "previous" ? "back" : action.kind,
            label: action.label,
            onClick: () => action.kind === "finish" ? window.location.assign("/") : navigate(number + (action.kind === "previous" ? -1 : 1)),
          }))} />
        </section>
      </div>
      {/* Below the tutorial: back to the previous page of the flow (not the previous tutorial step). */}
      <div className="page-container">
        <GuideFooter current="publicar" onFinish={() => window.location.assign("/")}
          lockedHint={number < content.steps.length ? navegacaoEtapasContent.lockedHints.tutorial : undefined} />
      </div>
    </div>
  );
}
