import type { RespostaDiagnosticoId } from "./respostas";

export type AcaoNavegavelDiagnostico = {
  label: string;
  href: string;
};

export type AcoesResultadoDiagnostico = {
  cardPrimary?: AcaoNavegavelDiagnostico;
  /* Show "continue to the next guide step"; the step (and link) depends on the flow. */
  continueGuide?: true;
};

/* Why the page's "next step" button is disabled: diagnostic not finished yet, or a result that is not a service. */
export const diagnosticoNextHints = {
  notFinished: "Conclua o diagnóstico para continuar",
  notAService: "Disponível apenas para serviços ao cidadão",
} as const;

export const acaoRefazerDiagnostico = {
  label: "Recomeçar diagnóstico",
} as const;

export const acaoVoltarInicioDiagnostico = {
  label: "Voltar para página inicial",
  href: "/",
} as const satisfies AcaoNavegavelDiagnostico;

export const acoesResultadoDiagnosticoPorId = {
  "etapa-de-outro-servico": {
    cardPrimary: {
      label: "Consultar ajuda",
      href: "/ajuda",
    },
  },
  "processo-interno": {
    cardPrimary: {
      label: "Consultar ajuda",
      href: "/ajuda",
    },
  },
  "servico-publico": {
    continueGuide: true,
  },
  autosservico: {
    continueGuide: true,
  },
  "analisar-melhor": {
    cardPrimary: {
      label: "Consultar ajuda",
      href: "/ajuda",
    },
  },
} as const satisfies Record<RespostaDiagnosticoId, AcoesResultadoDiagnostico>;
