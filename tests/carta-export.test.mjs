import assert from "node:assert/strict";
import test from "node:test";
import { CARTA_CSV_FIELDS, CARTA_CSV_MIME, criarLinhasCsvDaCarta, gerarArtefatoCsvDaCarta, protegerCelulaDeFormula } from "../src/features/carta/carta.csv.ts";
import { capturarSnapshotExportacao, criarBlobCsv, prepararExportacaoCsv, solicitarDownloadCsv } from "../src/features/carta/carta.export.ts";
import { criarCartaServicoInicial } from "../src/features/carta/carta.schema.ts";

function cartaCompleta() {
  const carta = criarCartaServicoInicial();
  carta.sobreServico = { nome: "Declaração", nomePopular: "  Nome popular  ", descricao: "Solicite declaração escolar.", categoria: "Educação e Pesquisa", subcategoria: "Gestão Educacional", topico: "Matrícula", ativo: true };
  carta.publicoRequisitos = {
    publicosEspecificos: ["Cidadão", "Servidor"], perfisUsuario: ["Estudante", "Professor"],
    quemPodeUtilizar: "Pessoas matriculadas", documentos: [{ id: "d1", nome: "RG" }, { id: "d3", nome: "CPF\nfrente e verso" }],
    custo: { tipo: "com-taxa", detalhe: "R$ 10,00" }, prazo: { maximo: "5", tipo: "Dias úteis" },
  };
  carta.etapas = [
    { id: "s1", ordem: 2, titulo: "Pedir", orientacaoCidadao: "Envie \"dados\".", modalidade: "Online" },
    { id: "s2", ordem: 7, titulo: "Receber", orientacaoCidadao: "Baixe o arquivo.", modalidade: "Híbrida" },
  ];
  carta.atendimento = { exigeAgendamento: true, tiposAgendamento: ["presencial", "online"], sistemaAgendamento: "sistema-externo", linkAgendamento: "https://agenda.example/a", exibicaoAgendamento: "nova-pagina" };
  carta.informacoesFinais = { informacoesAdicionais: "Leve o protocolo.", palavrasChave: "escola, declaração" };
  return carta;
}

function parseCsv(csv) {
  const records = [];
  let record = [], cell = "", index = 0, quoted = false;
  while (index < csv.length) {
    const character = csv[index];
    if (quoted) {
      if (character === '"' && csv[index + 1] === '"') { cell += '"'; index += 2; continue; }
      if (character === '"') { quoted = false; index += 1; continue; }
      cell += character; index += 1; continue;
    }
    if (character === '"') { quoted = true; index += 1; continue; }
    if (character === ",") { record.push(cell); cell = ""; index += 1; continue; }
    if (character === "\r" && csv[index + 1] === "\n") {
      record.push(cell); records.push(record); record = []; cell = ""; index += 2; continue;
    }
    throw new Error(`CSV inválido na posição ${index}`);
  }
  assert.equal(quoted, false);
  assert.deepEqual(record, []);
  assert.equal(cell, "");
  return records;
}

