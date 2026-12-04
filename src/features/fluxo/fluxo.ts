import { breadcrumbMap, type RoutePath } from "../../app/breadcrumbs.ts";

/* Which journey the user is on:
   - "guia"   ("Iniciar guia"): quick flow Identificar → Elaborar → Publicar (no "Organizar informações");
   - "etapas" ("Explorar por etapas"): all four steps, each reachable on its own. Default when absent.
   Kept in the URL (?origem=guia) so it survives reloads and plain links. */
export type Fluxo = "guia" | "etapas";

export const FLUXO_PARAM = "origem";

export function readFluxo(search: string = typeof window === "undefined" ? "" : window.location.search): Fluxo {
  return new URLSearchParams(search).get(FLUXO_PARAM) === "guia" ? "guia" : "etapas";
}

/* Adds ?origem=guia to an internal link when on the quick flow; "etapas" is the default and needs no parameter. */
export function withFluxo(href: string, fluxo: Fluxo = readFluxo()): string {
  if (fluxo !== "guia" || href === "/") return href;
  const url = new URL(href, "https://local.invalid");
  url.searchParams.set(FLUXO_PARAM, "guia");
  return `${url.pathname}${url.search}${url.hash}`;
}

export type GuideStepId = "identificar" | "organizar" | "elaborar" | "publicar";

export type GuideStep = {
  id: GuideStepId;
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

const step = (id: GuideStepId, label: string, shortTitle: string, path: RoutePath, href: string = path): GuideStep =>
  ({ id, label, shortTitle, title: breadcrumbMap[path]?.label ?? label, path, href });

const allSteps: readonly GuideStep[] = [
  step("identificar", "Entenda", "Identificar", "/diagnostico"),
  step("organizar", "Reúna", "Organizar", "/organizar-informacoes"),
  step("elaborar", "Desenvolva", "Elaborar", "/formulario-carta"),
  step("publicar", "Conclua", "Publicar", "/tutorial-paraiba-digital", "/tutorial-paraiba-digital?etapa=1"),
];

export function guideSteps(fluxo: Fluxo = readFluxo()): readonly GuideStep[] {
  return fluxo === "guia" ? allSteps.filter((item) => item.id !== "organizar") : allSteps;
}

/* Previous and next steps of `id` in the given flow, with links that keep the flow. */
export function adjacentSteps(id: GuideStepId, fluxo: Fluxo = readFluxo()) {
  const steps = guideSteps(fluxo);
  const index = steps.findIndex((item) => item.id === id);
  const link = (item: GuideStep | undefined) => item && { ...item, href: withFluxo(item.href, fluxo) };
  return { previous: link(index > 0 ? steps[index - 1] : undefined), next: link(index >= 0 ? steps[index + 1] : undefined) };
}
