/* Grammar check (concordância, regência, crase, pontuação, ortografia) with the LanguageTool public API, pt-BR.
   Runs after the local review in Elaborar a Carta: it checks the text already corrected by carta.ortografia.ts
   and adds its findings to "Sugestão de melhoria". If the service is unreachable, the local review stays as it is.
   Limits of the free API: 20 requests and 75 KB per minute, 20 KB per request, so all fields go in one request. */
import { languageMessages } from "../../content/validation/linguagem-simples.ts";
import type { LanguageOccurrence, LanguageReview, LanguageTargetReview } from "./carta.language.types.ts";

const endpoint = "https://api.languagetool.org/v2/check";
const separador = "\n\n\n";
const limiteBytes = 18_000;
/* Style hints are left out: the Carta has its own Linguagem simples rules. */
const categoriasIgnoradas = new Set(["STYLE", "REDUNDANCY", "TYPOGRAPHY", "COLLOQUIALISMS", "REGIONALISMS"]);

type LanguageToolMatch = {
  message: string; shortMessage?: string; offset: number; length: number;
  replacements: { value: string }[]; rule: { id: string; category: { id: string; name: string } };
};
export type CorrecaoGramatical = { inicio: number; fim: number; trecho: string; sugestao?: string; mensagem: string; regra: string; categoria: string };

/* Text that goes to the check: the local suggestion when there is one, so both corrections add up. */
export const textoBase = (target: LanguageTargetReview) => target.suggestion ?? target.text;
export const chaveGramatica = (target: LanguageTargetReview) => `${target.fieldPath}\u0000${textoBase(target)}`;

/* Sends the fields in one request and returns the corrections of each one, by chaveGramatica (fields without findings get an empty list). */
export async function verificarGramatica(targets: readonly LanguageTargetReview[], signal?: AbortSignal): Promise<Map<string, CorrecaoGramatical[]>> {
  const resultado = new Map<string, CorrecaoGramatical[]>();
  const partes: { target: LanguageTargetReview; inicio: number; texto: string }[] = [];
  let texto = "";
  for (const target of targets) {
    const base = textoBase(target);
    if (!base.trim()) continue;
    const candidato = (texto ? texto + separador : "") + base;
    if (new TextEncoder().encode(candidato).length > limiteBytes) break;
    partes.push({ target, inicio: texto ? texto.length + separador.length : 0, texto: base });
    texto = candidato;
    resultado.set(chaveGramatica(target), []);
  }
  if (!partes.length) return resultado;

  const body = new URLSearchParams({ text: texto, language: "pt-BR" });
  const response = await fetch(endpoint, { method: "POST", body, signal, headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`LanguageTool ${response.status}`);
  const data = await response.json() as { matches?: LanguageToolMatch[] };

  for (const match of data.matches ?? []) {
    const categoria = match.rule?.category?.id ?? "";
    if (categoriasIgnoradas.has(categoria)) continue;
    const parte = partes.find(({ inicio, texto: t }) => match.offset >= inicio && match.offset + match.length <= inicio + t.length);
    if (!parte) continue;
    /* The service name has its own capital-letter rule (only documents and acronyms keep capitals). */
    if (parte.target.definitionId === "service-name" && categoria === "CASING") continue;
    const inicio = match.offset - parte.inicio;
    const fim = inicio + match.length;
    const trecho = parte.texto.slice(inicio, fim);
    const sugestao = match.replacements?.[0]?.value;
    if (sugestao !== undefined && sugestao === trecho) continue;
    resultado.get(chaveGramatica(parte.target))?.push({ inicio, fim, trecho, sugestao, mensagem: match.message, regra: match.rule.id, categoria });
  }
  return resultado;
}

/* Applies the first suggestion of each correction, from the end so offsets stay valid. Overlaps are skipped. */
export function aplicarCorrecoesGramaticais(texto: string, correcoes: readonly CorrecaoGramatical[]): string {
  let resultado = texto;
  let limite = Infinity;
  for (const item of [...correcoes].sort((a, b) => b.inicio - a.inicio)) {
    if (item.sugestao === undefined || item.fim > limite) continue;
    resultado = resultado.slice(0, item.inicio) + item.sugestao + resultado.slice(item.fim);
    limite = item.inicio;
  }
  return resultado;
}

function mensagem(item: CorrecaoGramatical) {
  const texto = item.mensagem.replace(/\s+/g, " ").trim();
  return item.sugestao !== undefined ? `Troque “${item.trecho}” por “${item.sugestao}”. ${texto}` : texto;
}

/* Adds the grammar findings (by chaveGramatica) to a finished local review. Fields whose text changed are left out. */
export function juntarRevisaoGramatical(review: LanguageReview, correcoes: ReadonlyMap<string, readonly CorrecaoGramatical[]>): LanguageReview {
  if (review.status === "nao-analisado" || review.status === "nao-aplicavel") return review;
  let changed = false;
  const targetReviews = review.targetReviews.map((target) => {
    const lista = correcoes.get(chaveGramatica(target));
    if (!lista?.length || target.occurrences.some(({ ruleVersion }) => ruleVersion === "languagetool")) return target;
    const base = textoBase(target);
    const novas: LanguageOccurrence[] = lista.map((item) => ({
      id: `grammar:${target.targetId}:${review.textRevision}:${item.inicio}:${item.fim}:${item.regra}`,
      ruleId: "spelling-grammar", severity: "review", targetId: target.targetId, fieldPath: target.fieldPath,
      excerpt: item.trecho, message: mensagem(item), textRevision: review.textRevision, ruleVersion: "languagetool",
      originalRange: target.suggestion === undefined ? { start: item.inicio, end: item.fim } : undefined, catalogEntry: item.regra,
    }));
    const corrigido = aplicarCorrecoesGramaticais(base, lista);
    const ruleResults = target.ruleResults.some(({ ruleId }) => ruleId === "spelling-grammar")
      ? target.ruleResults.map((rule) => rule.ruleId === "spelling-grammar" ? { ...rule, status: "review" as const } : rule)
      : [...target.ruleResults, { ruleId: "spelling-grammar" as const, status: "review" as const }];
    changed = true;
    return { ...target, ruleResults, occurrences: [...target.occurrences, ...novas], ...(corrigido !== target.text ? { suggestion: corrigido } : {}) };
  });
  if (!changed) return review;
  const occurrences = targetReviews.flatMap(({ occurrences: found }) => found);
  if (review.status !== "aprovado") return { ...review, targetReviews, occurrences };
  return { ...review, targetReviews, occurrences, status: "revisao-necessaria", message: languageMessages.review };
}
