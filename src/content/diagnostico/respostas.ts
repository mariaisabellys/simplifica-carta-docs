export type RespostaDiagnosticoId =
  | "nao-e-servico"
  | "analisar-melhor"
  | "servico-publico";

/* How the result answers "is it a service?": positive (can be registered), attention (unsure), negative (not a service). */
export type TomRespostaDiagnostico = "positivo" | "atencao" | "negativo";

export type RespostaDiagnostico = {
  id: RespostaDiagnosticoId;
  tone: TomRespostaDiagnostico;
  /* Short direct answer, shown as a badge above the title. */
  badge: string;
  title: string;
  /* The conclusion, shown first (bold), then the explanation. */
  conclusion: string;
  description: string;
};

export const respostasDiagnostico = [
  {
    id: "nao-e-servico",
    tone: "negativo",
    badge: "Fora dos critérios",
    title: "Não é um serviço",
    conclusion: "Não deve ser cadastrada como serviço.",
    description:
      "Com base nas suas respostas, a atividade não atende aos principais critérios de um serviço público. Uma Carta de Serviço apresenta uma entrega contínua, oferecida pelo seu órgão ao público, que pode ser solicitada por quem precisa dela.",
  },
  {
    id: "analisar-melhor",
    tone: "atencao",
    badge: "Resultado inconclusivo",
    title: "Precisamos analisar melhor",
    conclusion: "Ainda não dá para confirmar se é um serviço.",
    description:
      "Há especificidades nesta atividade que exigem uma avaliação mais detalhada. Recomendamos consultar nossos materiais complementares ou agendar um atendimento com nossa equipe.",
  },
  {
    id: "servico-publico",
    tone: "positivo",
    badge: "Dentro dos critérios",
    title: "É um serviço",
    conclusion: "Pode ser cadastrado como serviço.",
    description:
      "Com base nas suas respostas, a atividade atende aos principais critérios de um serviço público e gera uma entrega ou resultado para o público atendido.",
  },
] as const satisfies readonly RespostaDiagnostico[];

export const respostasDiagnosticoPorId = Object.fromEntries(
  respostasDiagnostico.map((resposta) => [resposta.id, resposta]),
) as Record<RespostaDiagnosticoId, RespostaDiagnostico>;
