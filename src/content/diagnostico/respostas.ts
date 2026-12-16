export type RespostaDiagnosticoId =
  | "etapa-de-outro-servico"
  | "processo-interno"
  | "servico-publico"
  | "autosservico"
  | "analisar-melhor";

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
    id: "etapa-de-outro-servico",
    tone: "negativo",
    badge: "Não é um serviço separado",
    title: "Pode ser uma etapa de outro serviço",
    conclusion: "Não deve ser cadastrada como um serviço separado.",
    description:
      "A atividade parece fazer parte de um serviço maior e, sozinha, não representa uma entrega final para o público atendido. Se ela faz parte de uma sequência que resulta em uma entrega maior, deve aparecer como uma etapa desse serviço.",
  },
  {
    id: "processo-interno",
    tone: "negativo",
    badge: "Não é um serviço",
    title: "Pode ser um processo interno",
    conclusion: "Não deve ser cadastrada como serviço.",
    description:
      "A atividade parece estar relacionada ao funcionamento interno do órgão. Processos administrativos e atividades realizadas apenas pela equipe não são serviços: uma Carta de Serviço apresenta o resultado final entregue ao público atendido, como cidadãos, empresas ou instituições.",
  },
  {
    id: "servico-publico",
    tone: "positivo",
    badge: "Sim, pode ser cadastrado",
    title: "É um serviço público",
    conclusion: "Pode ser cadastrado como serviço.",
    description:
      "Com base nas suas respostas, a atividade atende aos principais critérios de um serviço público e gera uma entrega ou resultado para o público atendido.",
  },
  {
    id: "autosservico",
    tone: "positivo",
    badge: "Sim, pode ser cadastrado",
    title: "É um autosserviço",
    conclusion: "Pode ser cadastrado como serviço.",
    description:
      "Por ser um autosserviço, o resultado fica disponível ao público sem análise ou atendimento de um servidor.",
  },
  {
    id: "analisar-melhor",
    tone: "atencao",
    badge: "Atenção",
    title: "Precisamos analisar melhor",
    conclusion: "Ainda não dá para confirmar se é um serviço.",
    description:
      "Há especificidades nesta atividade que exigem uma avaliação mais detalhada. Recomendamos consultar nossos materiais complementares ou agendar um atendimento com nossa equipe.",
  },
] as const satisfies readonly RespostaDiagnostico[];

export const respostasDiagnosticoPorId = Object.fromEntries(
  respostasDiagnostico.map((resposta) => [resposta.id, resposta]),
) as Record<RespostaDiagnosticoId, RespostaDiagnostico>;
