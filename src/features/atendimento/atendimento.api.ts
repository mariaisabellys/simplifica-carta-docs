import type {
  AttendanceContext,
  AttendanceReceipt,
  AttendanceSlot,
} from "./atendimento.types";
import type { Attempt } from "./atendimento.attempt";

export class AttendanceApiError extends Error {
  constructor(
    readonly code: string,
    readonly status: number,
    readonly fields?: Record<string, string>,
  ) {
    super(code);
    this.name = "AttendanceApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readJson(response: Response): Promise<Record<string, unknown>> {
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new AttendanceApiError("invalid-response", response.status);
  }
  if (!isRecord(body)) throw new AttendanceApiError("invalid-response", response.status);
  if (!response.ok) {
    const fields = isRecord(body.fields)
      ? Object.fromEntries(Object.entries(body.fields).filter((entry): entry is [string, string] => typeof entry[1] === "string"))
      : undefined;
    throw new AttendanceApiError(
      typeof body.code === "string" ? body.code : "unavailable",
      response.status,
      fields,
    );
  }
  return body;
}

function validTimezone(value: unknown): value is string {
  if (typeof value !== "string" || !value) return false;
  try {
    new Intl.DateTimeFormat("pt-BR", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

export async function consultarContexto(signal?: AbortSignal): Promise<AttendanceContext> {
  const response = await fetch("/api/atendimento/contexto", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
    signal,
  });
  const body = await readJson(response);
  const channel = isRecord(body.canal) ? body.canal : null;
  const status = channel?.status;
  if (!channel || (status !== "ativo" && status !== "pendente" && status !== "pausado") ||
      typeof body.aceitaNovasSolicitacoes !== "boolean" ||
      !validTimezone(body.timezone) ||
      !Number.isInteger(body.maxDiasConsulta) || Number(body.maxDiasConsulta) < 1 ||
      !isRecord(body.limitesCampos) || Object.values(body.limitesCampos).some((limit) => typeof limit !== "number" || !Number.isInteger(limit) || limit < 1) ||
      typeof body.politicaVersao !== "string" || !body.politicaVersao ||
      typeof body.csrfToken !== "string" || !body.csrfToken) {
    throw new AttendanceApiError("invalid-response", response.status);
  }
  return {
    canal: {
      status,
      ...(typeof channel.notice === "string" ? { notice: channel.notice } : {}),
    },
    aceitaNovasSolicitacoes: body.aceitaNovasSolicitacoes,
    timezone: body.timezone,
    maxDiasConsulta: Number(body.maxDiasConsulta),
    limitesCampos: body.limitesCampos as Record<string, number>,
    politicaVersao: body.politicaVersao,
    csrfToken: body.csrfToken,
  };
}

export async function consultarHorarios(
  from: string,
  to: string,
  signal?: AbortSignal,
): Promise<{ timezone: string; horarios: AttendanceSlot[] }> {
  const query = new URLSearchParams({ from, to });
  const response = await fetch(`/api/atendimento/horarios?${query.toString()}`, {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
    signal,
  });
  const body = await readJson(response);
  if (!validTimezone(body.timezone) || !Array.isArray(body.horarios)) {
    throw new AttendanceApiError("invalid-response", response.status);
  }
  const horarios = body.horarios.filter((item): item is AttendanceSlot =>
    isRecord(item) && typeof item.id === "string" && item.id.length > 0 &&
    typeof item.inicio === "string" && typeof item.fim === "string" &&
    typeof item.timezone === "string" && validTimezone(item.timezone) &&
    Number.isFinite(Date.parse(item.inicio)) && Number.isFinite(Date.parse(item.fim)) &&
    Date.parse(item.fim) > Date.parse(item.inicio),
  );
  if (horarios.length !== body.horarios.length) {
    throw new AttendanceApiError("invalid-response", response.status);
  }
  return { timezone: body.timezone, horarios };
}

export async function registrarSolicitacao(
  attempt: Attempt,
  csrfToken: string,
  signal?: AbortSignal,
): Promise<AttendanceReceipt> {
  const response = await fetch("/api/atendimento/solicitacoes", {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
    signal,
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
      "Idempotency-Key": attempt.key,
    },
    body: JSON.stringify(attempt.payload),
  });
  const body = await readJson(response);
  if (typeof body.referencia !== "string" ||
      body.estado !== "registrada_aguardando_confirmacao" ||
      typeof body.inicio !== "string" || typeof body.fim !== "string" ||
      !validTimezone(body.timezone) ||
      !Number.isFinite(Date.parse(body.inicio)) || !Number.isFinite(Date.parse(body.fim)) ||
      Date.parse(body.fim) <= Date.parse(body.inicio)) {
    throw new AttendanceApiError("invalid-response", response.status);
  }
  return {
    referencia: body.referencia,
    estado: "registrada_aguardando_confirmacao",
    inicio: body.inicio,
    fim: body.fim,
    timezone: body.timezone,
  };
}

export async function consultarOperacao(chave: string, csrfToken: string, signal?: AbortSignal) {
  const response = await fetch("/api/atendimento/operacoes/consultar", {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
    signal,
    headers: { "Content-Type": "application/json", "X-CSRFToken": csrfToken },
    body: JSON.stringify({ chave }),
  });
  const body = await readJson(response);
  if (body.status === "not-observed") return { status: "not-observed" as const };
  if (body.status !== "registered" || !isRecord(body.result)) {
    throw new AttendanceApiError("invalid-response", response.status);
  }
  const result = body.result;
  if (typeof result.referencia !== "string" ||
      result.estado !== "registrada_aguardando_confirmacao" ||
      typeof result.inicio !== "string" || typeof result.fim !== "string" ||
      !validTimezone(result.timezone) ||
      !Number.isFinite(Date.parse(result.inicio)) || !Number.isFinite(Date.parse(result.fim)) ||
      Date.parse(result.fim) <= Date.parse(result.inicio)) {
    throw new AttendanceApiError("invalid-response", response.status);
  }
  return {
    status: "registered" as const,
    result: {
      referencia: result.referencia,
      estado: "registrada_aguardando_confirmacao" as const,
      inicio: result.inicio,
      fim: result.fim,
      timezone: result.timezone,
    },
  };
}
