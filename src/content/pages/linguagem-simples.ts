import { jargonCatalog, languageLimits } from "../validation/linguagem-simples.ts";
import { organizeInformationPageContent } from "./organizar-informacoes.ts";

const serviceName = organizeInformationPageContent.information.find((item) => item.id === "service-name");

/* Everyday replacements shown on the page, taken from the same catalog the language review uses. */
const jargonExamples = ["efetuar", "disponibilizar", "deferir", "indeferir", "ratificar", "pleitear"] as const;

export type PlainLanguagePrinciple = {
  id: string;
  title: string;
  description: string;
  avoid?: string;
  prefer?: string;
};

export const plainLanguagePageContent = {
  sectionLabel: "Escrita da Carta",
  title: "Linguagem simples",
  /* Part of the title shown in the accent color. */
  titleHighlight: "simples",
  description:
    "Linguagem simples é um jeito de escrever para que a pessoa encontre, entenda e use a informação já na primeira leitura.",
  why: {
    title: "Por que usar na Carta de Serviços?",
    items: [
      { id: "understand", title: "O cidadão entende sozinho", description: "Com instruções claras, a pessoa sabe o que fazer sem precisar pedir ajuda." },
      { id: "less-doubt", title: "Menos dúvidas no atendimento", description: "Textos diretos evitam pedidos incompletos, retornos e retrabalho." },
      { id: "find", title: "Serviço mais fácil de encontrar", description: "Nomes com palavras do dia a dia aparecem quando a pessoa busca pelo serviço." },
    ],
  },
  principles: {
    title: "Como escrever",
    items: [
      {
        id: "infinitive",
        title: "Comece o nome do serviço com um verbo",
        description: "Use um verbo no infinitivo que diga o que a pessoa vai fazer: Solicitar, Emitir, Consultar, Agendar.",
        avoid: serviceName?.avoid,
        prefer: serviceName?.prefer,
      },
      {
        id: "short-sentences",
        title: "Escreva frases curtas",
        description: `Use até ${languageLimits.maxSignificantWordsPerSentence} palavras significativas por frase. Se passar disso, divida a frase.`,
        avoid: "“O cidadão que desejar solicitar o documento deverá comparecer à unidade de atendimento munido de documento de identificação com foto.”",
        prefer: "“Vá até a unidade de atendimento. Leve um documento de identificação com foto.”",
      },
      {
        id: "direct",
        title: "Fale diretamente com o cidadão",
        description: "Escreva como quem orienta uma pessoa: use “você” ou verbos que indicam a ação.",
        avoid: "“O requerente deverá apresentar comprovante de residência.”",
        prefer: "“Apresente um comprovante de residência.”",
      },
      {
        id: "active-voice",
        title: "Diga quem faz a ação",
        description: "Prefira a voz ativa. Ela deixa claro quem é responsável por cada etapa.",
        avoid: "“O pedido será analisado em até 5 dias úteis.”",
        prefer: "“A secretaria analisa o pedido em até 5 dias úteis.”",
      },
      {
        id: "jargon",
        title: "Troque termos técnicos por palavras do dia a dia",
        description: "Se precisar usar um termo técnico ou uma sigla, explique o que significa na primeira vez.",
      },
      {
        id: "capitals",
        title: "Evite letras maiúsculas em todas as palavras",
        description: "Use maiúscula só no início da frase e em nomes próprios. Texto todo em maiúsculas é mais difícil de ler.",
        avoid: "“Solicitar Segunda Via Do Certificado”",
        prefer: "“Solicitar segunda via do certificado”",
      },
    ] satisfies readonly PlainLanguagePrinciple[],
  },
  jargon: {
    title: "Exemplos de troca",
    items: jargonCatalog.filter(([term]) => (jargonExamples as readonly string[]).includes(term)).map(([term, replacement]) => ({ term, replacement })),
  },
  help: {
    title: "Como o Simplifica Carta ajuda",
    description:
      "Enquanto você preenche a Carta, o formulário mostra sugestões de melhoria nos campos. Ao clicar em “Revisar Carta”, a revisão de linguagem aponta frases longas, termos técnicos e outros pontos para conferir.",
    actionLabel: "Voltar para Elaborar a Carta",
    actionHref: "/formulario-carta",
  },
} as const;
