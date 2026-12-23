import { jargonCatalog, languageLimits, languageMessages, languageRuleVersion, significantExclusions } from "../../content/validation/linguagem-simples.ts";
import { criarAlvosLinguagem } from "./carta.language.targets.ts";
import { nomeServicoComecaComInfinitivo, normalizarMaiusculasNomeServico, sugerirNomeServicoCompleto } from "./carta.suggestions.ts";
import { corrigirTexto, mensagensCorrecao } from "./carta.ortografia.ts";
import type { CartaServico } from "./carta.types.ts";
import type {
  LanguageAnalysisOptions, LanguageChecklistAnswers, LanguageOccurrence, LanguageReview,
  LanguageRuleId, LanguageRuleResult, LanguageStatus, LanguageTarget, LanguageTargetReview,
  LanguageUnknownReason,
} from "./carta.language.types.ts";

const tokenPattern = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:[-’'][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
export const tokenizeSignificantWords = (text: string): string[] => text.normalize("NFC").match(tokenPattern) ?? [];
export const significantCount = (text: string): number => tokenizeSignificantWords(text)
  .filter((token) => !significantExclusions.has(token.toLocaleLowerCase("pt-BR"))).length;

type Sentence = { text: string; start: number; end: number };

export function segmentarFrases(text: string, useIntl = true): Sentence[] {
  const Segmenter = useIntl ? (Intl as unknown as { Segmenter?: new (locale: string, options: { granularity: "sentence" }) => { segment: (value: string) => Iterable<{ segment: string; index: number }> } }).Segmenter : undefined;
  if (Segmenter) return [...new Segmenter("pt-BR", { granularity: "sentence" }).segment(text)]
    .filter(({ segment }) => segment.trim()).flatMap(({ segment, index }) => fallbackSentences(segment)
      .map((sentence) => ({ text: sentence.text, start: index + sentence.start, end: index + sentence.end })));
  return fallbackSentences(text);
}

export function explicacaoJargaoValida(text: string, found: LanguageOccurrence, explanation: string): boolean {
  const excerpt = explanation.trim();
  if (!excerpt || !found.originalRange) return false;
  const explanationStart = text.indexOf(excerpt);
  if (explanationStart < 0) return false;
  const explanationEnd = explanationStart + excerpt.length;
  if (explanationStart < found.originalRange.end && explanationEnd > found.originalRange.start) return false;
  const paragraphRanges: { start: number; end: number }[] = [];
  const paragraphPattern = /[^\r\n]+/gu;
  for (const match of text.matchAll(paragraphPattern)) paragraphRanges.push({ start: match.index, end: match.index + match[0].length });
  const paragraph = paragraphRanges.find(({ start, end }) => found.originalRange!.start >= start && found.originalRange!.end <= end);
  if (!paragraph || explanationStart < paragraph.start || explanationEnd > paragraph.end) return false;
  const sentences = segmentarFrases(text.slice(paragraph.start, paragraph.end));
  const jargonSentence = sentences.findIndex(({ start, end }) => found.originalRange!.start - paragraph.start >= start && found.originalRange!.start - paragraph.start < end);
  const explanationSentence = sentences.findIndex(({ start, end }) => explanationStart - paragraph.start >= start && explanationStart - paragraph.start < end);
  return jargonSentence >= 0 && explanationSentence >= jargonSentence && explanationSentence <= jargonSentence + 1;
}

function fallbackSentences(text: string): Sentence[] {
  const result: Sentence[] = [];
  let start = 0;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (!".!?".includes(character)) continue;
    if (character === "." && /\d/.test(text[index - 1] ?? "") && /\d/.test(text[index + 1] ?? "")) continue;
    const prefix = text.slice(Math.max(start, index - 5), index + 1).toLocaleLowerCase("pt-BR");
    if (character === "." && /(?:\b(?:sr|sra|dr|dra|art|ex)\.|\bn[.º]\.)$/.test(prefix)) continue;
    let end = index + 1;
    while (end < text.length && /[\s]/.test(text[end])) end += 1;
    if (text.slice(start, end).trim()) result.push({ text: text.slice(start, end), start, end });
    start = end;
    index = end - 1;
  }
  if (text.slice(start).trim()) result.push({ text: text.slice(start), start, end: text.length });
  return result;
}

