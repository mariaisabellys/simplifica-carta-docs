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
  | "/preciso-de-ajuda"
  | "/ajuda/suporte-email"
  | "/ajuda/agendar-visita";

type BreadcrumbEntry = {
  /* Text shown in the breadcrumb: the same name used in the menu or on the step cards. */
  label: string;
  /* The page one level up. Omitted only for the home page. */
  parent?: RoutePath;
  /* A page reached from more than one place: for each value of ?origem=, the pages shown before it,
     from "Início". Without the parameter (or with another value), the `parent` chain applies. */
  trailByOrigem?: Partial<Record<string, readonly RoutePath[]>>;
};

/* ?origem= values of the links to "Preciso de ajuda": "Ainda preciso de ajuda" on Dúvidas frequentes,
   "Consultar ajuda" on the diagnostic result (on "Explorar por etapas" or, "-guia", on "Iniciar guia": that one
   also counts as the guide flow, see readFluxo, so the links back to the diagnostic keep ?origem=guia). */
export const ORIGEM_DUVIDAS_FREQUENTES = "duvidas-frequentes";
export const ORIGEM_DIAGNOSTICO = "diagnostico";
export const ORIGEM_DIAGNOSTICO_GUIA = "diagnostico-guia";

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
  "/ajuda": { label: "Dúvidas frequentes", parent: "/" },
  "/preciso-de-ajuda": {
    label: "Preciso de ajuda",
    parent: "/",
    trailByOrigem: {
      [ORIGEM_DUVIDAS_FREQUENTES]: ["/", "/ajuda"],
      [ORIGEM_DIAGNOSTICO]: ["/", "/diagnostico"],
      [ORIGEM_DIAGNOSTICO_GUIA]: ["/", "/diagnostico"],
    },
  },
  "/ajuda/suporte-email": { label: "Suporte por e-mail", parent: "/ajuda" },
  "/ajuda/agendar-visita": { label: "Agendar visita", parent: "/ajuda" },
};

/* The ?origem= value of the current URL (empty when absent). */
export function readOrigem(search: string = typeof window === "undefined" ? "" : window.location.search): string {
  return new URLSearchParams(search).get("origem") ?? "";
}

/* The page one level up from `path`, taking where the user came from (?origem=) into account. */
export function getParent(path: RoutePath, origem: string = readOrigem()): RoutePath | undefined {
  const entry = breadcrumbMap[path];
  const trail = entry?.trailByOrigem?.[origem];
  return trail ? trail[trail.length - 1] : entry?.parent;
}

export type BreadcrumbTrailItem = { label: string; href: RoutePath };

/* Returns the trail from "Início" to `path` (inclusive): the trail given for the current ?origem=
   (see trailByOrigem) or else the `parent` chain.
   On the quick flow ("guia", started with "Iniciar guia") the steps are not reached through
   "Explorar por etapas", so that level is skipped. */
export function getBreadcrumbTrail(path: RoutePath, fluxo: "guia" | "etapas" = "etapas", origem: string = readOrigem()): BreadcrumbTrailItem[] {
  const entry = breadcrumbMap[path];
  const byOrigem = entry?.trailByOrigem?.[origem];
  if (entry && byOrigem) {
    return [...byOrigem, path].flatMap((href) => {
      const label = breadcrumbMap[href]?.label;
      return label ? [{ label, href }] : [];
    });
  }
  const trail: BreadcrumbTrailItem[] = [];
  let current: RoutePath | undefined = path;
  while (current) {
    const item: BreadcrumbEntry | undefined = breadcrumbMap[current];
    if (!item) break;
    if (!(fluxo === "guia" && current === "/explorar-por-etapas" && current !== path)) {
      trail.unshift({ label: item.label, href: current });
    }
    current = item.parent;
  }
  return trail;
}
