export type TutorialStepId =
  | "access-platform"
  | "log-in"
  | "locate-registration"
  | "fill-information"
  | "review-data"
  | "publish-service";

export type TutorialAction = {
  label: string;
  kind: "previous" | "next" | "finish";
};

const tutorialNavigation = [
  { id: "access-platform", label: "Acesse a plataforma" },
  { id: "log-in", label: "Faça login" },
  { id: "locate-registration", label: "Localize o cadastro" },
  { id: "fill-information", label: "Cadastre as informações de sua Carta" },
  { id: "review-data", label: "Confira as informações" },
  { id: "publish-service", label: "Envie para análise" },
] as const;

const platformPreview = {
  title: "Visão da plataforma",
  placeholder: "Aqui serão adicionados GIFs reais da seção de cadastro.",
} as const;

export const tutorialCartaDataContent = {
  title: "Informações da sua Carta",
  description:
    "Confira as informações da sua Carta. Copie os textos preenchidos e, nos campos de seleção, marque a mesma opção na plataforma oficial.",
  /* Highlight card, always shown (complete or incomplete Carta). */
  tip: {
    label: "Dica importante",
    title: "Publique primeiro e complemente depois",
    text: "O Paraíba Digital tem um tempo máximo para inserir as informações. Se esse tempo acabar, você pode perder o que já preencheu. Por isso, não cadastre tudo de uma vez: publique a Carta com as primeiras informações e depois edite para completar o restante.",
  },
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
    "Siga as seis etapas para cadastrar as informações da sua Carta no Paraíba Digital. Em caso de dúvida sobre a plataforma, fale com a equipe responsável.",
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
      id: "access-platform",
      number: 1,
      percentage: 17,
      title: "Acesse a plataforma",
      description: "Clique na imagem abaixo para abrir o Paraíba Digital.",
      /* The picture is the link to officialPlatformUrl (new tab). */
      accessImage: { alt: "Abrir o Paraíba Digital" },
      actions: [{ label: "Próxima etapa", kind: "next" }] satisfies readonly TutorialAction[],
    },
    {
      id: "log-in",
      number: 2,
      percentage: 33,
      title: "Faça login",
      description: "Use suas credenciais institucionais para acessar o sistema.",
      instructionsTitle: "Como fazer",
      instructions: [
        "Informe seu usuário institucional no campo correspondente.",
        'Digite sua senha e clique em "Entrar".',
        "Aguarde o redirecionamento para a página de Carta de Serviços.",
      ],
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
      description: "Encontre a seção de cadastro de novos serviços no menu interno.",
      instructionsTitle: "Como fazer",
      instructions: [
        'No painel esquerdo, clique em "Carta de Serviços" para expandir o menu.',
        'Clique em "Serviços" para abrir a página de cadastro.',
        'Clique no botão "Novo Serviço" para começar o cadastro.',
      ],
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
      description: "Antes de finalizar, revise todos os dados cadastrados. Erros de redação e links quebrados dificultam o acesso do público ao serviço.",
      instructionsTitle: "Como fazer",
      instructions: [
        "Verifique se o nome e a descrição do serviço estão claros e seguem as diretrizes do guia.",
        "Revise os documentos necessários e as etapas do serviço: devem estar completos, na ordem certa e em linguagem simples.",
        "Confira os prazos, os canais de atendimento e se os links funcionam.",
      ],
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
      title: "Envie para análise",
      description: "Esta é a etapa final. Ao salvar, as informações vão para a equipe de Serviços Digitais, que analisa e publica o serviço no Paraíba Digital.",
      instructionsTitle: "Como fazer",
      instructions: [
        'Clique em "Salvar", no canto inferior direito da plataforma.',
        "Aguarde a análise. Se forem necessários ajustes, você receberá orientações.",
        'Para editar ou completar as informações, encontre o serviço na lista, clique nos três pontinhos em "Ações" e depois em "Editar".',
        "Após a aprovação, a equipe de Serviços Digitais publica o serviço.",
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
