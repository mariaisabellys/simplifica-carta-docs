import { criarCsv } from "../../lib/csv.ts";
import type { CartaServico, ExibicaoAgendamento, SistemaAgendamento, TipoAgendamento, TipoCusto } from "./carta.types.ts";

export const CARTA_CSV_FILENAME = "simplifica-carta.csv";
export const CARTA_CSV_MIME = "text/csv;charset=utf-8";
export const CARTA_CSV_FIELDS = [
  "nome", "nome_popular", "descricao", "categoria", "subcategoria", "topico", "ativo",
  "publicos_especificos", "perfis_usuario", "quem_pode_utilizar", "documentos", "custo",
  "detalhe_custo", "prazo", "etapas", "exige_agendamento", "tipos_agendamento",
  "sistema_agendamento", "link_agendamento", "exibicao_agendamento",
  "informacoes_adicionais", "palavras_chave",
] as const;

export type CartaCsvRow = readonly [campo: (typeof CARTA_CSV_FIELDS)[number], valor: string];
export type CartaCsvArtifact = { csv: string; formulaProtectedCells: number; rows: readonly CartaCsvRow[] };

const costLabels: Record<TipoCusto, string> = { gratuito: "Gratuito", "sob-consulta": "Sob consulta", "com-taxa": "Com taxa" };
const schedulingTypeLabels: Record<TipoAgendamento, string> = { online: "Online", presencial: "Presencial" };
const schedulingSystemLabels: Record<SistemaAgendamento, string> = { "paraiba-digital": "Paraíba Digital", "sistema-externo": "Outro sistema ou site" };
const schedulingDisplayLabels: Record<ExibicaoAgendamento, string> = { "dentro-paraiba-digital": "Dentro do Paraíba Digital", "nova-pagina": "Em uma nova página" };
const usefulText = (value: string) => value.trim() ? value : "";
const joinUseful = (values: readonly string[]) => values.map(usefulText).filter(Boolean).join("\n");

export function criarLinhasCsvDaCarta(carta: CartaServico): readonly CartaCsvRow[] {
  const scheduled = carta.atendimento.exigeAgendamento === true;
  const online = scheduled && carta.atendimento.tiposAgendamento.includes("online");
  const external = online && carta.atendimento.sistemaAgendamento === "sistema-externo";
  const costNeedsDetail = carta.publicoRequisitos.custo.tipo === "sob-consulta" || carta.publicoRequisitos.custo.tipo === "com-taxa";
  const prazo = [usefulText(carta.publicoRequisitos.prazo.maximo), carta.publicoRequisitos.prazo.tipo ?? ""].filter(Boolean).join(" ");
  const etapas = carta.etapas.filter((step) => step.titulo.trim() || step.orientacaoCidadao.trim() || step.modalidade)
    .map((step) => [`Etapa ${step.ordem}`, `Título: ${usefulText(step.titulo)}`, `Orientação ao cidadão: ${usefulText(step.orientacaoCidadao)}`, `Modalidade: ${step.modalidade ?? ""}`].join("\n"))
    .join("\n\n");

  return [
    ["nome", usefulText(carta.sobreServico.nome)],
    ["nome_popular", usefulText(carta.sobreServico.nomePopular)],
    ["descricao", usefulText(carta.sobreServico.descricao)],
    ["categoria", carta.sobreServico.categoria ?? ""],
    ["subcategoria", carta.sobreServico.subcategoria ?? ""],
    ["topico", usefulText(carta.sobreServico.topico)],
    ["ativo", carta.sobreServico.ativo ? "Ativo" : "Inativo"],
    ["publicos_especificos", carta.publicoRequisitos.publicosEspecificos.join("\n")],
    ["perfis_usuario", carta.publicoRequisitos.perfisUsuario.join("\n")],
    ["quem_pode_utilizar", usefulText(carta.publicoRequisitos.quemPodeUtilizar)],
    ["documentos", joinUseful(carta.publicoRequisitos.documentos.map(({ nome }) => nome))],
    ["custo", carta.publicoRequisitos.custo.tipo ? costLabels[carta.publicoRequisitos.custo.tipo] : ""],
    ["detalhe_custo", costNeedsDetail ? usefulText(carta.publicoRequisitos.custo.detalhe) : ""],
    ["prazo", prazo],
    ["etapas", etapas],
    ["exige_agendamento", carta.atendimento.exigeAgendamento === null ? "" : scheduled ? "Sim" : "Não"],
    ["tipos_agendamento", scheduled ? carta.atendimento.tiposAgendamento.map((item) => schedulingTypeLabels[item]).join("\n") : ""],
    ["sistema_agendamento", online && carta.atendimento.sistemaAgendamento ? schedulingSystemLabels[carta.atendimento.sistemaAgendamento] : ""],
    ["link_agendamento", external ? usefulText(carta.atendimento.linkAgendamento) : ""],
    ["exibicao_agendamento", external && carta.atendimento.exibicaoAgendamento ? schedulingDisplayLabels[carta.atendimento.exibicaoAgendamento] : ""],
    ["informacoes_adicionais", usefulText(carta.informacoesFinais.informacoesAdicionais)],
    ["palavras_chave", usefulText(carta.informacoesFinais.palavrasChave)],
  ];
}

export function protegerCelulaDeFormula(value: string): { value: string; protected: boolean } {
  if (!value) return { value, protected: false };
  const detection = value.normalize("NFKC");
  let prefix = "";
  let nextIndex = 0;
  for (const character of detection) {
    if (!isFormulaPrefixCharacter(character.codePointAt(0)!)) break;
    prefix += character;
    nextIndex += character.length;
  }
  const nextCharacter = detection.slice(nextIndex)[0] ?? "";
  const unsafe = /[\t\r\n]/.test(prefix) || /^[=+\-@]$/.test(nextCharacter);
  return unsafe ? { value: `'${value}`, protected: true } : { value, protected: false };
}

function isFormulaPrefixCharacter(code: number): boolean {
  return (code >= 0x0000 && code <= 0x0020) || (code >= 0x007f && code <= 0x00a0)
    || code === 0x1680 || code === 0x180e || (code >= 0x2000 && code <= 0x200f)
    || (code >= 0x2028 && code <= 0x202f) || code === 0x205f
    || (code >= 0x2060 && code <= 0x206f) || code === 0x3000 || code === 0xfeff;
}

export function gerarArtefatoCsvDaCarta(carta: CartaServico): CartaCsvArtifact {
  const rows = criarLinhasCsvDaCarta(carta);
  let formulaProtectedCells = 0;
  const protectedRows = rows.map(([campo, valor]) => {
    const protectedCell = protegerCelulaDeFormula(valor);
    if (protectedCell.protected) formulaProtectedCells += 1;
    return [campo, protectedCell.value] as const;
  });
  return { csv: criarCsv([["campo", "valor"], ...protectedRows]), formulaProtectedCells, rows };
}

export function gerarCsvDaCarta(carta: CartaServico): string {
  return gerarArtefatoCsvDaCarta(carta).csv;
}
