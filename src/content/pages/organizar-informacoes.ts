export type PreparationTopicId =
  | "about-service"
  | "requirements"
  | "service-flow";

export type PreparationInformationId =
  | "service-name"
  | "popular-name"
  | "service-description"
  | "audience"
  | "category"
  | "keywords"
  | "documents"
  | "steps"
  | "scheduling"
  | "deadline"
  | "recurrence"
  | "costs"
  | "additional-information";

export type PreparationExampleItem = {
  /* Name of the part, e.g. "Categoria:" or "1. Agendar atendimento" (absent for a line of plain text). */
  label?: string;
  value: string;
  /* Small tag next to the label, e.g. the type of a step ("Online", "Presencial", "Híbrida").
     Items with a tag are shown stacked: label + tag on the first line, value below. */
  tag?: string;
  /* A line of context above the filled fields (plain text, not a field). */
  note?: boolean;
};

/* One option inside "Como identificar?", e.g. "Gratuito" + its explanation. May have sub-options. */
export type GuidanceOption = {
  label: string;
  text: string;
  children?: readonly GuidanceOption[];
};

/* A block of "Como identificar?": a paragraph, or a list of options with an optional lead-in sentence. */
export type GuidanceBlock = string | { intro?: string; options: readonly GuidanceOption[] };

export type PreparationInformation = {
  id: PreparationInformationId;
  topicId: PreparationTopicId;
  title: string;
  summary: string;
  howToIdentify: readonly GuidanceBlock[];
  avoid?: string;
  prefer?: string;
  /* One part: a string. Several parts (e.g. "Categoria: … / Subcategoria: …"): one item per line. */
  example?: string | readonly PreparationExampleItem[];
  /* Extra subtopic in the "Ver orientação" panel (e.g. "Como usar letras maiúsculas e minúsculas?"),
     with the same layout as "Como identificar?": paragraphs, then an optional Prefira / Evite pair. */
  additionalGuidance?: {
    title: string;
    paragraphs: readonly string[];
    prefer?: string;
    avoid?: string;
  };
  /* Each tip is a full sentence, ending with a period. */
  tips: readonly string[];
};

