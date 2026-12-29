import { perguntasDiagnostico, type PerguntaDiagnosticoId } from "./perguntas";
import type { RespostaDiagnosticoId } from "./respostas";

/* "nao-tenho-certeza" is the "Não sei" option. */
export type OpcaoDiagnostico = "sim" | "nao" | "nao-tenho-certeza";

export type RespostasDoDiagnostico = Readonly<
  Record<PerguntaDiagnosticoId, OpcaoDiagnostico>
>;

const PRIMEIRA_PERGUNTA: PerguntaDiagnosticoId = "entrega-externa";

function perguntasComResposta(respostas: RespostasDoDiagnostico, opcao: OpcaoDiagnostico) {
  return perguntasDiagnostico.filter(({ id }) => respostas[id] === opcao);
}

/* Evaluated in this order:
   1. "Não é um serviço": "Não" in question 1, or "Não" in two or more questions;
   2. "Precisamos analisar melhor": "Não" in exactly one of questions 2 to 6, or any "Não sei";
   3. "É um serviço": "Sim" in all of them. */
export function obterRespostaDoDiagnostico(
  respostas: RespostasDoDiagnostico,
): RespostaDiagnosticoId {
  const naos = perguntasComResposta(respostas, "nao");
  if (respostas[PRIMEIRA_PERGUNTA] === "nao" || naos.length >= 2) return "nao-e-servico";
  if (naos.length === 1 || perguntasComResposta(respostas, "nao-tenho-certeza").length > 0) return "analisar-melhor";
  return "servico-publico";
}

/* Supporting texts of the "Precisamos analisar melhor" result: one per question answered "Não"
   (in question order). Empty for the other results. */
export function obterMotivosDoDiagnostico(respostas: RespostasDoDiagnostico): string[] {
  if (obterRespostaDoDiagnostico(respostas) !== "analisar-melhor") return [];
  return perguntasComResposta(respostas, "nao").flatMap(({ attentionReason }) => (attentionReason ? [attentionReason] : []));
}
