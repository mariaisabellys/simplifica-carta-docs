import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { criarBlobCsv, prepararExportacaoCsv, solicitarDownloadCsv } from "../../features/carta/carta.export";
import type { ValidacaoCarta } from "../../features/carta/carta.validation";
import { useCartaSession } from "../../features/carta/CartaSessionProvider";

type ExportState =
  | { status: "idle" | "processing" | "failed" }
  | { status: "blocked"; issues: readonly ValidacaoCarta[] }
  | { status: "started"; protectedCells: number };

export function ExportCsvAction() {
  const { carta, revision } = useCartaSession();
  const [state, setState] = useState<ExportState>({ status: "idle" });
  const locked = useRef(false);
  const previousRevision = useRef(revision);

  useEffect(() => {
    if (previousRevision.current !== revision) {
      previousRevision.current = revision;
      setState({ status: "idle" });
    }
  }, [revision]);

  async function exportCsv() {
    if (locked.current) return;
    locked.current = true;
    setState({ status: "processing" });
    try {
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      const result = prepararExportacaoCsv(carta, revision);
      if (result.status === "blocked") {
        setState({ status: "blocked", issues: result.issues });
        return;
      }
      if (result.status === "failed") {
        setState({ status: "failed" });
        return;
      }
      solicitarDownloadCsv(criarBlobCsv(result.artifact.csv));
      setState({ status: "started", protectedCells: result.artifact.formulaProtectedCells });
    } catch {
      setState({ status: "failed" });
    } finally {
      locked.current = false;
    }
  }

  const processing = state.status === "processing";
  return <div className="csv-export">
    <button type="button" className="csv-export__button" disabled={processing} aria-busy={processing || undefined} onClick={exportCsv}>
      <Download size={16} aria-hidden="true" />{processing ? "Gerando CSV…" : "Baixar informações"}
    </button>
    <p className="csv-export__safety">O CSV pode acrescentar um marcador de texto a valores que possam ser interpretados como fórmulas. Os dados da Carta não são alterados.</p>
    <div className="csv-export__status" aria-live="polite">
      {state.status === "started" ? <p>Download solicitado ao navegador.{state.protectedCells ? ` ${state.protectedCells} célula(s) recebeu(ram) o marcador de texto.` : ""}</p> : null}
      {state.status === "failed" ? <p>Não foi possível gerar ou solicitar o download. A Carta foi preservada; tente novamente.</p> : null}
      {state.status === "blocked" ? <div><p><strong>Corrija {state.issues.length} pendência(s) antes de exportar.</strong></p><ol>{state.issues.map((issue) => <li key={`${issue.campo}-${issue.mensagem}`}><a href={`/formulario-carta?campo=${encodeURIComponent(issue.targetId)}`}>{issue.label}: {issue.mensagem}</a></li>)}</ol></div> : null}
    </div>
  </div>;
}
