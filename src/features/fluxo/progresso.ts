import { acoesResultadoDiagnosticoPorId } from "../../content/diagnostico/acoes";
import { obterRespostaDoDiagnostico } from "../../content/diagnostico/condicoes";
import { carregarCartaDaSessao } from "../carta/carta.storage";
import { validarCartaObrigatoria } from "../carta/carta.validation";
import { hasCompleteAnswers, loadDiagnosticoSession } from "../diagnostico/diagnostico.state";
import { guideSteps, readFluxo, type Fluxo, type GuideStepId } from "./fluxo";

/* What each step asks before the GUIDE lets the user move on ("Explorar por etapas" never locks):
   - identificar: the diagnostic finished with a positive result (a service, self-service included);
   - elaborar: the Carta has no pending issue (the same check as "Revisar Carta");
   - publicar: last step; its "Concluir guia" is unlocked by the tutorial page itself (step 6 of 6). */

export function diagnosticoPositivo(): boolean {
  const state = loadDiagnosticoSession();
  if (!state.completed || !hasCompleteAnswers(state.answers)) return false;
  return "continueGuide" in acoesResultadoDiagnosticoPorId[obterRespostaDoDiagnostico(state.answers)];
}

export function cartaCompleta(): boolean {
  return validarCartaObrigatoria(carregarCartaDaSessao()).length === 0;
}

export type StepCompletion = Partial<Record<GuideStepId, boolean>>;

export function isStepComplete(id: GuideStepId, known: StepCompletion = {}): boolean {
  if (known[id] !== undefined) return known[id]!;
  if (id === "identificar") return diagnosticoPositivo();
  if (id === "elaborar") return cartaCompleta();
  return id === "organizar";
}

/* A step can be opened from the stepper when every step before it in the guide is complete.
   `known` carries live values the page already has (e.g. the form's own validation). */
export function isStepUnlocked(id: GuideStepId, fluxo: Fluxo = readFluxo(), known: StepCompletion = {}): boolean {
  if (fluxo !== "guia") return true;
  const steps = guideSteps(fluxo);
  const index = steps.findIndex((item) => item.id === id);
  return steps.slice(0, Math.max(index, 0)).every((item) => isStepComplete(item.id, known));
}