type NormalizedText = { value: string; starts: number[]; ends: number[] };

function normalizeWithOffsets(text: string): NormalizedText {
  const graphemeSegmenter = (Intl as unknown as { Segmenter?: new (locale: string, options: { granularity: "grapheme" }) => { segment: (value: string) => Iterable<{ segment: string; index: number }> } }).Segmenter;
  const segments = graphemeSegmenter
    ? [...new graphemeSegmenter("pt-BR", { granularity: "grapheme" }).segment(text)]
    : Array.from(text).map((segment, index, all) => ({ segment, index: all.slice(0, index).join("").length }));
  let value = "";
  const starts: number[] = [];
  const ends: number[] = [];
  for (const current of segments) {
    const normalized = current.segment.normalize("NFC").toLocaleLowerCase("pt-BR");
    const originalEnd = current.index + current.segment.length;
    value += normalized;
    for (let index = 0; index < normalized.length; index += 1) {
      starts.push(current.index);
      ends.push(originalEnd);
    }
  }
  return { value, starts, ends };
}

type CatalogMatch = { entry: string; suggestion: string; start: number; end: number; order: number };

export function detectarJargoes(text: string): CatalogMatch[] {
  const normalized = normalizeWithOffsets(text);
  const candidates: CatalogMatch[] = [];
  jargonCatalog.forEach(([entry, suggestion], order) => {
    const pattern = entry.split(" ").map(escapeRegExp).join("[\\p{Z}\\t\\r\\n]+");
    const regex = new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])${pattern}(?![\\p{L}\\p{M}\\p{N}])`, "gu");
    for (const match of normalized.value.matchAll(regex)) {
      const normalizedStart = match.index;
      const normalizedEnd = normalizedStart + match[0].length;
      const start = normalized.starts[normalizedStart];
      const end = normalized.ends[normalizedEnd - 1];
      if (start === undefined || end === undefined) continue;
      candidates.push({ entry, suggestion, start, end, order });
    }
  });
  candidates.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start) || a.order - b.order);
  const accepted: CatalogMatch[] = [];
  for (const candidate of candidates) {
    if (accepted.some((match) => candidate.start < match.end && candidate.end > match.start)) continue;
    accepted.push(candidate);
  }
  return accepted.sort((a, b) => a.start - b.start || a.order - b.order);
}

function escapeRegExp(value: string): string { return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function occurrence(ruleId: LanguageRuleId, target: LanguageTarget, message: string, excerpt: string, severity: "guidance" | "review", textRevision: number, range?: { start: number; end: number }, catalogEntry?: string): LanguageOccurrence {
  const identity = `${ruleId}:${target.targetId}:${textRevision}:${range?.start ?? 0}:${range?.end ?? 0}:${catalogEntry ?? ""}`;
  return { id: identity, ruleId, severity, targetId: target.targetId, fieldPath: target.fieldPath, excerpt, message, textRevision, ruleVersion: languageRuleVersion, originalRange: range, catalogEntry };
}

const result = (ruleId: LanguageRuleId, status: LanguageRuleResult["status"], reason?: LanguageUnknownReason): LanguageRuleResult => ({ ruleId, status, ...(reason ? { reason } : {}) });
const checklistStatus = (answer: LanguageChecklistAnswers[keyof LanguageChecklistAnswers], positive: LanguageManualAnswer): LanguageRuleResult["status"] =>
  /* Manual questions are optional: unanswered = ok; "A revisar" = pending; the negative answer = review. */
  answer === positive || answer === undefined ? "ok" : answer === "revisar" ? "pending" : "review";
type LanguageManualAnswer = "sim" | "nao" | "revisar";

function classifyMixedTarget(target: LanguageTarget): "N" | "P" | "X" | "unknown" {
  if (target.profile !== "M") return target.profile;
  const value = target.text.trim();
  if (/^https?:\/\/[^\s]+$/iu.test(value) || /^(?:R\$\s*)?\d{1,3}(?:\.\d{3})*(?:,\d{2})?$/u.test(value) || /^(?:R\$\s*)?\d+(?:,\d{2})?$/u.test(value)) return "X";
  const hasEmbeddedValue = /https?:\/\/|(?:R\$\s*)?\d+(?:[.,]\d+)?/iu.test(value);
  return hasEmbeddedValue ? "unknown" : "P";
}

function analyzeTarget(target: LanguageTarget, options: Required<Pick<LanguageAnalysisOptions, "textRevision">> & LanguageAnalysisOptions): LanguageTargetReview {
  const profile = classifyMixedTarget(target);
  if (profile === "X") return { ...target, ruleResults: [], occurrences: [] };
  if (profile === "unknown") return { ...target, ruleResults: [result("unexplained-jargon", "unknown", "classificação pendente")], occurrences: [] };
  const occurrences: LanguageOccurrence[] = [];
  const ruleResults: LanguageRuleResult[] = [];
  const revision = options.textRevision;
  const checklist = options.checklist?.[target.fieldPath];

  if (target.definitionId === "service-name") {
    const primeiraPalavra = target.text.trim().split(/\s+/u)[0] ?? "";
    const valid = nomeServicoComecaComInfinitivo(target.text);
    if (!valid) occurrences.push(occurrence("service-name-action", target, languageMessages.serviceNameInfinitive, primeiraPalavra, "review", revision,
      { start: target.text.indexOf(primeiraPalavra), end: target.text.indexOf(primeiraPalavra) + primeiraPalavra.length }));
    ruleResults.push(result("service-name-action", valid ? "ok" : "review"));
    const capitalsOk = normalizarMaiusculasNomeServico(target.text) === target.text.trim().replace(/\s+/g, " ");
    if (!capitalsOk) occurrences.push(occurrence("service-name-capitals", target, languageMessages.serviceNameCapitals, target.text.trim(), "review", revision));
    ruleResults.push(result("service-name-capitals", capitalsOk ? "ok" : "review"));
  }

  /* Spelling and grammar (every text field). Prose also gets a capital letter at the start of each sentence. */
  const corrected = corrigirTexto(target.text, { prosa: profile === "P" });
  mensagensCorrecao(corrected.correcoes).forEach((message) => occurrences.push(occurrence("spelling-grammar", target, message, "", "review", revision, undefined, message)));
  ruleResults.push(result("spelling-grammar", corrected.correcoes.length ? "review" : "ok"));

  /* "Quem pode utilizar" (manual Gesed): no loose word or generic term, list only with 3+ groups, ideally up to 20 words. */
  if (target.definitionId === "who-can-use") {
    const before = occurrences.length;
    const text = target.text.trim();
    const words = significantCount(text);
    const generic = /(?<![\p{L}\p{M}])(público em geral|qualquer pessoa|pessoas interessadas|interessados|cidadãos|todos)(?![\p{L}\p{M}])/iu.exec(text);
    const listItems = text.split(/\r?\n/u).filter((line) => /^\s*(?:[-•*–]|\d+[.)])\s+/u.test(line)).length;
    if (words <= 2 && !generic) occurrences.push(occurrence("audience-rules", target, languageMessages.audienceLoneWord, text, "review", revision));
    if (generic && words <= 4) occurrences.push(occurrence("audience-rules", target, languageMessages.audienceGeneric(generic[1]), generic[1], "review", revision));
    if (listItems > 0 && listItems < 3) occurrences.push(occurrence("audience-rules", target, languageMessages.audienceShortList, "", "review", revision));
    if (!listItems && words > 20) occurrences.push(occurrence("audience-rules", target, languageMessages.audienceTooLong(words), "", "guidance", revision));
    const found = occurrences.slice(before);
    ruleResults.push(result("audience-rules", found.some(({ severity }) => severity === "review") ? "review" : found.length ? "guidance" : "ok"));
  }

  /* Whole text already corrected, for "Aplicar sugestão". Service name: verb + capitals + spelling. */
  const suggestion = target.definitionId === "service-name"
    ? sugerirNomeServicoCompleto(target.text, (value) => corrigirTexto(value).texto) ?? undefined
    : corrected.texto !== target.text ? corrected.texto : undefined;

  if (profile === "P") {
    const sentences = segmentarFrases(target.text, options.segmenterAvailable !== false);
    for (const sentence of sentences) {
      const count = significantCount(sentence.text);
      if (count >= languageLimits.sentenceReviewFromSignificantWords) {
        const trimmedStart = sentence.text.search(/\S/u);
        const excerpt = sentence.text.trim();
        occurrences.push(occurrence("sentence-length", target, languageMessages.sentenceLength(count), excerpt, "review", revision,
          { start: sentence.start + Math.max(trimmedStart, 0), end: sentence.start + Math.max(trimmedStart, 0) + excerpt.length }));
      }
    }
    ruleResults.push(result("sentence-length", occurrences.some(({ ruleId }) => ruleId === "sentence-length") ? "review" : "ok"));

    const geometry = options.geometry?.[target.fieldPath];
    if (!geometry || geometry.text !== target.text) ruleResults.push(result("paragraph-lines", "unknown", "geometria indisponível"));
    else {
      geometry.paragraphLines.forEach((lines, index) => {
        if (lines === 4) occurrences.push(occurrence("paragraph-lines", target, languageMessages.paragraphFourLines, `Parágrafo ${index + 1}`, "guidance", revision));
        if (lines >= languageLimits.paragraphReviewFromVisualLines) occurrences.push(occurrence("paragraph-lines", target, languageMessages.paragraphTooLong(lines), `Parágrafo ${index + 1}`, "review", revision));
      });
      const paragraphOccurrences = occurrences.filter(({ ruleId }) => ruleId === "paragraph-lines");
      ruleResults.push(result("paragraph-lines", paragraphOccurrences.some(({ severity }) => severity === "review") ? "review" : paragraphOccurrences.length ? "guidance" : "ok"));
    }
  }

  if (options.catalogVersion !== undefined && options.catalogVersion !== languageRuleVersion) {
    ruleResults.push(result("unexplained-jargon", "unknown", options.catalogVersion === null ? "catálogo indisponível" : "versão incompatível"));
  } else {
    for (const match of detectarJargoes(target.text)) {
      const excerpt = target.text.slice(match.start, match.end);
      const found = occurrence("unexplained-jargon", target, languageMessages.jargon(excerpt, match.suggestion), excerpt, "review", revision, { start: match.start, end: match.end }, match.entry);
      if (!options.resolvedJargonOccurrenceIds?.has(found.id)) occurrences.push(found);
    }
    const jargonFound = occurrences.some(({ ruleId }) => ruleId === "unexplained-jargon");
    const manualJargon = checklistStatus(checklist?.otherJargon, "nao");
    ruleResults.push(result("unexplained-jargon", jargonFound ? "review" : manualJargon));
  }

  if (profile === "P") {
    const normalized = normalizeWithOffsets(target.text);
    const passive = /(?<![\p{L}\p{M}\p{N}])(?:ser|é|são|foi|foram|será|serão|seria|seriam|sendo|sido)[\p{Z}\t\r\n]+(?:enviad[oa]s?|encaminhad[oa]s?|realizad[oa]s?|solicitad[oa]s?|exigid[oa]s?)(?![\p{L}\p{M}\p{N}])/giu.exec(normalized.value);
    if (passive?.index !== undefined) {
      const start = normalized.starts[passive.index]; const end = normalized.ends[passive.index + passive[0].length - 1];
      if (start !== undefined && end !== undefined) occurrences.push(occurrence("active-voice", target, languageMessages.passiveVoice, target.text.slice(start, end), "guidance", revision, { start, end }));
    }
    const direct = /(?<![\p{L}\p{M}\p{N}])(?:fica[\p{Z}\t\r\n]+o[\p{Z}\t\r\n]+requerente[\p{Z}\t\r\n]+ciente|o[\p{Z}\t\r\n]+utente|o[\p{Z}\t\r\n]+munícipe)(?![\p{L}\p{M}\p{N}])/giu.exec(normalized.value);
    if (direct?.index !== undefined) {
      const start = normalized.starts[direct.index]; const end = normalized.ends[direct.index + direct[0].length - 1];
      if (start !== undefined && end !== undefined) occurrences.push(occurrence("direct-address", target, languageMessages.directAddress, target.text.slice(start, end), "guidance", revision, { start, end }));
    }
    const activeManual = checklistStatus(checklist?.activeVoice, "sim");
    const directManual = checklistStatus(checklist?.directAddress, "sim");
    ruleResults.push(result("active-voice", activeManual === "ok" && passive ? "guidance" : activeManual));
    ruleResults.push(result("direct-address", directManual === "ok" && direct ? "guidance" : directManual));
    ruleResults.push(result("information-hierarchy", checklistStatus(checklist?.hierarchy, "sim")));
  }
  return { ...target, ruleResults, occurrences, ...(suggestion ? { suggestion } : {}) };
}

export function analisarLinguagemSimples(carta: CartaServico, options: LanguageAnalysisOptions = {}): LanguageReview {
  const textRevision = options.textRevision ?? 0;
  const targets = criarAlvosLinguagem(carta);
  if (!targets.length) return { status: "nao-aplicavel", occurrences: [], analyzedTargets: 0, message: languageMessages.notApplicable, targetReviews: [], textRevision };
  try {
    const targetReviews = targets.map((target) => analyzeTarget(target, { ...options, textRevision })).filter(({ ruleResults }) => ruleResults.length > 0);
    if (!targetReviews.length) return { status: "nao-aplicavel", occurrences: [], analyzedTargets: 0, message: languageMessages.notApplicable, targetReviews: [], textRevision };
    const occurrences = targetReviews.flatMap(({ occurrences: found }) => found);
    const statuses = targetReviews.flatMap(({ ruleResults }) => ruleResults.map(({ status }) => status));
    const firstUnknown = targetReviews.flatMap(({ ruleResults }) => ruleResults).find(({ status }) => status === "unknown");
    let status: LanguageStatus;
    if (statuses.includes("error")) status = "falha";
    else if (firstUnknown) status = "inconclusivo";
    else if (statuses.some((item) => item === "review" || item === "pending")) status = "revisao-necessaria";
    else status = "aprovado";
    const message = status === "falha" ? languageMessages.failed
      : status === "inconclusivo" ? languageMessages.inconclusive(firstUnknown?.reason ?? "geometria indisponível")
        : status === "revisao-necessaria" ? (occurrences.length ? languageMessages.review : languageMessages.noAutomaticOccurrence)
          : languageMessages.approved;
    return { status, occurrences, analyzedTargets: targetReviews.length, message, targetReviews, textRevision };
  } catch {
    return { status: "falha", occurrences: [], analyzedTargets: targets.length, message: languageMessages.failed, targetReviews: [], textRevision };
  }
}

export function criarRevisaoNaoAnalisada(textRevision: number): LanguageReview {
  return { status: "nao-analisado", occurrences: [], analyzedTargets: 0, message: languageMessages.changed, targetReviews: [], textRevision };
}
