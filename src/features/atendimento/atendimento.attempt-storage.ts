import type { Attempt } from "./atendimento.attempt";

const markerKey = "simplifica-carta:atendimento:operacao";

export type AttemptMarker = Pick<Attempt, "key" | "createdAt">;

export function salvarMarcadorTentativa(attempt: Attempt): boolean {
  try {
    window.sessionStorage.setItem(markerKey, JSON.stringify({
      key: attempt.key,
      createdAt: attempt.createdAt,
    } satisfies AttemptMarker));
    return true;
  } catch {
    return false;
  }
}

export function lerMarcadorTentativa(): AttemptMarker | null {
  try {
    const raw = window.sessionStorage.getItem(markerKey);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return null;
    const marker = value as Record<string, unknown>;
    if (typeof marker.key !== "string" || !/^v1\.\d+\.[a-f0-9]{64}$/.test(marker.key) ||
        typeof marker.createdAt !== "number" || !Number.isFinite(marker.createdAt)) return null;
    return { key: marker.key, createdAt: marker.createdAt };
  } catch {
    return null;
  }
}

export function removerMarcadorTentativa(): void {
  try {
    window.sessionStorage.removeItem(markerKey);
  } catch {
    // A impossibilidade de acessar sessionStorage não altera o estado da API.
  }
}
