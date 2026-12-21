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
