import { Check, RotateCcw, TriangleAlert, X } from "lucide-react";
import { FooterNav } from "../components/ui/FooterNav";
import { GuideFooter } from "../components/fluxo/GuideFooter";
import { useEffect, useMemo } from "react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { PageHeader } from "../components/ui/PageHeader";
import { GuideStepper } from "../components/diagnostico/GuideStepper";
import { FlowStepBadge } from "../components/fluxo/StepBadge";
import { readFluxo, withFluxo } from "../features/fluxo/fluxo";
import { ORIGEM_DIAGNOSTICO, ORIGEM_DIAGNOSTICO_GUIA } from "../app/breadcrumbs";
import { acoesResultadoDiagnosticoPorId, acaoRefazerDiagnostico, diagnosticoNextHints } from "../content/diagnostico/acoes";
import { diagnosticoContent } from "../content/diagnostico/perguntas";
import { obterMotivosDoDiagnostico, obterRespostaDoDiagnostico } from "../content/diagnostico/condicoes";
import { respostasDiagnosticoPorId, type RespostaDiagnosticoId, type TomRespostaDiagnostico } from "../content/diagnostico/respostas";
import { clearDiagnosticoSession, hasCompleteAnswers, loadDiagnosticoSession, navigateDiagnostico } from "../features/diagnostico/diagnostico.state";
import illustrationNotService from "../assets/diagnostico/resultado-nao-servico.webp";
import illustrationReview from "../assets/diagnostico/resultado-analisar.webp";
import illustrationService from "../assets/diagnostico/resultado-servico.webp";

/* Icon of the result card, by tone: check (can be registered), alert (unsure), X (not a service). */
const resultIcons = { positivo: Check, atencao: TriangleAlert, negativo: X } as const satisfies Record<TomRespostaDiagnostico, unknown>;

/* Illustration of each result (width and height of the file, so the page does not jump while it loads). */
const resultIllustrations = {
  "servico-publico": { src: illustrationService, width: 960, height: 827 },
  "analisar-melhor": { src: illustrationReview, width: 960, height: 873 },
  "nao-e-servico": { src: illustrationNotService, width: 960, height: 837 },
} as const satisfies Record<RespostaDiagnosticoId, { src: string; width: number; height: number }>;

export function ResultadoDiagnosticoPage() {
  const state = useMemo(loadDiagnosticoSession, []);
  const answers = state.answers;
  const valid = state.completed && hasCompleteAnswers(answers);
  useEffect(() => { if (!valid) navigateDiagnostico("/diagnostico"); }, [valid]);
  if (!valid) return null;
  const resultId = obterRespostaDoDiagnostico(answers as Parameters<typeof obterRespostaDoDiagnostico>[0]); const reasons = obterMotivosDoDiagnostico(answers as Parameters<typeof obterMotivosDoDiagnostico>[0]); const result = respostasDiagnosticoPorId[resultId]; const actions = acoesResultadoDiagnosticoPorId[resultId]; const ResultIcon = resultIcons[result.tone];
  /* Going on to the next step is only in the page footer (locked unless the result is positive). The card keeps
     "Recomeçar diagnóstico" and, when the result has one, its own action ("Consultar ajuda", cyan). */
  const positive = "continueGuide" in actions;
  /* "Consultar ajuda" says where it came from (and the flow), for the breadcrumb and "Voltar" of "Preciso de ajuda". */
  const origem = readFluxo() === "guia" ? ORIGEM_DIAGNOSTICO_GUIA : ORIGEM_DIAGNOSTICO;
  const cardAction = "cardPrimary" in actions ? { href: `${actions.cardPrimary.href}?origem=${origem}`, label: actions.cardPrimary.label, tone: "action" as const } : undefined;
  return <div className="diagnostic-page diagnostic-result-page"><div className="diagnostic-container page-container"><Breadcrumb path="/diagnostico/resultado" /><GuideStepper current="identificar" /><FlowStepBadge step="identificar" /><div className="diagnostic-result"><section className="diagnostic-result__intro"><PageHeader eyebrow={diagnosticoContent.sectionLabel} title={<>{"Confira\u00A0o\u00A0resultado"} <span>{"das\u00A0respostas"}</span></>} /><div className="diagnostic-illustration" aria-hidden="true"><img {...resultIllustrations[resultId]} alt="" /></div></section><article className={`diagnostic-result-card diagnostic-result-card--${result.tone}`}><div className="diagnostic-result-card__head"><div className="diagnostic-result-card__icon" aria-hidden="true"><ResultIcon size={22} strokeWidth={2.5} /></div><p className="diagnostic-result-card__badge">{result.badge}</p></div><h2>{result.title}</h2><p><strong className="diagnostic-result-card__conclusion">{result.conclusion}</strong> {result.description}</p>{reasons.length ? <ul className="diagnostic-result-card__reasons">{reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul> : null}<FooterNav className="footer-nav--card" label="Ações do resultado" back={{ label: acaoRefazerDiagnostico.label, href: withFluxo("/diagnostico"), onClick: () => clearDiagnosticoSession(), scope: "section", icon: <RotateCcw size={16} strokeWidth={2} aria-hidden="true" /> }} next={cardAction} /></article></div><GuideFooter current="identificar" className="footer-nav--result" lockedHint={positive ? undefined : diagnosticoNextHints.notAService} /></div></div>;
}
