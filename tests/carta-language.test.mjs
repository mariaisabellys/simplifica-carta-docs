import assert from "node:assert/strict";
import test from "node:test";
import { criarCartaServicoInicial } from "../src/features/carta/carta.schema.ts";
import { gerarCsvDaCarta } from "../src/features/carta/carta.csv.ts";
import { analisarLinguagemSimples, detectarJargoes, explicacaoJargaoValida, segmentarFrases, significantCount } from "../src/features/carta/carta.language.ts";
import { criarAlvosLinguagem, languageFieldDefinitions } from "../src/features/carta/carta.language.targets.ts";

const repeated = (count) => Array.from({ length: count }, () => "serviço").join(" ");

test("matriz editorial mantém as 25 definições e cria alvos estáveis por item", () => {
  assert.equal(languageFieldDefinitions.length, 25);
  const carta = criarCartaServicoInicial();
  carta.publicoRequisitos.documentos = [{ id: "doc-A", nome: "RG" }];
  carta.etapas = [{ id: "step-A", ordem: 1, titulo: "Enviar", orientacaoCidadao: "Você deve enviar o pedido.", modalidade: "Online" }];
  carta.publicoRequisitos.custo = { tipo: "com-taxa", detalhe: "Consulte a tabela" };
  const targets = criarAlvosLinguagem(carta);
  assert.deepEqual(targets.map(({ targetId }) => targetId), [
    "carta-document-doc-A-name", "carta-cost-detail", "carta-step-step-A-titulo", "carta-step-step-A-orientacaoCidadao",
  ]);
  assert.equal(targets.find(({ targetId }) => targetId === "carta-cost-detail").profile, "M");
});

test("contagem compartilhada e segmentação respeitam as fronteiras 20/21", () => {
  assert.equal(significantCount(`de para o a ${repeated(20)}`), 20);
  assert.equal(significantCount(`de para o a ${repeated(21)}`), 21);
  assert.equal(significantCount("O DE PARA À até ate ação"), 2);
  assert.equal(significantCount("segunda-via d'água d’água"), 3);
  assert.equal(significantCount("20 2,5 12/08/2026"), 6);
  const fallback = segmentarFrases("Valor 2.5. Ex. válido. Próxima frase!", false);
  assert.deepEqual(fallback.map(({ text }) => text.trim()), ["Valor 2.5.", "Ex. válido.", "Próxima frase!"]);
});

test("LS01 avalia cada frase e não o campo inteiro", () => {
  const carta = criarCartaServicoInicial();
  carta.sobreServico.descricao = `${repeated(11)}. ${repeated(11)}.`;
  const review = analisarLinguagemSimples(carta, {
    textRevision: 2,
    geometry: { "sobreServico.descricao": { text: carta.sobreServico.descricao, paragraphLines: [3], layoutRevision: 1 } },
    checklist: { "sobreServico.descricao": { otherJargon: "nao", activeVoice: "sim", directAddress: "sim", hierarchy: "sim" } },
  });
  assert.equal(review.occurrences.some(({ ruleId }) => ruleId === "sentence-length"), false);
  assert.equal(review.status, "aprovado");
  carta.sobreServico.descricao = repeated(21);
  const over = analisarLinguagemSimples(carta, { textRevision: 3 });
  const occurrence = over.occurrences.find(({ ruleId }) => ruleId === "sentence-length");
  assert.equal(occurrence?.textRevision, 3);
  assert.match(occurrence?.message ?? "", /21 palavras significativas/);
});

test("LS03 compara construções inteiras, NFC/NFD, caixa e sobreposição", () => {
  const nfd = "MANIFESTAÇÃO".normalize("NFD") + " de vontade";
  const text = `Fica o requerente ciente. Outro requerente apresentou ${nfd}. efetuou não é efetuar.`;
  const matches = detectarJargoes(text);
  assert.deepEqual(matches.map(({ entry }) => entry), ["fica o requerente ciente", "requerente", "manifestação de vontade", "efetuar"]);
  assert.equal(text.slice(matches[2].start, matches[2].end), nfd);
  assert.equal(matches.some(({ entry }) => entry === "efetuar" && text.slice(matches.find(({ entry: value }) => value === "efetuar").start).startsWith("efetuou")), false);
  assert.deepEqual(detectarJargoes("ex. vi efetuaríamos inefetuar").map(({ entry }) => entry), []);
});

test("LS07 exige verbo de ação no infinitivo no início do nome do serviço", () => {
  const carta = criarCartaServicoInicial();
  carta.sobreServico.nome = "Solicitação de declaração";
  let review = analisarLinguagemSimples(carta, { checklist: { "sobreServico.nome": { otherJargon: "nao" } } });
  assert.ok(review.occurrences.some(({ ruleId }) => ruleId === "service-name-action"));
  assert.equal(review.status, "revisao-necessaria");
  carta.sobreServico.nome = "Solicitar declaração";
  review = analisarLinguagemSimples(carta, { checklist: { "sobreServico.nome": { otherJargon: "nao" } } });
  assert.equal(review.occurrences.some(({ ruleId }) => ruleId === "service-name-action"), false);
  assert.equal(review.status, "aprovado");
});

