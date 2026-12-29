/* "Sugestão de melhoria" for the service name: the name should start with a verb in the infinitive.
   Conservative on purpose: it only suggests when the first word is a known imperative
   ("Consulte …") or a known action noun followed by "de/da/do/das/dos/para" ("Emissão de …").
   Anything else (program names such as "Cadastro Único") gets no suggestion. */

const imperativos: Record<string, string> = {
  abra: "abrir", acesse: "acessar", acompanhe: "acompanhar", agende: "agendar", altere: "alterar", atualize: "atualizar",
  cadastre: "cadastrar", cancele: "cancelar", comunique: "comunicar", consulte: "consultar", declare: "declarar",
  denuncie: "denunciar", emita: "emitir", envie: "enviar", faça: "fazer", imprima: "imprimir", informe: "informar",
  inscreva: "inscrever", "inscreva-se": "inscrever-se", matricule: "matricular", obtenha: "obter", pague: "pagar",
  peça: "pedir", registre: "registrar", renove: "renovar", requeira: "requerer", retire: "retirar", solicite: "solicitar",
  transfira: "transferir",
};

const substantivos: Record<string, string> = {
  acompanhamento: "acompanhar", agendamento: "agendar", alteração: "alterar", atualização: "atualizar",
  cadastramento: "cadastrar", cadastro: "cadastrar", cancelamento: "cancelar", consulta: "consultar", emissão: "emitir",
  envio: "enviar", inscrição: "inscrever-se", obtenção: "obter", pagamento: "pagar", pedido: "pedir", registro: "registrar",
  renovação: "renovar", requerimento: "requerer", retirada: "retirar", solicitação: "solicitar", transferência: "transferir",
};

/* "Emissão da carteira" → "Emitir a carteira"; "Solicitação de 2ª via" → "Solicitar 2ª via". */
const conectores: Record<string, string> = { de: "", da: "a", do: "o", das: "as", dos: "os", para: "" };

const verbosDeAcaoNoInfinitivo = new Set([
  ...Object.values(imperativos),
  ...Object.values(substantivos),
].filter((verbo) => /(?:ar|er|ir)$/u.test(verbo)));

export function nomeServicoComecaComInfinitivo(nome: string): boolean {
  const primeiraPalavra = nome.trim().split(/\s+/u)[0] ?? "";
  const normalizada = primeiraPalavra.normalize("NFC").toLocaleLowerCase("pt-BR");
  return /(?:ar|er|ir)$/u.test(normalizada) && verbosDeAcaoNoInfinitivo.has(normalizada);
}

export function sugerirNomeServico(nome: string): string | null {
  const texto = nome.trim().replace(/\s+/g, " ");
  if (!texto) return null;
  const [primeira, ...demais] = texto.split(" ");
  const chave = primeira.toLocaleLowerCase("pt-BR");
  let verbo = imperativos[chave];
  let complemento = demais;
  if (!verbo && substantivos[chave]) {
    const [conector, ...resto] = demais;
    if (conector !== undefined) {
      const artigo = conectores[conector.toLocaleLowerCase("pt-BR")];
      if (artigo === undefined || resto.length === 0) return null;
      complemento = artigo ? [artigo, ...resto] : resto;
    }
    verbo = substantivos[chave];
  }
  if (!verbo) return null;
  const maiuscula = primeira[0] !== primeira[0].toLocaleLowerCase("pt-BR");
  const inicio = maiuscula ? verbo[0].toLocaleUpperCase("pt-BR") + verbo.slice(1) : verbo;
  return [inicio, ...complemento].join(" ");
}

/* Capital letters in the service name (manual Gesed): only the first word, acronyms (CNH, CIN, CPF…) and
   names of official documents / programs keep capitals. Every other word goes to lowercase.
   Known official names are written in their official form even if typed in lowercase. */
const nomesOficiais = [
  "Carteira de Identidade Nacional", "Carteira Nacional de Habilitação", "Permissão para Dirigir", "Cadastro de Pessoas Físicas",
  "Cadastro Nacional da Pessoa Jurídica", "Carteira de Trabalho e Previdência Social", "Carteira de Trabalho Digital",
  "Carteira Digital de Trânsito", "Certificado de Registro e Licenciamento de Veículo", "Registro Geral", "Título de Eleitor",
  "Cartão Nacional de Saúde", "Cartão do SUS", "Número de Identificação Social", "Cadastro Único", "Bolsa Família",
  "Programa de Aquisição de Alimentos", "Programa de Incentivo Locacional", "Imposto sobre a Propriedade de Veículos Automotores",
  "Imposto sobre Circulação de Mercadorias e Serviços", "Imposto Predial e Territorial Urbano", "Exame Nacional do Ensino Médio",
  "Paraíba Digital", "Casa da Cidadania", "Detran-PB", "Detran", "Paraíba", "Brasil", "João Pessoa", "Campina Grande",
];

const minuscula = (value: string) => value.toLocaleLowerCase("pt-BR");
const ehSigla = (word: string) => /^[\p{Lu}\d]{2,}(?:-[\p{Lu}\d]{2,})?$/u.test(word.replace(/^[("“]+|[)"”.,;:]+$/gu, ""));

export function normalizarMaiusculasNomeServico(nome: string): string {
  const texto = nome.trim().replace(/\s+/g, " ");
  if (!texto) return texto;
  const words = texto.split(" ");
  const keep = new Array<boolean>(words.length).fill(false);
  const fixed = [...words];
  // Official names (matched ignoring case): written in their official form.
  for (const oficial of nomesOficiais) {
    const parts = oficial.split(" ");
    for (let start = 0; start + parts.length <= words.length; start += 1) {
      const slice = words.slice(start, start + parts.length).map((word) => minuscula(word.replace(/[,.;:]+$/u, "")));
      if (slice.every((word, index) => word === minuscula(parts[index]))) {
        parts.forEach((part, index) => {
          const word = words[start + index];
          const trailing = word.match(/[,.;:]+$/u)?.[0] ?? "";
          fixed[start + index] = part + trailing;
          keep[start + index] = true;
        });
      }
    }
  }
  return fixed.map((word, index) => {
    // Acronyms, words with numbers and words with a capital letter inside (PcD, Detran-PB) stay as typed.
    if (keep[index] || ehSigla(word) || /\d/u.test(word) || /.\p{Lu}/u.test(word)) return word;
    if (index === 0) return word[0].toLocaleUpperCase("pt-BR") + minuscula(word.slice(1));
    return minuscula(word);
  }).join(" ");
}

/* Full suggestion for the service name: verb in the infinitive + capital letters + spelling. Null when nothing changes. */
export function sugerirNomeServicoCompleto(nome: string, corrigir: (texto: string) => string): string | null {
  const texto = nome.trim().replace(/\s+/g, " ");
  if (!texto) return null;
  const comVerbo = sugerirNomeServico(corrigir(texto)) ?? corrigir(texto);
  const final = normalizarMaiusculasNomeServico(comVerbo);
  return final === texto ? null : final;
}
