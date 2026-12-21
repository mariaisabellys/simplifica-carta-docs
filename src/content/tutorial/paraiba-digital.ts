export type TutorialStepId =
  | "prepare-data"
  | "access-platform"
  | "locate-registration"
  | "fill-information"
  | "review-data"
  | "publish-service";

export type TutorialAction = {
  label: string;
  kind: "previous" | "next" | "finish";
};

const tutorialNavigation = [
  { id: "prepare-data", label: "Prepare as informações" },
  { id: "access-platform", label: "Acesse a plataforma" },
  { id: "locate-registration", label: "Localize o cadastro" },
  { id: "fill-information", label: "Cadastre as informações de sua Carta" },
  { id: "review-data", label: "Confira as informações" },
  { id: "publish-service", label: "Siga o fluxo oficial" },
] as const;

const platformPreview = {
  title: "Visão da plataforma",
  placeholder: "Aqui serão adicionados GIFs reais da seção de cadastro.",
} as const;

export const tutorialCartaDataContent = {
  title: "Informações da sua Carta",
  description:
    "Confira as informações da sua Carta. Copie os campos de texto preenchidos e selecione manualmente as opções correspondentes na plataforma oficial.",
  projection: {
    owner: "feature-012",
    source: "carta-v3",
    groupCount: 5,
    fieldDefinitionCount: 25,
    copyableTextDefinitionCount: 13,
    displayOnlyChoiceDefinitionCount: 12,
  },
  copyActionLabelTemplate: "Copiar {field}",
  emptyTextValue: "Não informado",
  emptyCollectionValue: "Nenhum item informado",
  manualChoiceNotice:
    "As opções escolhidas devem ser selecionadas manualmente na plataforma oficial.",
} as const;

export const tutorialParaibaDigitalContent = {
  completion: {
    title: "Guia concluído!",
    description: "Você concluiu a consulta ao guia. Isso não confirma cadastro, envio ou publicação do serviço.",
    guidance: "Confira o estado do serviço diretamente na plataforma oficial e siga as orientações da equipe responsável.",
    homeLabel: "Voltar ao início",
    platformLabel: "Acessar plataforma oficial",
  },
  officialPlatformUrl: "https://gestor.paraibadigital.pb.gov.br/",
  eyebrow: "Passo a passo",
  title: "Publique sua Carta de Serviço",
  /* Part of the title shown in the accent color. */
  titleHighlight: "Carta de Serviço",
  description:
    "Consulte as seis etapas para preparar e transferir manualmente as informações da Carta. Os passos da plataforma precisam ser confirmados com a equipe responsável.",
  progress: {
    title: "Progresso do tutorial",
    totalSteps: 6,
    navigation: tutorialNavigation,
    stepLabelTemplate: "Etapa {current} de {total}",
    completionLabelTemplate: "{percentage}% concluído",
    /* Compact progress panel (mobile): the current step and the collapsible step list. */
    currentStepLabel: "Etapa atual:",
    stepsLabel: "Etapas",
  },
  steps: [
    {
      id: "prepare-data",
      number: 1,
      percentage: 17,
      title: "Prepare as informações",
      description:
        "Revise a Carta com a equipe responsável pelo serviço. Este guia e os dados preparados ajudam no preenchimento manual; não enviam informações à plataforma.",
      platformPreview,
      actions: [{ label: "Próxima etapa", kind: "next" }] satisfies readonly TutorialAction[],
    },
    {
      id: "access-platform",
      number: 2,
      percentage: 33,
      title: "Acesse a plataforma",
      description: "Confirme com a equipe responsável o endereço administrativo e as permissões necessárias. Use suas credenciais institucionais apenas no ambiente oficial.",
      instructionsTitle: "Acesso institucional",
      instructions: ["A equipe responsável deve confirmar o endereço e o perfil de acesso do seu órgão.", "Não compartilhe suas credenciais neste tutorial nem em canais não oficiais."],
      platformPreview,
      actions: [
        { label: "Voltar", kind: "previous" },
        { label: "Próxima etapa", kind: "next" },
      ] satisfies readonly TutorialAction[],
    },
    {
      id: "locate-registration",
      number: 3,
      percentage: 50,
      title: "Localize o cadastro",
      description: "Os nomes dos menus podem variar conforme o perfil e a versão da plataforma. Peça à equipe responsável o caminho atualizado para iniciar ou localizar o cadastro da Carta.",
      platformPreview,
      actions: [
        { label: "Voltar", kind: "previous" },
        { label: "Próxima etapa", kind: "next" },
      ] satisfies readonly TutorialAction[],
    },
    {
      id: "fill-information",
      number: 4,
      percentage: 67,
      title: "Cadastre as informações de sua Carta",
      cartaData: tutorialCartaDataContent,
      editPrompt: "Precisa alterar alguma informação?",
      editAction: { label: "Editar na minha Carta", href: "/formulario-carta" },
      actions: [
        { label: "Voltar", kind: "previous" },
        { label: "Próxima etapa", kind: "next" },
      ] satisfies readonly TutorialAction[],
    },
    {
      id: "review-data",
      number: 5,
      percentage: 83,
      title: "Confira as informações",
      description: "Compare os dados transferidos com a Carta e confirme manualmente as opções e listas na interface oficial. Procure a equipe responsável se encontrar divergências.",
      platformPreview,
      actions: [
        { label: "Voltar", kind: "previous" },
        { label: "Próxima etapa", kind: "next" },
      ] satisfies readonly TutorialAction[],
    },
    {
      id: "publish-service",
      number: 6,
      percentage: 100,
      title: "Siga o fluxo oficial",
      description:
        "As ações disponíveis depois da conferência dependem do fluxo oficial e das permissões do seu órgão. Confirme com a equipe responsável se a ação salva, envia para análise ou publica o serviço.",
      instructionsTitle: "Como fazer",
      instructions: [
        "Siga as instruções confirmadas pela equipe responsável para concluir o cadastro.",
        "Não considere o serviço salvo, enviado para análise ou publicado sem confirmação na própria plataforma.",
      ],
      platformPreview,
      actions: [
        { label: "Voltar", kind: "previous" },
        { label: "Concluir Guia", kind: "finish" },
      ] satisfies readonly TutorialAction[],
    },
  ] as const,
} as const;

// Mantem compatibilidade com a pagina provisoria ate a implementacao da feature 011.
export const tutorialParaibaDigital = tutorialParaibaDigitalContent.steps;
