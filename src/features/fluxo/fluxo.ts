import { breadcrumbMap, getParent, ORIGEM_DIAGNOSTICO_GUIA, type RoutePath } from "../../app/breadcrumbs.ts";

/* Which journey the user is on:
   - "guia"   ("Iniciar guia"): quick flow Identificar → Elaborar → Publicar (no "Organizar informações");
   - "etapas" ("Explorar por etapas"): all four steps, each reachable on its own. Default when absent.
   Kept in the URL (?origem=guia) so it survives reloads and plain links. */
export type Fluxo = "guia" | "etapas";

export const FLUXO_PARAM = "origem";

export function readFluxo(search: string = typeof window === "undefined" ? "" : window.location.search): Fluxo {
  /* "diagnostico-guia": "Preciso de ajuda" opened from the diagnostic of the guide; still the guide flow. */
  const origem = new URLSearchParams(search).get(FLUXO_PARAM);
  return origem === "guia" || origem === ORIGEM_DIAGNOSTICO_GUIA ? "guia" : "etapas";
}

/* Adds ?origem=guia to an internal link when on the quick flow; "etapas" is the default and needs no parameter. */
export function withFluxo(href: string, fluxo: Fluxo = readFluxo()): string {
  if (fluxo !== "guia" || href === "/") return href;
  const url = new URL(href, "https://local.invalid");
  url.searchParams.set(FLUXO_PARAM, "guia");
  return `${url.pathname}${url.search}${url.hash}`;
}

export type GuideStepId = "identificar" | "organizar" | "elaborar" | "publicar";

/* Step color, the same as the "Explorar por etapas" cards. */
export type StepTone = "cyan" | "orange" | "navy" | "roxo";

export type GuideStep = {
  id: GuideStepId;
  /* Position among the four steps ("Etapa 2"), the same in both flows. */
  number: number;
  tone: StepTone;
  /* Short label in the stepper. */
  label: string;
  /* Page name, as in the breadcrumb. */
  title: string;
  /* One-word name, for compact buttons ("Voltar: Identificar"). */
  shortTitle: string;
  path: RoutePath;
  /* Link to open the step (path plus any default query). */
  href: string;
};

const step = (id: GuideStepId, number: number, tone: StepTone, label: string, shortTitle: string, path: RoutePath, href: string = path): GuideStep =>
  ({ id, number, tone, label, shortTitle, title: breadcrumbMap[path]?.label ?? label, path, href });

const allSteps: readonly GuideStep[] = [
  step("identificar", 1, "cyan", "Entenda", "Identificar", "/diagnostico"),
  step("organizar", 2, "orange", "Reúna", "Organizar", "/organizar-informacoes"),
  step("elaborar", 3, "navy", "Desenvolva", "Elaborar", "/formulario-carta"),
  step("publicar", 4, "roxo", "Conclua", "Publicar", "/tutorial-paraiba-digital", "/tutorial-paraiba-digital?etapa=1"),
];

export function getStep(id: GuideStepId): GuideStep {
  return allSteps.find((item) => item.id === id)!;
}

export function guideSteps(fluxo: Fluxo = readFluxo()): readonly GuideStep[] {
  return fluxo === "guia" ? allSteps.filter((item) => item.id !== "organizar") : allSteps;
}

/* A "Voltar" to another page: where it goes and the text that names it ("Voltar para Elaborar a Carta"),
   always taken from the same breadcrumb name as the destination, so the text follows the real target. */
export type BackLink = { href: string; label: string; pageName: string };

export function backLinkTo(target: RoutePath, fluxo: Fluxo = readFluxo()): BackLink {
  const pageName = breadcrumbMap[target]?.label ?? "Início";
  return { href: withFluxo(target, fluxo), label: `Voltar para ${pageName}`, pageName };
}

/* The page a "Voltar" of `path` returns to, following the user's journey:
   - "guia": the previous step of the guide (the home page before the first step), when `step` is given;
   - "etapas" (and pages outside the steps): the page one level up in the breadcrumb, where the user came from. */
export function pageBackLink(path: RoutePath, step?: GuideStepId, fluxo: Fluxo = readFluxo()): BackLink {
  if (fluxo === "guia" && step) {
    const { previous } = adjacentSteps(step, fluxo);
    return backLinkTo(previous?.path ?? "/", fluxo);
  }
  return backLinkTo(getParent(path) ?? "/", fluxo);
}

/* Previous and next steps of `id` in the given flow, with links that keep the flow. */
export function adjacentSteps(id: GuideStepId, fluxo: Fluxo = readFluxo()) {
  const steps = guideSteps(fluxo);
  const index = steps.findIndex((item) => item.id === id);
  const link = (item: GuideStep | undefined) => item && { ...item, href: withFluxo(item.href, fluxo) };
  return { previous: link(index > 0 ? steps[index - 1] : undefined), next: link(index >= 0 ? steps[index + 1] : undefined) };
}