test("LS04/LS05 são guidance, mas checklist manual continua necessário", () => {
  const carta = criarCartaServicoInicial();
  carta.publicoRequisitos.quemPodeUtilizar = "Os documentos deverão ser encaminhados pelo requerente.";
  const review = analisarLinguagemSimples(carta, {
    geometry: { "publicoRequisitos.quemPodeUtilizar": { text: carta.publicoRequisitos.quemPodeUtilizar, paragraphLines: [2], layoutRevision: 1 } },
    checklist: { "publicoRequisitos.quemPodeUtilizar": { otherJargon: "nao", activeVoice: "sim", directAddress: "sim", hierarchy: "sim" } },
  });
  assert.ok(review.occurrences.some(({ ruleId }) => ruleId === "active-voice"));
  assert.ok(review.occurrences.some(({ ruleId }) => ruleId === "unexplained-jargon"));
  assert.equal(review.status, "revisao-necessaria");
});

test("LS02 diferencia quatro e cinco linhas por parágrafo", () => {
  const carta = criarCartaServicoInicial(); carta.sobreServico.descricao = "Primeiro bloco.\nSegundo bloco.";
  const checklist = { "sobreServico.descricao": { otherJargon: "nao", activeVoice: "sim", directAddress: "sim", hierarchy: "sim" } };
  const four = analisarLinguagemSimples(carta, { checklist, geometry: { "sobreServico.descricao": { text: carta.sobreServico.descricao, paragraphLines: [4, 3], layoutRevision: 1 } } });
  assert.equal(four.occurrences.find(({ ruleId }) => ruleId === "paragraph-lines")?.severity, "guidance");
  assert.equal(four.status, "aprovado");
  const five = analisarLinguagemSimples(carta, { checklist, geometry: { "sobreServico.descricao": { text: carta.sobreServico.descricao, paragraphLines: [3, 5], layoutRevision: 2 } } });
  assert.equal(five.occurrences.find(({ ruleId }) => ruleId === "paragraph-lines")?.severity, "review");
  assert.equal(five.status, "revisao-necessaria");
});

test("confirmação de jargão exige explicação na mesma frase ou imediatamente seguinte", () => {
  const carta = criarCartaServicoInicial(); carta.sobreServico.descricao = "Você deve efetuar o pedido, ou seja, fazer a solicitação. Depois, aguarde.";
  const review = analisarLinguagemSimples(carta, { textRevision: 4 });
  const found = review.occurrences.find(({ ruleId }) => ruleId === "unexplained-jargon");
  assert.equal(explicacaoJargaoValida(carta.sobreServico.descricao, found, "fazer a solicitação"), true);
  assert.equal(explicacaoJargaoValida(carta.sobreServico.descricao, found, "efetuar"), false);
  assert.equal(explicacaoJargaoValida(`${carta.sobreServico.descricao}\nOutro parágrafo explica`, found, "Outro parágrafo explica"), false);
});

test("catálogo ausente/incompatível e confirmação de revisão antiga nunca aprovam", () => {
  const carta = criarCartaServicoInicial(); carta.sobreServico.nome = "Efetuar pedido";
  assert.equal(analisarLinguagemSimples(carta, { catalogVersion: null }).status, "inconclusivo");
  assert.equal(analisarLinguagemSimples(carta, { catalogVersion: "ls-pt-BR-v1" }).status, "inconclusivo");
  const first = analisarLinguagemSimples(carta, { textRevision: 1, checklist: { "sobreServico.nome": { otherJargon: "nao" } } });
  const oldId = first.occurrences[0].id;
  const second = analisarLinguagemSimples(carta, { textRevision: 2, checklist: { "sobreServico.nome": { otherJargon: "nao" } }, resolvedJargonOccurrenceIds: new Set([oldId]) });
  const jargon = second.occurrences.find(({ ruleId }) => ruleId === "unexplained-jargon");
  assert.ok(jargon);
  assert.notEqual(jargon.id, oldId);
});

test("estado agregado diferencia não aplicável, inconclusivo, pendente e aprovado", () => {
  const empty = criarCartaServicoInicial();
  assert.equal(analisarLinguagemSimples(empty).status, "nao-aplicavel");
  empty.sobreServico.nome = "Solicitar serviço";
  assert.equal(analisarLinguagemSimples(empty).status, "revisao-necessaria");
  assert.equal(analisarLinguagemSimples(empty, { checklist: { "sobreServico.nome": { otherJargon: "nao" } } }).status, "aprovado");
  const prose = criarCartaServicoInicial(); prose.sobreServico.descricao = "Explique o serviço.";
  assert.equal(analisarLinguagemSimples(prose).status, "inconclusivo");
  const mixed = criarCartaServicoInicial(); mixed.publicoRequisitos.custo = { tipo: "com-taxa", detalhe: "Consulte R$ 35,00 no portal" };
  assert.equal(analisarLinguagemSimples(mixed).status, "inconclusivo");
  mixed.publicoRequisitos.custo.detalhe = "R$ 35,00";
  assert.equal(analisarLinguagemSimples(mixed).status, "nao-aplicavel");
});

test("revisão editorial não altera a Carta nem o conteúdo exportado", () => {
  const carta = criarCartaServicoInicial();
  carta.sobreServico.nome = "Efetuar pedido <strong>literal</strong>";
  const before = structuredClone(carta);
  const csvBefore = gerarCsvDaCarta(carta);
  const review = analisarLinguagemSimples(carta, { textRevision: 9 });
  assert.ok(review.occurrences.some(({ excerpt }) => excerpt === "Efetuar"));
  assert.deepEqual(carta, before);
  assert.equal(gerarCsvDaCarta(carta), csvBefore);
  assert.match(csvBefore, /<strong>literal<\/strong>/);
});
