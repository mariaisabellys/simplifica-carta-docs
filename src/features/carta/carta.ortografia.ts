/* Spelling and grammar corrections for "Sugestão de melhoria" (Elaborar a Carta).
   Works offline with a curated list: common misspellings and missing accents seen in Cartas de Serviço,
   plus mechanical fixes (spaces, punctuation, repeated words, capital letter at the start of sentences).
   Conservative on purpose: words that are also valid without accent (e.g. "analise", "publico", "valido") are not changed. */

export type CorrecaoTexto = { de: string; para: string; motivo: "ortografia" | "gramatica" };

/* Wrong form (lowercase) → right form. */
const palavrasErradas: Record<string, string> = {
  // Missing accent or cedilla (only words that do not exist without it).
  servico: "serviço", servicos: "serviços", solicitacao: "solicitação", solicitacoes: "solicitações", informacao: "informação",
  informacoes: "informações", documentacao: "documentação", certidao: "certidão", certidoes: "certidões", emissao: "emissão",
  renovacao: "renovação", inscricao: "inscrição", inscricoes: "inscrições", cidadao: "cidadão", cidadaos: "cidadãos",
  orgao: "órgão", orgaos: "órgãos", nao: "não", entao: "então", tambem: "também", voce: "você", voces: "vocês",
  apos: "após", atraves: "através", endereco: "endereço", enderecos: "endereços", numero: "número", ultima: "última", ultimas: "últimas",
  disponivel: "disponível", disponiveis: "disponíveis", responsavel: "responsável", responsaveis: "responsáveis",
  possivel: "possível", impossivel: "impossível", horario: "horário", horarios: "horários", formulario: "formulário",
  formularios: "formulários", unico: "único", periodo: "período", conteudo: "conteúdo", obrigatorio: "obrigatório",
  obrigatoria: "obrigatória", obrigatorios: "obrigatórios", obrigatorias: "obrigatórias", necessario: "necessário",
  necessaria: "necessária", necessarios: "necessários", necessarias: "necessárias", comprovacao: "comprovação",
  identificacao: "identificação", habilitacao: "habilitação", educacao: "educação", saude: "saúde", previdencia: "previdência",
  residencia: "residência", experiencia: "experiência", eletronico: "eletrônico", eletronica: "eletrônica", rapido: "rápido",
  tecnico: "técnico", juridica: "jurídica", juridico: "jurídico", fisica: "física", fisicas: "físicas", util: "útil",
  uteis: "úteis", gratis: "grátis", email: "e-mail", aplicacao: "aplicação", autorizacao: "autorização", declaracao: "declaração",
  avaliacao: "avaliação", atencao: "atenção", situacao: "situação", condicao: "condição", condicoes: "condições",
  familia: "família", familias: "famílias", beneficio: "benefício",
  beneficios: "benefícios", publicos: "públicos", sabado: "sábado", sabados: "sábados",
  // Common misspellings.
  nescessario: "necessário", nescessário: "necessário", nescessária: "necessária", nessesario: "necessário",
  nessessário: "necessário", nececario: "necessário", excessão: "exceção", excesão: "exceção", excessao: "exceção",
  concerteza: "com certeza", derrepente: "de repente", porisso: "por isso", atravez: "através", atráves: "através",
  menas: "menos", impecilho: "empecilho", previlégio: "privilégio", beneficiente: "beneficente", seje: "seja",
  sejem: "sejam", esteje: "esteja", estejem: "estejam", advinhar: "adivinhar", previnir: "prevenir",
  reinvindicar: "reivindicar", analizar: "analisar", pesquizar: "pesquisar", paralizar: "paralisar", enchergar: "enxergar",
  ezame: "exame", exitar: "hesitar", obcessão: "obsessão", ancioso: "ansioso", agradeco: "agradeço", deverao: "deverão",
  poderao: "poderão", serao: "serão", estao: "estão", sao: "são", isencao: "isenção",
};

/* Phrases (more than one word) wrong → right. */
const frasesErradas: [RegExp, string][] = [
  [/(?<![\p{L}\p{M}])a nível de(?![\p{L}\p{M}])/giu, "em relação a"],
  [/(?<![\p{L}\p{M}])afim de(?![\p{L}\p{M}])/giu, "a fim de"],
];

const wordPattern = /[\p{L}\p{M}]+/gu;

