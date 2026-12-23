/* Texts of the step navigation (page footer and step links). */
export const navegacaoEtapasContent = {
  /* "Explorar por etapas": right-hand footer button. */
  nextStepPrefix: "Próxima etapa:",
  /* "Iniciar guia": why the forward button is still locked. */
  lockedHints: {
    carta: "Preencha os campos obrigatórios para continuar",
  },
  /* Dialog opened by the finish button of the tutorial: texts and destination of each flow. */
  completion: {
    guia: {
      title: "Guia concluído!",
      text: "Agora você já sabe como fazer sua Carta de Serviço.",
      countdownTemplate: "Voltando em {seconds} {unit}",
      /* Screen readers only, read once. */
      redirectNotice: "Você voltará para a página inicial em {seconds} segundos. A contagem pausa enquanto você navega pelos botões.",
      leaveLabel: "Voltar ao início",
      stayLabel: "Continuar aqui",
      href: "/",
    },
    etapas: {
      title: "Tutorial concluído!",
      text: "Agora você já sabe como cadastrar sua Carta.",
      countdownTemplate: "Voltando em {seconds} {unit}",
      redirectNotice: "Você voltará para Explorar por etapas em {seconds} segundos. A contagem pausa enquanto você navega pelos botões.",
      leaveLabel: "Voltar às etapas",
      stayLabel: "Continuar aqui",
      href: "/explorar-por-etapas",
    },
  },
} as const;
