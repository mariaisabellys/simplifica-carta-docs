import type { CartaServico } from "./carta.types.ts";
import type { LanguageTarget, LanguageTargetProfile } from "./carta.language.types.ts";
import type { CharterPartId } from "./carta.validation.ts";

export const languageFieldDefinitions = [
  ["service-name", "N"], ["popular-name", "N"], ["service-description", "P"], ["category", "X"], ["subcategory", "X"],
  ["topic", "N"], ["active", "X"], ["specific-audience", "X"], ["user-profile", "X"], ["who-can-use", "P"],
  ["required-documents", "N"], ["costs-and-fees", "X"], ["cost-value-or-link", "M"], ["maximum-deadline", "X"], ["deadline-type", "X"],
  ["step-title", "N"], ["citizen-guidance", "P"], ["modality", "X"], ["requires-scheduling", "X"], ["scheduling-type", "X"],
  ["scheduling-system", "X"], ["scheduling-link", "X"], ["scheduling-display", "X"], ["important-additional-information", "P"], ["keywords", "N"],
] as const satisfies readonly (readonly [string, LanguageTargetProfile])[];

const target = (definitionId: string, targetId: string, fieldPath: string, label: string, partId: CharterPartId, profile: "N" | "P" | "M", text: string): LanguageTarget =>
  ({ definitionId, targetId, fieldPath, label, partId, profile, text });

export function criarAlvosLinguagem(carta: CartaServico, includeEmpty = false): LanguageTarget[] {
  const targets: LanguageTarget[] = [
    target("service-name", "carta-service-name", "sobreServico.nome", "Nome do serviço", "about-service", "N", carta.sobreServico.nome),
    target("popular-name", "carta-popular-name", "sobreServico.nomePopular", "Nome popular", "about-service", "N", carta.sobreServico.nomePopular),
    target("service-description", "carta-service-description", "sobreServico.descricao", "O que é o serviço", "about-service", "P", carta.sobreServico.descricao),
    target("topic", "carta-topic", "sobreServico.topico", "Tópico", "about-service", "N", carta.sobreServico.topico),
    target("who-can-use", "carta-who-can-use", "publicoRequisitos.quemPodeUtilizar", "Quem pode utilizar", "audience-requirements", "P", carta.publicoRequisitos.quemPodeUtilizar),
    ...carta.publicoRequisitos.documentos.map((document, index) => target("required-documents", `carta-document-${document.id}-name`, `publicoRequisitos.documentos.${document.id}.nome`, `Documento ${index + 1}`, "audience-requirements", "N", document.nome)),
    ...carta.etapas.flatMap((step, index) => [
      target("step-title", `carta-step-${step.id}-titulo`, `etapas.${step.id}.titulo`, `Etapa ${index + 1}: título`, "service-flow", "N", step.titulo),
      target("citizen-guidance", `carta-step-${step.id}-orientacaoCidadao`, `etapas.${step.id}.orientacaoCidadao`, `Etapa ${index + 1}: orientação`, "service-flow", "P", step.orientacaoCidadao),
    ]),
    target("important-additional-information", "carta-additional-information", "informacoesFinais.informacoesAdicionais", "Informações adicionais", "final-information", "P", carta.informacoesFinais.informacoesAdicionais),
    target("keywords", "carta-keywords", "informacoesFinais.palavrasChave", "Palavras-chave", "final-information", "N", carta.informacoesFinais.palavrasChave),
  ];
  if (carta.publicoRequisitos.custo.tipo === "sob-consulta" || carta.publicoRequisitos.custo.tipo === "com-taxa") {
    targets.splice(5 + carta.publicoRequisitos.documentos.length, 0,
      target("cost-value-or-link", "carta-cost-detail", "publicoRequisitos.custo.detalhe", "Valor ou link para consulta", "audience-requirements", "M", carta.publicoRequisitos.custo.detalhe));
  }
  return includeEmpty ? targets : targets.filter(({ text }) => text.trim().length > 0);
}
