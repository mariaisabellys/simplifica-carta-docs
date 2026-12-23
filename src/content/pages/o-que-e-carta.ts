import type { PreparationInformationId } from "./organizar-informacoes";

export type ImportanceItemId = "citizen" | "public-agency" | "management";
export type FoundationItemId = "mandatory" | "published" | "updated";
export type ServiceInformationFieldId =
  | "name"
  | "description"
  | "audience"
  | "documents"
  | "steps"
  | "deadline"
  | "costs"
  | "channels"
  | "scheduling"
  | "additional-information";
export type LegalReferenceId = "law-13460" | "decree-pb-38309" | "decree-9094" | "decree-9756";
export type LegalReferenceKind = "Lei Federal" | "Decreto Estadual" | "Decreto Federal";

export type ContentItem<Id extends string> = {
  id: Id;
  title: string;
  description: string;
};

export type LegalReference = {
  id: LegalReferenceId;
  kind: LegalReferenceKind;
  number: "13.460" | "38.309" | "9.094" | "9.756";
  year: 2017 | 2018 | 2019;
  summary: string;
  actionLabel: "Consultar";
  href: `https://${string}`;
};

export const aboutCharterPageContent = {
  eyebrow: "Conceito e diretrizes",
  title: "O que é uma Carta de Serviço?",
  /* Part of the title shown in the accent color. */
  titleHighlight: "Carta de Serviço",
  description:
    "É um documento que informa ao público os serviços de um órgão: o que são, como acessar, o que levar, quanto tempo demora e quanto custa. Também apresenta os compromissos de qualidade do atendimento.",
  importance: {
    title: "Quem ganha com a Carta de Serviço?",
    description: "Informação clara facilita a vida de quem usa e de quem oferece o serviço.",
    items: [
      {
        id: "citizen",
        title: "O cidadão",
        description:
          "Ganha transparência, previsibilidade e economia de tempo ao saber exatamente quais documentos levar, quanto tempo vai demorar e onde solicitar.",
      },
      {
        id: "public-agency",
        title: "O órgão público",
        description:
          "Padroniza os fluxos de atendimento, reduz a chegada de demandas incompletas e fortalece a confiança da sociedade na instituição.",
      },
      {
        id: "management",
        title: "A gestão",
        description: "Ganha facilidade no monitoramento e na melhoria contínua dos serviços.",
      },
    ] satisfies readonly ContentItem<ImportanceItemId>[],
  },
  /* Sources: Lei nº 13.460/2017, art. 7º, and Decreto Estadual nº 38.309/2018, art. 16. */
  foundations: {
    title: "Fundamentos",
    description: "Toda Carta de Serviço precisa seguir três regras básicas.",
    items: [
      {
        id: "mandatory",
        title: "É obrigatória",
        description:
          "Órgãos e entidades do Poder Executivo estadual que atendem o público devem elaborar e divulgar a sua.",
      },
      {
        id: "published",
        title: "Fica na internet",
        description: "Deve estar disponível no portal do Governo do Estado ou no site do órgão.",
      },
      {
        id: "updated",
        title: "Precisa estar atualizada",
        description: "As informações devem ser revisadas periodicamente.",
      },
    ] satisfies readonly ContentItem<FoundationItemId>[],
  },
  information: {
    title: "O que uma Carta de Serviço deve informar?",
    description: "Conheça as informações que o público precisa encontrar em cada serviço.",
    fields: [
      { id: "name", title: "Nome do serviço", description: "Identificação direta e objetiva do serviço." },
      { id: "description", title: "O que é", description: "Descrição simplificada do serviço oferecido." },
      { id: "audience", title: "Quem pode utilizar", description: "Público com direito ou necessidade de uso." },
      { id: "documents", title: "Documentos necessários", description: "Tudo o que o público precisa apresentar." },
      { id: "steps", title: "Etapas", description: "Passos do início ao fim do serviço." },
      { id: "deadline", title: "Prazo", description: "Tempo máximo para a conclusão." },
      { id: "costs", title: "Custos", description: "Valores, taxas ou gratuidade." },
      { id: "channels", title: "Canais de atendimento", description: "Formas de acessar o serviço." },
      { id: "scheduling", title: "Agendamento", description: "Se é necessário agendar e como." },
      { id: "additional-information", title: "Informações adicionais", description: "Outras orientações relevantes." },
    ] satisfies readonly ContentItem<ServiceInformationFieldId>[],
  },
  /* Excerpt of a finished Carta. The texts are the examples of "Organizar informações" (CIN), read by id. */
  example: {
    title: "Veja na prática",
    description: "Um resumo de como fica a Carta pronta, com o serviço que emite a nova identidade.",
    label: "Exemplo de Carta de Serviço",
    fields: [
      { id: "audience", title: "Quem pode utilizar" },
      { id: "documents", title: "Documentos necessários" },
      { id: "steps", title: "Etapas" },
    ] satisfies readonly { id: PreparationInformationId; title: string }[],
    action: { label: "Ver exemplos de todos os campos", href: "/organizar-informacoes" },
  },
  legislation: {
    title: "Legislação aplicável",
    description: "Normas que orientam a Carta de Serviço.",
    references: [
      {
        id: "law-13460",
        kind: "Lei Federal",
        number: "13.460",
        year: 2017,
        summary:
          "Dispõe sobre participação, proteção e defesa dos direitos do usuário dos serviços públicos da administração pública.",
        actionLabel: "Consultar",
        href: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm",
      },
      {
        id: "decree-pb-38309",
        kind: "Decreto Estadual",
        number: "38.309",
        year: 2018,
        summary:
          "Regulamenta a Lei nº 13.460/2017 no Poder Executivo da Paraíba e define o que a Carta de Serviços ao Usuário deve informar.",
        actionLabel: "Consultar",
        href: "https://www.normasbrasil.com.br/norma/decreto-38309-2018-pb_360285.html",
      },
      {
        id: "decree-9094",
        kind: "Decreto Federal",
        number: "9.094",
        year: 2017,
        summary:
          "Regulamenta dispositivos da Lei nº 13.460/2017 e dispõe sobre simplificação do atendimento prestado aos usuários dos serviços públicos federais.",
        actionLabel: "Consultar",
        href: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9094.htm",
      },
      {
        id: "decree-9756",
        kind: "Decreto Federal",
        number: "9.756",
        year: 2019,
        summary:
          "Institui o portal único “gov.br” e dispõe sobre as regras de unificação dos canais digitais do Governo federal.",
        actionLabel: "Consultar",
        href: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/d9756.htm",
      },
    ] satisfies readonly LegalReference[],
  },
  guideCta: {
    label: "Pronto para começar?",
    title: "Siga o guia passo a passo",
    description:
      "Descubra se a sua atividade é um serviço, elabore a Carta com orientações em cada campo e veja como cadastrá-la no Paraíba Digital. O guia acompanha você em cada etapa, do início ao fim.",
    actionLabel: "Iniciar guia",
    href: "/diagnostico?origem=guia",
  },
} as const;
