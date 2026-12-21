export type PerguntaDiagnosticoId =
  | "entrega-externa"
  | "solicitacao-pelo-publico"
  | "entrega-concreta"
  | "servico-proprio"
  | "oferta-continua"
  | "orgao-responsavel";

export type PerguntaDiagnostico = {
  id: PerguntaDiagnosticoId;
  order: 1 | 2 | 3 | 4 | 5 | 6;
  text: string;
  /* Optional short supporting text shown below the question. */
  hint?: string;
  /* Shown on the "Precisamos analisar melhor" result when this question was answered "Não". */
  attentionReason?: string;
};

export const diagnosticoContent = {
  sectionLabel: "Diagnóstico Interativo",
  title: "Isso é mesmo um serviço?",
  description:
    "Responda as perguntas para descobrir se o que você quer cadastrar é realmente um serviço público.",
  highlights: [
    "Leva menos de 2 minutos",
    "Resultado imediato",
    "Você pode recomeçar quando quiser",
  ],
  questions: [
    {
      id: "entrega-externa",
      order: 1,
      text: "A atividade entrega algo a alguém de fora do órgão, como cidadão, empresa ou outro órgão?",
    },
    {
      id: "solicitacao-pelo-publico",
      order: 2,
      text: "Esse público pode pedir ou acessar a atividade por conta própria (solicitar, consultar, emitir, agendar), mesmo que depois passe por análise de um servidor?",
      attentionReason: "Pode ser uma atividade que o público não consegue solicitar.",
    },
    {
      id: "entrega-concreta",
      order: 3,
      text: "A entrega é algo concreto, como documento, benefício, autorização, informação, atendimento ou cadastro?",
      attentionReason: "A entrega pode não estar bem definida.",
    },
    {
      id: "servico-proprio",
      order: 4,
      text: "A atividade tem começo e fim próprios, sem ser apenas uma etapa de outro serviço?",
      attentionReason: "Pode ser uma etapa de outro serviço, e não um serviço próprio.",
    },
    {
      id: "oferta-continua",
      order: 5,
      text: "Ela é oferecida de forma contínua, e não só uma vez ou em uma ação pontual (como campanha, mutirão ou evento)?",
      attentionReason: "Pode ser uma ação pontual, e não um serviço contínuo.",
    },
    {
      id: "orgao-responsavel",
      order: 6,
      text: "Seu órgão é o responsável por oferecer essa entrega ao público?",
      attentionReason: "Pode ser um serviço de outro órgão.",
    },
  ] satisfies readonly PerguntaDiagnostico[],
} as const;

export const perguntasDiagnostico: readonly PerguntaDiagnostico[] = diagnosticoContent.questions;

export const opcoesDiagnostico = [
  { value: "sim", label: "Sim" },
  { value: "nao", label: "Não" },
  { value: "nao-tenho-certeza", label: "Não sei" },
] as const;
