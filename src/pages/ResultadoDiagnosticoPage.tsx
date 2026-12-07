import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useEffect, useMemo } from "react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { GuideStepper } from "../components/diagnostico/GuideStepper";
import { FlowStepBadge } from "../components/fluxo/StepBadge";
import { adjacentSteps, withFluxo } from "../features/fluxo/fluxo";
import { ButtonLink } from "../components/ui/ButtonLink";
import { acoesResultadoDiagnosticoPorId, acaoRefazerDiagnostico, acaoVoltarInicioDiagnostico } from "../content/diagnostico/acoes";
import { diagnosticoContent } from "../content/diagnostico/perguntas";
import { obterRespostaDoDiagnostico } from "../content/diagnostico/condicoes";
import { respostasDiagnosticoPorId } from "../content/diagnostico/respostas";
import { clearDiagnosticoSession, hasCompleteAnswers, loadDiagnosticoSession, navigateDiagnostico } from "../features/diagnostico/diagnostico.state";
import illustrationBackground from "../assets/diagnostico/resultado-fundo.svg";
import illustrationScreen from "../assets/diagnostico/resultado-tela.svg";
import illustrationCharacter from "../assets/diagnostico/resultado-personagem.svg";

export function ResultadoDiagnosticoPage() {
  const state = useMemo(loadDiagnosticoSession, []);
  const answers = state.answers;
  const valid = state.completed && hasCompleteAnswers(answers);
  useEffect(() => { if (!valid) navigateDiagnostico("/diagnostico"); }, [valid]);
  if (!valid) return null;
  const { next } = adjacentSteps("identificar");
  const resultId = obterRespostaDoDiagnostico(answers as Parameters<typeof obterRespostaDoDiagnostico>[0]); const result = respostasDiagnosticoPorId[resultId]; const actions = acoesResultadoDiagnosticoPorId[resultId];
  return <div className="diagnostic-page diagnostic-result-page"><div className="diagnostic-container"><Breadcrumb path="/diagnostico/resultado" /><GuideStepper current="identificar" /><div className="diagnostic-result"><section className="diagnostic-result__intro"><FlowStepBadge step="identificar" /><p className="eyebrow">{diagnosticoContent.sectionLabel}</p><h1>Resultado das <span>respostas</span></h1><div className="diagnostic-illustration" aria-hidden="true"><img src={illustrationBackground} alt="" /><img src={illustrationScreen} alt="" /><img src={illustrationCharacter} alt="" /></div></section><article className="diagnostic-result-card"><div className="diagnostic-result-card__icon" aria-hidden="true">i</div><h2>{result.title}</h2><p>{result.description}</p>{"cardPrimary" in actions ? <div className="diagnostic-result-card__actions"><ButtonLink href={actions.cardPrimary.href} variant="primary">{actions.cardPrimary.label}</ButtonLink></div> : null}<div className="diagnostic-card__footer"><a className="diagnostic-restart" href={withFluxo("/diagnostico")} onClick={() => clearDiagnosticoSession()}><RotateCcw size={14} aria-hidden="true" />{acaoRefazerDiagnostico.label}</a></div></article></div><div className="diagnostic-result-navigation"><ButtonLink href={acaoVoltarInicioDiagnostico.href} variant="secondary" iconLeft={<ArrowLeft size={16} aria-hidden="true" />}>{acaoVoltarInicioDiagnostico.label}</ButtonLink>{"continueGuide" in actions && next ? <ButtonLink href={next.href} variant="primary" iconRight={<ArrowRight size={16} aria-hidden="true" />}>{next.title}</ButtonLink> : null}</div></div></div>;
}
