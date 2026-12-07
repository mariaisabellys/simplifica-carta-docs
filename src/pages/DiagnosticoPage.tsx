import { ArrowLeft, CircleCheck } from "lucide-react";
import { useEffect, useReducer, useRef } from "react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { GuideStepper } from "../components/diagnostico/GuideStepper";
import { GuideFooter } from "../components/fluxo/GuideFooter";
import { FlowStepBadge } from "../components/fluxo/StepBadge";
import type { OpcaoDiagnostico } from "../content/diagnostico/condicoes";
import { diagnosticoContent, opcoesDiagnostico, perguntasDiagnostico, type PerguntaDiagnostico } from "../content/diagnostico/perguntas";
import { diagnosticoReducer, loadDiagnosticoSession, navigateDiagnostico, saveDiagnosticoSession } from "../features/diagnostico/diagnostico.state";

export function DiagnosticoPage() {
  const [state, dispatch] = useReducer(diagnosticoReducer, undefined, loadDiagnosticoSession);
  useEffect(() => saveDiagnosticoSession(state), [state]);

  const index = Math.max(0, perguntasDiagnostico.findIndex(({ id }) => id === state.currentQuestionId));
  const question = perguntasDiagnostico[index];
  const hint = (question as PerguntaDiagnostico).hint;
  const selected = state.answers[question.id];
  const isLast = index === perguntasDiagnostico.length - 1;
  const total = perguntasDiagnostico.length;

  /* After the question changes (answer or "Voltar"), move focus to the new question
     so keyboard and screen-reader users land on it. Not on the first render. */
  const questionRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    questionRef.current?.focus();
  }, [index]);

  /* Choosing an option answers and moves on; the last answer opens the result. */
  function answer(value: OpcaoDiagnostico) {
    dispatch({ type: "answer", questionId: question.id, value });
    dispatch({ type: "next" });
    if (isLast) {
      saveDiagnosticoSession({ ...state, answers: { ...state.answers, [question.id]: value }, completed: true });
      navigateDiagnostico("/diagnostico/resultado");
    }
  }

  return (
    <div className="diagnostic-page">
      <div className="diagnostic-container">
        <Breadcrumb path="/diagnostico" />
        <GuideStepper current="identificar" />

        <div className="diagnostic-layout">
          <section className="diagnostic-intro" aria-labelledby="diagnostic-title">
            <FlowStepBadge step="identificar" />
            <p className="eyebrow">{diagnosticoContent.sectionLabel}</p>
            <h1 id="diagnostic-title">Isso é mesmo um <span>serviço?</span></h1>
            <p>{diagnosticoContent.description}</p>
            <ul className="diagnostic-highlights">
              {diagnosticoContent.highlights.map((item) => (
                <li key={item}><CircleCheck size={20} aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </section>

          <section className="diagnostic-card" aria-labelledby="diagnostic-question">
            <div className="diagnostic-progress">
              <span>Pergunta {index + 1} de {total}</span>
              <div aria-hidden="true">
                {perguntasDiagnostico.map((item, itemIndex) => <i className={itemIndex <= index ? "is-active" : ""} key={item.id} />)}
              </div>
            </div>

            <h2 id="diagnostic-question" className="diagnostic-question" ref={questionRef} tabIndex={-1}>{question.text}</h2>
            {hint ? <p className="diagnostic-hint">{hint}</p> : null}

            <div className="diagnostic-options" role="group" aria-labelledby="diagnostic-question">
              {opcoesDiagnostico.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={`diagnostic-option diagnostic-option--${option.value}${selected === option.value ? " is-selected" : ""}`}
                  aria-pressed={selected === option.value}
                  onClick={() => answer(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {index > 0 ? (
              <div className="diagnostic-card__controls">
                <button type="button" className="diagnostic-back" onClick={() => dispatch({ type: "previous" })}>
                  <ArrowLeft size={16} aria-hidden="true" />Voltar
                </button>
              </div>
            ) : null}
          </section>
        </div>

        <GuideFooter current="identificar" />
      </div>
    </div>
  );
}