export const organizeInformationPageContent = {
  title: "Organize as informações do seu serviço",
  /* Part of the title shown in the accent color. */
  titleHighlight: "informações",
  description:
    "Antes de elaborar sua Carta de Serviço, reúna as principais informações sobre o serviço. Use esta etapa como um guia para verificar o que você já sabe e o que ainda precisa descobrir",
  preparation: {
    title: "Preparação da carta",
    progressExample: "2 de 13 informadas",
    /* Counter after the number: "{n} de {total} informadas". */
    progressOf: "de",
    progressSuffix: "informadas",
    remainingOne: "Falta 1 informação para revisar",
    remainingMany: "Faltam {count} informações para revisar",
    remainingNone: "Todas as informações foram revisadas",
    /* Compact progress panel (mobile): the current topic, after the counter. */
    currentTopicLabel: "Tópico atual:",
  },
  /* Information card: status pill (unmarked / marked) and the example line. */
  card: {
    pending: "Já tenho essa informação",
    marked: "Informação reunida",
    exampleLabel: "Exemplo de preenchimento",
    /* Button that opens the example popup, and the popup close button (screen readers). */
    exampleButton: "Ver exemplo",
    exampleClose: "Fechar exemplo",
  },
  /* Tip at the end of the page. */
  tip: {
    label: "Dica importante",
    title: "Não se preocupe em escrever os textos agora.",
    text: "Na próxima etapa, vamos ajudar você a elaborar e melhorar cada informação com orientações em tempo real.",
  },
  topicsLabel: "Tópicos",
  /* Navigation between topics at the bottom of the topic card (the last topic has no "Próximo tópico"). */
  topicNavigation: {
    back: "Voltar",
    next: "Próximo tópico",
  },
  topics: [
    { id: "about-service", title: "Sobre o serviço" },
    { id: "requirements", title: "O que é necessário" },
    { id: "service-flow", title: "Como o serviço funciona" },
  ] as const,
  /* Running example of every field: the Carteira de Identidade Nacional (CIN).
     Rules: "Guia de Carta de Serviço para Gesedianos". Examples without quotation marks. */
  information: [
    {
      id: "service-name",
      topicId: "about-service",
      title: "Nome do serviço",
      summary: "Defina qual ação o público poderá realizar no serviço.",
      example: "Emitir Carteira de Identidade Nacional (CIN)",
      howToIdentify: [
        "O nome diz o que a pessoa, empresa ou instituição pode fazer com o serviço. Comece com um verbo no infinitivo, como solicitar, emitir, consultar, agendar, renovar ou cadastrar.",
      ],
      prefer: "Emitir Carteira de Identidade Nacional (CIN)",
      avoid: "Emissão de Carteira de Identidade Nacional",
      additionalGuidance: {
        title: "Como usar letras maiúsculas e minúsculas?",
        paragraphs: [
          "Use letra maiúscula só na primeira palavra do nome, em siglas e em nomes oficiais de documentos, programas ou instituições.",
          "Termos genéricos ficam em letra minúscula.",
        ],
        prefer: "Solicitar segunda via da Carteira de Identidade Nacional (CIN)",
        avoid: "Solicitar Segunda Via Da Carteira De Identidade",
      },
      tips: [
        "Troque substantivos como “emissão” ou “solicitação” pelo verbo: “emitir”, “solicitar”.",
        "Use até 7 palavras. Os detalhes vão no campo “O que é o serviço”.",
        "Escreva a sigla por extenso e coloque a sigla entre parênteses.",
        "Não use nomes de sistemas, setores ou códigos internos.",
      ],
    },
    {
      id: "popular-name",
      topicId: "about-service",
      title: "Nome popular",
      summary: "Informe outro nome pelo qual o serviço é conhecido pelo público.",
      howToIdentify: [
        "Pense em como as pessoas procuram ou chamam o serviço no dia a dia, sem termos técnicos. Informe um único nome popular, diferente do nome oficial.",
      ],
      prefer: "Tirar a nova identidade",
      avoid: "Expedição de documento de identificação civil",
      example: "Tirar a nova identidade",
      tips: [
        "Pense em como alguém pediria o serviço a um amigo.",
        "Não repita o nome oficial nem invente nomes que ninguém usa.",
        "Se não houver nome popular, deixe o campo vazio.",
      ],
    },
    {
      id: "service-description",
      topicId: "about-service",
      title: "O que é o serviço",
      summary: "Explique o que o serviço oferece e qual resultado o público pode obter.",
      howToIdentify: [
        "Explique de forma direta o que o público recebe ou consegue com o serviço. Não descreva o trabalho interno da equipe e não precisa citar o nome do órgão. O ideal é usar até 20 palavras.",
      ],
      prefer: "Permite tirar a nova carteira de identidade, com número único válido em todo o Brasil.",
      avoid: "O órgão realiza a coleta biométrica e a expedição do documento de identificação civil.",
      example: "Permite tirar a Carteira de Identidade Nacional (CIN), a nova identidade com número único válido em todo o Brasil.",
      tips: [
        "Comece pelo resultado, sem introduções longas.",
        "Não repita o nome do serviço.",
        "Não descreva as etapas neste campo.",
      ],
    },
    {
      id: "audience",
      topicId: "about-service",
      title: "Quem pode utilizar?",
      summary: "Informe quem pode solicitar, acessar ou utilizar o serviço.",
      howToIdentify: [
        "Diga quem pode usar o serviço e quais condições precisa cumprir. O público pode ser formado por pessoas, empresas ou instituições.",
        {
          intro: "Escolha o formato pelo número de públicos:",
          options: [
            { label: "Texto corrido:", text: "quando há um único público, mesmo com mais de uma condição, ou um público e quem pode representá-lo." },
            { label: "Lista:", text: "quando há 3 ou mais públicos ou condições diferentes. Use um item para cada grupo, com a condição dele." },
          ],
        },
      ],
      prefer: "Brasileiros de qualquer idade. Menores de 16 anos vão acompanhados do pai, da mãe ou do responsável legal.",
      avoid: "Cidadão",
      example: "Brasileiros de qualquer idade. Menores de 16 anos vão acompanhados do pai, da mãe ou do responsável legal.",
      tips: [
        "Nunca use uma palavra solta, como “Cidadão” ou “Servidor”.",
        "Mostre aqui as condições importantes, não só nos documentos ou nas etapas.",
        "Não coloque a lista de documentos neste campo.",
        "O ideal é usar até 20 palavras.",
      ],
    },
    {
      id: "category",
      topicId: "about-service",
      title: "Categoria do serviço",
      summary: "Escolha o tema que melhor representa o serviço.",
      howToIdentify: [
        "Pense na finalidade do serviço e na necessidade que ele atende, e não apenas no órgão responsável.",
        {
          intro: "A classificação tem três níveis:",
          options: [
            { label: "Categoria:", text: "o tema mais amplo do serviço." },
            { label: "Subcategoria:", text: "a área dentro da categoria." },
            { label: "Tópico:", text: "o assunto mais específico, se houver." },
          ],
        },
      ],
      prefer: "Classificar pelo assunto e pela necessidade atendida.",
      avoid: "Escolher a categoria só porque ela tem relação com o órgão responsável.",
      example: [
        { label: "Categoria:", value: "Justiça e Segurança" },
        { label: "Subcategoria:", value: "Nacionalidade, Estadia e Outros Direitos" },
        { label: "Tópico:", value: "Documentos de identificação" },
      ],
      tips: [
        "Escolha a categoria mais próxima da finalidade principal.",
        "Evite categorias amplas quando houver uma opção mais adequada.",
        "Deixe o tópico vazio se a subcategoria já for específica.",
      ],
    },
    {
      id: "keywords",
      topicId: "about-service",
      title: "Palavras-chave",
      summary: "Cadastre os termos que ajudam o público a encontrar o serviço na busca do portal.",
      howToIdentify: [
        "Pense nas palavras que as pessoas digitariam na busca, mesmo sem saber o nome oficial do serviço.",
        "Inclua siglas, sinônimos, o nome antigo do documento e o nome popular.",
      ],
      prefer: "CIN, RG, identidade, nova identidade, segunda via",
      avoid: "Atendimento, documento, requerimento",
      example: "CIN, RG, identidade, carteira de identidade, nova identidade, segunda via",
      tips: [
        "Use palavras soltas, não frases.",
        "Prefira termos ligados à finalidade do serviço.",
        "Não repita variações da mesma palavra sem necessidade.",
      ],
    },
    {
      id: "additional-information",
      topicId: "about-service",
      title: "Informações adicionais",
      summary:
        "Inclua informações importantes que ajudam o público a utilizar o serviço, mas que não pertencem aos outros campos.",
      howToIdentify: [
        "Use este campo só para regras extras que não cabem nos outros campos, como legislação, validade, exceções ou outras orientações importantes.",
      ],
      prefer: "A validade da CIN depende da idade de quem tira o documento.",
      avoid: "Repetir documentos, etapas, prazos ou custos que já estão em outros campos.",
      example:
        "A validade da CIN depende da idade: 5 anos até 11 anos, 10 anos de 12 a 59 anos e indeterminada a partir dos 60 anos. O RG antigo vale até 2032.",
      tips: [
        "Se a informação cabe em outro campo, coloque nele.",
        "Pode incluir a legislação do serviço.",
        "Explique exceções e condições importantes.",
        "Se houver isenção de taxa, explique aqui quem tem direito.",
      ],
    },
    {
      id: "documents",
      topicId: "requirements",
      title: "Documentos necessários",
      summary: "Informe os documentos que o público precisa apresentar ou enviar.",
      howToIdentify: [
        "Liste só os documentos exigidos por lei, sempre em tópicos. Use nomes conhecidos e informe a validade ou o formato no próprio item.",
        "Se um documento for exigido só em alguns casos, escreva a condição em negrito antes dele.",
      ],
      prefer: "Certidão de nascimento ou de casamento (original);",
      avoid: "Documentação pessoal",
      example: [
        { value: "Certidão de nascimento ou de casamento (original);" },
        { value: "Cadastro de Pessoas Físicas (CPF) em situação regular." },
        { value: "Para menores de 16 anos: documento de identidade com foto do responsável legal." },
      ],
      tips: [
        "Não peça documentos que o órgão já tem ou pode consultar.",
        "Diga se aceita cópia ou só original, e se aceita versão digital.",
        "Escreva a sigla por extenso na primeira vez: Cadastro de Pessoas Físicas (CPF).",
        "Termine cada item com ponto e vírgula e o último com ponto.",
      ],
    },
    {
      id: "costs",
      topicId: "requirements",
      title: "Custos",
      summary: "Informe se o serviço é gratuito ou se possui algum valor a ser pago.",
      howToIdentify: [
        "Verifique se há cobrança para usar o serviço ou concluir alguma etapa.",
        {
          intro: "Você pode encontrar três situações:",
          options: [
            { label: "Gratuito:", text: "não há cobrança. Informe só que é gratuito." },
            { label: "Taxa fixa:", text: "existe um valor definido. Informe só que tem taxa e o valor, sem outras informações." },
            { label: "Taxa sob consulta:", text: "o valor depende de alguma condição. Informe que é sob consulta e coloque o link de onde consultar." },
          ],
        },
      ],
      prefer: "Gratuito",
      avoid: "A primeira via é gratuita. A segunda via tem taxa, paga por boleto antes do atendimento.",
      example: [
        { label: "Custo:", value: "Gratuito" },
      ],
      tips: [
        "Mesmo que pareça óbvio, informe quando o serviço for gratuito.",
        "Para taxa fixa, informe só o valor, como R$ 30,00.",
        "Para taxa sob consulta, coloque o link da página onde consultar o valor.",
        "Não explique forma de pagamento neste campo.",
      ],
    },
    {
      id: "steps",
      topicId: "service-flow",
      title: "Etapas do serviço",
      summary: "Mostre o que o público precisa fazer, do início até receber o resultado.",
      howToIdentify: [
        "Cada etapa é uma ação do público. O título começa com verbo no infinitivo (agendar, pagar, receber) e a descrição com verbo no imperativo (acesse, compareça, retire).",
        {
          intro: "Classifique cada etapa:",
          options: [
            { label: "Online:", text: "feita só pela internet, em um site, sistema ou aplicativo." },
            { label: "Presencial:", text: "exige ir a um local de atendimento." },
            { label: "Híbrida:", text: "pode ser feita das duas formas. Separe as duas opções na descrição." },
          ],
        },
        "A última etapa diz onde e como o público recebe o resultado.",
      ],
      prefer: "Receber a CIN: retire a carteira na mesma unidade, com o protocolo.",
      avoid: "Aguarde a análise.",
      example: [
        { label: "1. Agendar atendimento", tag: "Online", value: "Acesse o Paraíba Digital e escolha a unidade, o dia e o horário." },
        { label: "2. Comparecer ao atendimento", tag: "Presencial", value: "Vá à unidade no dia marcado, com os documentos originais, para tirar a foto e coletar as digitais." },
        { label: "3. Receber a CIN", tag: "Híbrida", value: "Online: baixe a versão digital no aplicativo gov.br.\nPresencial: retire a carteira na mesma unidade, com o protocolo." },
      ],
      tips: [
        "Nunca termine com “Aguarde a análise”.",
        "Use uma ação principal por etapa.",
        "Não transforme atividades internas do órgão em etapas, como “conferir documentos”.",
        "Diga quando uma etapa vale só em alguns casos.",
      ],
    },
    {
      id: "scheduling",
      topicId: "service-flow",
      title: "Agendamento",
      summary:
        "Informe se o público precisa agendar antes de utilizar o serviço ou realizar alguma de suas etapas.",
      howToIdentify: [
        "Verifique se é preciso reservar uma data ou um horário antes do atendimento. Se houver, informe se o agendamento é online, presencial ou os dois.",
        {
          intro: "Se for online, veja onde o agendamento acontece. No Paraíba Digital, isso é o campo Local do agendamento:",
          options: [
            { label: "Interno:", text: "o agendamento é feito no próprio Paraíba Digital." },
            {
              label: "Externo:",
              text: "o órgão usa outro sistema ou site. Informe o link e escolha, no campo Link do agendamento, como ele aparece:",
              children: [
                { label: "Integrado:", text: "a página de agendamento abre dentro do Paraíba Digital." },
                { label: "Externo:", text: "o público é levado para o outro site, em uma nova página." },
              ],
            },
          ],
        },
      ],
      prefer: "Para marcar seu atendimento, acesse o agendamento no Paraíba Digital.",
      avoid: "Para agendar, clique aqui.",
      example: [
        { label: "Precisa agendar?", value: "Sim" },
        { label: "Tipo de agendamento:", value: "Online" },
        { label: "Local do agendamento:", value: "Interno" },
      ],
      tips: [
        "Marque todas as formas de agendamento disponíveis.",
        "Se o local for Externo, confira se o link está correto e escolha entre Integrado ou Externo.",
        "No texto, coloque o link em palavras que dizem o destino, sem “clique aqui” e sem endereço solto.",
        "Se não houver agendamento, marque “Não” e siga para a próxima informação.",
      ],
    },
    {
      id: "deadline",
      topicId: "service-flow",
      title: "Prazo",
      summary: "Informe quanto tempo pode levar para o público receber o resultado do serviço.",
      howToIdentify: [
        "Informe o tempo máximo entre o pedido e a entrega do resultado, só com o número exato e a unidade, como dias úteis ou dias corridos. Não use “até” nem intervalos. Se não houver prazo máximo, deixe o campo em branco.",
      ],
      prefer: "15 dias úteis",
      avoid: "Até 15 dias úteis, conforme a demanda",
      example: [
        { label: "Prazo:", value: "15" },
        { label: "Tipo de prazo:", value: "Dias úteis" },
      ],
      tips: [
        "Informe o prazo máximo, e não a média.",
        "Escreva só o número, sem “até”, “cerca de” ou intervalos.",
        "Quando o resultado sai na hora, informe “Imediato”.",
        "Se o prazo mudar conforme o canal, informe cada um.",
      ],
    },
    {
      id: "recurrence",
      topicId: "service-flow",
      title: "Recorrência",
      summary: "Informe se o serviço precisa ser realizado novamente após determinado período.",
      howToIdentify: [
        "Veja se a pessoa, empresa ou instituição precisa repetir o serviço de tempos em tempos.",
        {
          intro: "Se for recorrente, reúna duas informações:",
          options: [
            { label: "Tipo de recorrência:", text: "a unidade de tempo, como dia, mês ou ano." },
            { label: "Quantidade:", text: "o intervalo entre uma vez e outra." },
          ],
        },
        "Esta informação é complementar: o formulário da Carta deste manual não tem campo de recorrência.",
      ],
      example: [
        { value: "A CIN de quem tem de 12 a 59 anos vale 10 anos:", note: true },
        { label: "Tipo de recorrência:", value: "Ano" },
        { label: "Quantidade:", value: "10" },
      ],
      tips: [
        "Não confunda com prazo: o prazo é quanto tempo leva para receber o resultado; a recorrência é quando o serviço precisa ser feito de novo.",
        "Se não há um período definido para repetir, o serviço não é recorrente.",
      ],
    },
  ] satisfies readonly PreparationInformation[],
} as const;
