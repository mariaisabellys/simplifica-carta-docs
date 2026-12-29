export const languageLimits = { maxSignificantWordsPerSentence: 20, sentenceReviewFromSignificantWords: 21, paragraphReviewFromVisualLines: 5 } as const;
export const languageRuleVersion = "ls-pt-BR-v2";
export const messageVersion = "msg-pt-BR-v2";
export const jargonCatalog = [
  ["utente", "cidadão ou você"], ["munícipe", "cidadão ou você"], ["cominar", "aplicar ou determinar"], ["cominado", "aplicar ou determinar"],
  ["ex vi", "remover ou explicar de forma simples"], ["a quo", "remover ou explicar de forma simples"], ["ad referendum", "remover ou explicar de forma simples"], ["preambularmente", "primeiramente ou inicialmente"],
  ["fica o requerente ciente", "você precisa saber que"], ["manifestação de vontade", "pedido ou escolha"], ["efetuar", "fazer"], ["providenciar", "resolver"], ["requerente", "solicitar"], ["protocolar", "entregar"], ["pertinente", "considerar"], ["consoante", "seguir"], ["destarte", "concluir"], ["outrossim", "acrescentar"], ["doravante", "adotar"], ["subsidiar", "apoiar"], ["usufruir", "usar"], ["imprescindível", "garantir"], ["preliminarmente", "começar"], ["viabilizar", "facilitar"], ["encaminhamento", "enviar"], ["disponibilizar", "oferecer"], ["ratificar", "confirmar"], ["deferir", "aprovar"], ["indeferir", "negar"], ["conceder", "liberar"], ["pleitear", "pedir"],
] as const;
export const significantExclusions = new Set("o a os as um uma uns umas ante após até com contra de desde em entre para perante por sem sob sobre trás ao aos à às do da dos das dum duma duns dumas no na nos nas num numa nuns numas pelo pela pelos pelas".split(" "));

export const languageMessages = {
  sentenceLength: (count: number) => `Esta frase tem ${count} palavras significativas. Use até 20 e divida a frase, se necessário.`,
  paragraphFourLines: "Este parágrafo ocupa quatro linhas. Considere dividi-lo.",
  paragraphTooLong: (lines: number) => `Este parágrafo ocupa ${lines} linhas. Divida-o em blocos de até quatro linhas.`,
  jargon: (term: string, suggestion: string) => `Revise “${term}”. Sugestão contextual: ${suggestion}. Adapte a frase sem mudar seu sentido.`,
  passiveVoice: "Este trecho pode estar na voz passiva. Verifique se é possível dizer quem faz a ação.",
  directAddress: "Considere falar diretamente com o cidadão ou usar uma orientação direta.",
  hierarchy: "A primeira frase já conta o que a pessoa precisa saber?",
  noAutomaticOccurrence: "Não encontramos ocorrências automáticas nas regras avaliadas. Conclua a revisão manual.",
  approved: "Revisão editorial concluída para os textos avaliados. Isso não comprova completude ou aprovação da Carta.",
  failed: "Não foi possível concluir esta análise. Tente revisar novamente; você pode continuar preenchendo.",
  inconclusive: (reason: string) => `Esta análise está inconclusiva: ${reason}. Não podemos confirmar este resultado. Você pode continuar.`,
  changed: "O texto mudou. Revise novamente para atualizar o resultado.",
  review: "Ainda há pontos para revisar. As sugestões não impedem continuar.",
  notApplicable: "Não há texto aplicável a esta revisão.",
  otherJargon: "Tem alguma palavra difícil ou técnica sem explicação?",
  serviceNameInfinitive: "A primeira palavra do nome do serviço deve ser um verbo de ação no infinitivo, terminado em “ar”, “er” ou “ir”.",
  serviceNameCapitals: "Use letra maiúscula só na primeira palavra, em siglas e em nomes de documentos oficiais.",
  audienceLoneWord: "Não use uma palavra solta. Diga quem pode usar o serviço e as condições de acesso.",
  audienceGeneric: (term: string) => `Evite termos genéricos como “${term}”. Diga quem pode usar o serviço e em que condições.`,
  audienceShortList: "Use lista só quando houver 3 ou mais públicos ou condições. Com menos, escreva em texto corrido.",
  audienceTooLong: (count: number) => `Este campo tem ${count} palavras significativas. O ideal é usar até 20.`,
  fieldApproved: "Parabéns, o texto está em linguagem simples.",
  activeVoice: "Dá para saber quem faz cada ação?",
  clearAddress: "A pessoa que vai usar o serviço entende o que precisa fazer?",
} as const;
