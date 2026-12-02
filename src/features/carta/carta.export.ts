import { CARTA_CSV_FILENAME, CARTA_CSV_MIME, gerarArtefatoCsvDaCarta, type CartaCsvArtifact } from "./carta.csv.ts";
import type { CartaServico } from "./carta.types.ts";
import { validarCartaObrigatoria, type ValidacaoCarta } from "./carta.validation.ts";

export type CartaExportSnapshot = { carta: CartaServico; revision: number };
export type CartaExportPreparation =
  | { status: "ready"; snapshot: CartaExportSnapshot; artifact: CartaCsvArtifact }
  | { status: "blocked"; snapshot: CartaExportSnapshot; issues: readonly ValidacaoCarta[] }
  | { status: "failed"; snapshot: CartaExportSnapshot };

export function capturarSnapshotExportacao(carta: CartaServico, revision: number): CartaExportSnapshot {
  return { carta: structuredClone(carta), revision };
}

export function prepararExportacaoCsv(carta: CartaServico, revision: number): CartaExportPreparation {
  const snapshot = capturarSnapshotExportacao(carta, revision);
  try {
    const issues = validarCartaObrigatoria(snapshot.carta);
    if (issues.length) return { status: "blocked", snapshot, issues };
    return { status: "ready", snapshot, artifact: gerarArtefatoCsvDaCarta(snapshot.carta) };
  } catch {
    return { status: "failed", snapshot };
  }
}

export function criarBlobCsv(csv: string): Blob {
  return new Blob(["\uFEFF", csv], { type: CARTA_CSV_MIME });
}

export type CartaDownloadEnvironment = {
  createObjectURL: (blob: Blob) => string;
  revokeObjectURL: (url: string) => void;
  createAnchor: () => HTMLAnchorElement;
  appendAnchor: (anchor: HTMLAnchorElement) => void;
  schedule: (callback: () => void, delay: number) => unknown;
};

export function solicitarDownloadCsv(blob: Blob, environment: CartaDownloadEnvironment = browserEnvironment()): void {
  let url: string | null = null;
  let anchor: HTMLAnchorElement | null = null;
  let clicked = false;
  let cleanupScheduled = false;
  try {
    url = environment.createObjectURL(blob);
    anchor = environment.createAnchor();
    anchor.href = url;
    anchor.download = CARTA_CSV_FILENAME;
    anchor.hidden = true;
    environment.appendAnchor(anchor);
    anchor.click();
    clicked = true;
    const urlToRevoke = url;
    environment.schedule(() => environment.revokeObjectURL(urlToRevoke), 60_000);
    cleanupScheduled = true;
  } finally {
    anchor?.remove();
    if (url && (!clicked || !cleanupScheduled)) environment.revokeObjectURL(url);
  }
}

function browserEnvironment(): CartaDownloadEnvironment {
  return {
    createObjectURL: (blob) => URL.createObjectURL(blob),
    revokeObjectURL: (url) => URL.revokeObjectURL(url),
    createAnchor: () => document.createElement("a"),
    appendAnchor: (anchor) => document.body.append(anchor),
    schedule: (callback, delay) => window.setTimeout(callback, delay),
  };
}
