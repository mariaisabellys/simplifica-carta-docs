/* Central breadcrumb map. Every key and every `parent` must be a real route path:
   `RoutePath` is also the type of `path` in routes.tsx, so a wrong path fails to compile. */
export type RoutePath =
  | "/"
  | "/o-que-e-carta-de-servicos"
  | "/explorar-por-etapas"
  | "/diagnostico"
  | "/diagnostico/resultado"
  | "/organizar-informacoes"
  | "/formulario-carta"
  | "/previa"
  | "/tutorial-paraiba-digital"
  | "/linguagem-simples"
  | "/ajuda"
  | "/ajuda/atendimento-agendado"
  | "/ajuda/suporte-email";

type BreadcrumbEntry = {
  /* Text shown in the breadcrumb: the same name used in the menu or on the step cards. */
  label: string;
  /* The page one level up. Omitted only for the home page. */
  parent?: RoutePath;
};

export const breadcrumbMap: Partial<Record<RoutePath, BreadcrumbEntry>> = {
  "/": { label: "Início" },
  "/o-que-e-carta-de-servicos": { label: "O que é a Carta?", parent: "/" },
  "/explorar-por-etapas": { label: "Explorar por etapas", parent: "/" },
  "/diagnostico": { label: "Identificar um serviço", parent: "/explorar-por-etapas" },
  "/diagnostico/resultado": { label: "Resultado", parent: "/diagnostico" },
  "/organizar-informacoes": { label: "Organizar informações", parent: "/explorar-por-etapas" },
  "/formulario-carta": { label: "Elaborar a Carta", parent: "/explorar-por-etapas" },
  "/previa": { label: "Prévia", parent: "/formulario-carta" },
  "/tutorial-paraiba-digital": { label: "Tutorial de publicação", parent: "/explorar-por-etapas" },
  "/linguagem-simples": { label: "Linguagem simples", parent: "/" },
  "/ajuda": { label: "Preciso de ajuda", parent: "/" },
  "/ajuda/atendimento-agendado": { label: "Atendimento agendado", parent: "/ajuda" },
  "/ajuda/suporte-email": { label: "Suporte por e-mail", parent: "/ajuda" },
};

export type BreadcrumbTrailItem = { label: string; href: RoutePath };

/* Walks up the `parent` chain: returns the trail from "Início" to `path` (inclusive).
   On the quick flow ("guia", started with "Iniciar guia") the steps are not reached through
   "Explorar por etapas", so that level is skipped. */
export function getBreadcrumbTrail(path: RoutePath, fluxo: "guia" | "etapas" = "etapas"): BreadcrumbTrailItem[] {
  const trail: BreadcrumbTrailItem[] = [];
  let current: RoutePath | undefined = path;
  while (current) {
    const entry: BreadcrumbEntry | undefined = breadcrumbMap[current];
    if (!entry) break;
    if (!(fluxo === "guia" && current === "/explorar-por-etapas" && current !== path)) {
      trail.unshift({ label: entry.label, href: current });
    }
    current = entry.parent;
  }
  return trail;
}