function manterCaixa(original: string, correta: string): string {
  if (original === original.toLocaleUpperCase("pt-BR") && original.length > 1) return correta.toLocaleUpperCase("pt-BR");
  if (original[0] !== original[0].toLocaleLowerCase("pt-BR")) return correta[0].toLocaleUpperCase("pt-BR") + correta.slice(1);
  return correta;
}

export type CorrecaoOpcoes = {
  /* Prose (paragraphs): also capitalize the first letter of each sentence. */
  prosa?: boolean;
};

/* Returns the corrected text and the list of corrections (empty when nothing changes). */
export function corrigirTexto(texto: string, opcoes: CorrecaoOpcoes = {}): { texto: string; correcoes: CorrecaoTexto[] } {
  const correcoes: CorrecaoTexto[] = [];
  if (!texto.trim()) return { texto, correcoes };
  let saida = texto;

  // URLs and e-mails stay as they are: protect them before any change.
  const protegidos: string[] = [];
  saida = saida.replace(/\b(?:https?:\/\/|www\.)\S+|[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.(?:br|com|org|net|gov)\b|\b[\w-]+(?:\.[\w-]+)*\.(?:gov|com|org|net)(?:\.br)?\b\S*/giu, (match) => { protegidos.push(match); return `\u0000${protegidos.length - 1}\u0000`; });

  for (const [pattern, certo] of frasesErradas) {
    saida = saida.replace(pattern, (match) => { const para = manterCaixa(match, certo); correcoes.push({ de: match, para, motivo: "ortografia" }); return para; });
  }

  saida = saida.replace(wordPattern, (palavra) => {
    const certa = palavrasErradas[palavra.normalize("NFC").toLocaleLowerCase("pt-BR")];
    if (!certa || certa === palavra.toLocaleLowerCase("pt-BR")) return palavra;
    const para = manterCaixa(palavra, certa);
    if (para === palavra) return palavra;
    correcoes.push({ de: palavra, para, motivo: "ortografia" });
    return para;
  });

  const gramatica = (pattern: RegExp, replace: (match: string, ...groups: string[]) => string) => {
    saida = saida.replace(pattern, (match: string, ...rest: unknown[]) => {
      const para = replace(match, ...(rest.filter((item) => typeof item === "string") as string[]));
      if (para !== match) correcoes.push({ de: match, para, motivo: "gramatica" });
      return para;
    });
  };
  // Repeated word: "de de" → "de".
  gramatica(/(?<![\p{L}\p{M}])([\p{L}\p{M}]+)(\s+)\1(?![\p{L}\p{M}])/giu, (_match, word) => word);
  // Space before punctuation: "serviço ," → "serviço,".
  gramatica(/[ \t]+([,.;:!?])/gu, (_match, mark) => mark);
  // Missing space after punctuation before a letter: "serviço,com" → "serviço, com" (numbers like 30,00 are not touched).
  gramatica(/([,;!?])(?=\p{L})/gu, (mark) => `${mark} `);
  // Missing space after a period between two words: "serviço.Acesse" → "serviço. Acesse" (not "S.A." or "n.º").
  gramatica(/(\p{Ll}{2})\.(?=\p{L}{2})/gu, (_match, end) => `${end}. `);
  // Several spaces → one.
  gramatica(/[ \t]{2,}/gu, () => " ");

  if (opcoes.prosa) {
    // Capital letter at the start of the text and after ". ", "! ", "? ".
    gramatica(/(^\s*|(?<!\betc)[.!?]\s+)(\p{Ll})/gu, (_match, before, letter) => before + letter.toLocaleUpperCase("pt-BR"));
  }

  saida = saida.replace(/\u0000(\d+)\u0000/gu, (_match, index) => protegidos[Number(index)]);
  return { texto: saida, correcoes };
}

/* One message per spelling correction, plus one for all punctuation, spacing and capital-letter fixes. */
export function mensagensCorrecao(correcoes: readonly CorrecaoTexto[]): string[] {
  const ortografia = correcoes.filter(({ motivo }) => motivo === "ortografia").map(({ de, para }) => `Corrija “${de}” para “${para}”.`);
  const gramatica = correcoes.some(({ motivo }) => motivo === "gramatica") ? ["Ajuste a pontuação, os espaços e as letras maiúsculas no início das frases."] : [];
  return [...new Set(ortografia), ...gramatica];
}