function deepFreeze(value) {
  if (value && typeof value === "object") {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}

test("matriz contém as 22 chaves normativas, em ordem, sem mutar a Carta", () => {
  const carta = cartaCompleta();
  carta.publicoRequisitos.documentos.splice(1, 0, { id: "d2", nome: "  " });
  const before = structuredClone(carta);
  const rows = criarLinhasCsvDaCarta(deepFreeze(carta));
  assert.deepEqual(rows.map(([key]) => key), CARTA_CSV_FIELDS);
  assert.equal(rows.length, 22);
  assert.deepEqual(carta, before);
  const values = Object.fromEntries(rows);
  assert.equal(values.ativo, "Ativo");
  assert.equal(values.custo, "Com taxa");
  assert.equal(values.documentos, "RG\nCPF\nfrente e verso");
  assert.equal(values.prazo, "5 Dias úteis");
  assert.match(values.etapas, /^Etapa 2\nTítulo: Pedir/);
  assert.match(values.etapas, /\n\nEtapa 7\n/);
  assert.equal(values.tipos_agendamento, "Presencial\nOnline");
  assert.equal(values.sistema_agendamento, "Outro sistema ou site");
  assert.equal(values.exibicao_agendamento, "Em uma nova página");
  assert.equal(values.nome_popular, "  Nome popular  ");
});

test("condições K/S/ON/E esvaziam registros inativos sem apagar a fonte", () => {
  const carta = cartaCompleta();
  carta.publicoRequisitos.custo = { tipo: "gratuito", detalhe: "retido" };
  carta.atendimento.exigeAgendamento = false;
  const before = structuredClone(carta);
  const values = Object.fromEntries(criarLinhasCsvDaCarta(carta));
  for (const key of ["detalhe_custo", "tipos_agendamento", "sistema_agendamento", "link_agendamento", "exibicao_agendamento"]) assert.equal(values[key], "");
  assert.deepEqual(carta, before);
});

test("proteção candidata cobre fórmulas, normalização e prefixos, sem acumular", () => {
  for (const value of ["=1+1", "+1", "-1", "@texto", "  =soma()", "＝1", "\u3000＋1", "\ttexto", "\ntexto"]) {
    const result = protegerCelulaDeFormula(value);
    assert.equal(result.protected, true, value);
    assert.equal(result.value, `'${value}`);
  }
  for (const value of ["", "texto", "texto\n=1", "'=1", "1-2", "  texto"]) assert.deepEqual(protegerCelulaDeFormula(value), { value, protected: false });
});

test("CSV possui 23 registros lógicos, quoting integral e preserva multiline", () => {
  const carta = cartaCompleta();
  carta.sobreServico.nome = '=Serviço, "especial"\r\nPB';
  const artifact = gerarArtefatoCsvDaCarta(carta);
  const parsed = parseCsv(artifact.csv);
  assert.equal(parsed.length, 23);
  assert.deepEqual(parsed[0], ["campo", "valor"]);
  assert.ok(parsed.every((record) => record.length === 2));
  assert.deepEqual(parsed.slice(1).map(([key]) => key), CARTA_CSV_FIELDS);
  assert.equal(parsed[1][1], '\'=Serviço, "especial"\r\nPB');
  assert.equal(artifact.formulaProtectedCells, 1);
  assert.ok(artifact.csv.endsWith("\r\n"));
});

test("snapshot é profundo, valida a mesma revisão e bloqueia Carta incompleta", () => {
  const carta = cartaCompleta();
  const snapshot = capturarSnapshotExportacao(carta, 12);
  carta.etapas[0].titulo = "Alterado depois";
  assert.equal(snapshot.revision, 12);
  assert.equal(snapshot.carta.etapas[0].titulo, "Pedir");
  assert.equal(prepararExportacaoCsv(snapshot.carta, 12).status, "ready");
  const incomplete = cartaCompleta(); incomplete.sobreServico.nome = "";
  const blocked = prepararExportacaoCsv(incomplete, 13);
  assert.equal(blocked.status, "blocked");
  assert.ok(blocked.issues.some((issue) => issue.targetId === "carta-service-name"));
});

test("Blob contém exatamente um BOM e o MIME normativo", async () => {
  const csv = gerarArtefatoCsvDaCarta(cartaCompleta()).csv;
  const blob = criarBlobCsv(csv);
  const bytes = new Uint8Array(await blob.arrayBuffer());
  assert.equal(blob.type, CARTA_CSV_MIME);
  assert.deepEqual([...bytes.slice(0, 3)], [0xef, 0xbb, 0xbf]);
  assert.notDeepEqual([...bytes.slice(3, 6)], [0xef, 0xbb, 0xbf]);
  assert.equal(new TextDecoder().decode(bytes.slice(3)), csv);
});

test("download remove âncora, agenda revogação e limpa URL em falha", () => {
  const events = [], callbacks = [];
  const anchor = { href: "", download: "", hidden: false, click() { events.push("click"); }, remove() { events.push("remove"); } };
  const environment = {
    createObjectURL() { events.push("create"); return "blob:test"; },
    revokeObjectURL(url) { events.push(`revoke:${url}`); },
    createAnchor() { return anchor; }, appendAnchor() { events.push("append"); },
    schedule(callback, delay) { callbacks.push(callback); events.push(`schedule:${delay}`); },
  };
  solicitarDownloadCsv(new Blob(["x"]), environment);
  assert.equal(anchor.download, "simplifica-carta.csv");
  assert.deepEqual(events, ["create", "append", "click", "schedule:60000", "remove"]);
  callbacks[0]();
  assert.equal(events.at(-1), "revoke:blob:test");

  anchor.click = () => { throw new Error("bloqueado"); };
  assert.throws(() => solicitarDownloadCsv(new Blob(["x"]), environment), /bloqueado/);
  assert.deepEqual(events.slice(-4), ["create", "append", "remove", "revoke:blob:test"]);

  anchor.click = () => events.push("click");
  environment.schedule = () => { throw new Error("timer indisponível"); };
  assert.throws(() => solicitarDownloadCsv(new Blob(["x"]), environment), /timer indisponível/);
  assert.deepEqual(events.slice(-5), ["create", "append", "click", "remove", "revoke:blob:test"]);
});
