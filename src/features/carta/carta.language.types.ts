import type { CharterPartId } from "./carta.validation.ts";

export type LanguageRuleId = "sentence-length" | "paragraph-lines" | "unexplained-jargon" | "active-voice" | "direct-address" | "information-hierarchy" | "service-name-action" | "service-name-capitals" | "spelling-grammar" | "audience-rules";
export type LanguageSeverity = "guidance" | "review";
export type LanguageStatus = "aprovado" | "revisao-necessaria" | "falha" | "inconclusivo" | "nao-analisado" | "nao-aplicavel";
export type LanguageRuleStatus = "ok" | "guidance" | "review" | "pending" | "unknown" | "error" | "not-applicable";
export type LanguageTargetProfile = "N" | "P" | "M" | "X";
export type LanguageManualAnswer = "sim" | "nao" | "revisar";
export type LanguageUnknownReason = "geometria indisponível" | "fonte carregando" | "segmentação indisponível" | "classificação pendente" | "catálogo indisponível" | "versão incompatível" | "intervalo não mapeado";

export type LanguageOccurrence = {
  id: string; ruleId: LanguageRuleId; severity: LanguageSeverity; targetId: string; fieldPath: string;
  excerpt?: string; message: string; textRevision: number; ruleVersion: string;
  originalRange?: { start: number; end: number }; catalogEntry?: string;
};
export type LanguageTarget = {
  definitionId: string; targetId: string; fieldPath: string; label: string; partId: CharterPartId;
  profile: Exclude<LanguageTargetProfile, "X">; text: string;
};
export type LanguageRuleResult = { ruleId: LanguageRuleId; status: LanguageRuleStatus; reason?: LanguageUnknownReason };
export type LanguageChecklistAnswers = { otherJargon?: LanguageManualAnswer; activeVoice?: LanguageManualAnswer; directAddress?: LanguageManualAnswer; hierarchy?: LanguageManualAnswer };
export type LanguageChecklist = Record<string, LanguageChecklistAnswers | undefined>;
export type LanguageGeometry = Record<string, { text: string; paragraphLines: readonly number[]; layoutRevision: number } | undefined>;
/* suggestion: the whole text already corrected (spelling, grammar, service-name rules), for "Aplicar sugestão". */
export type LanguageTargetReview = LanguageTarget & { ruleResults: readonly LanguageRuleResult[]; occurrences: readonly LanguageOccurrence[]; suggestion?: string };
export type LanguageReview = {
  status: LanguageStatus; occurrences: LanguageOccurrence[]; analyzedTargets: number; message: string;
  targetReviews: readonly LanguageTargetReview[]; textRevision: number;
};
export type LanguageAnalysisOptions = {
  textRevision?: number; checklist?: LanguageChecklist; resolvedJargonOccurrenceIds?: ReadonlySet<string>;
  geometry?: LanguageGeometry; catalogVersion?: string | null; segmenterAvailable?: boolean;
};
