import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AlertTriangle, CalendarDays, CheckCircle2, Clock3, Mail } from "lucide-react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { ButtonLink } from "../components/ui/ButtonLink";
import { EmailCopyControl } from "../components/ajuda/EmailCopyControl";
import { emailSupportContent } from "../content/ajuda/suporte-email";
import { scheduledServiceContent, type AppointmentFieldId } from "../content/ajuda/atendimento-agendado";
import { createAttempt, type Attempt } from "../features/atendimento/atendimento.attempt";
import { lerMarcadorTentativa, removerMarcadorTentativa, salvarMarcadorTentativa, type AttemptMarker } from "../features/atendimento/atendimento.attempt-storage";
import { AttendanceApiError, consultarContexto, consultarHorarios, consultarOperacao, registrarSolicitacao } from "../features/atendimento/atendimento.api";
import type { AttendanceContext, AttendanceFields, AttendanceReceipt, AttendanceSlot } from "../features/atendimento/atendimento.types";
import "../styles/appointment.css";
import { BackArrow, ForwardArrow } from "../components/ui/NavArrow";
import { FooterNav } from "../components/ui/FooterNav";
import { HeroBubbles, type HeroBubble } from "../components/ui/HeroBubbles";
import { pageBackLink } from "../features/fluxo/fluxo";
import { ORIGEM_DIAGNOSTICO, ORIGEM_DIAGNOSTICO_GUIA, readOrigem } from "../app/breadcrumbs";
import { obterRespostaDoDiagnostico } from "../content/diagnostico/condicoes";
import { hasCompleteAnswers, loadDiagnosticoSession } from "../features/diagnostico/diagnostico.state";

type Stage = "entry" | "calendar" | "form" | "review" | "result" | "recovery";
type FieldErrors = Partial<Record<AppointmentFieldId, string>>;
type FormValues = AttendanceFields & { descricaoDuvida: string };
type DateRange = { from: string; to: string };

const initialValues: FormValues = {
  nome: "",
  orgao: "",
  setor: "",
  emailInstitucional: "",
  telefone: "",
  assunto: "",
  descricaoDuvida: "",
};

const fieldBindings: Record<AppointmentFieldId, keyof FormValues> = {
  "full-name": "nome",
  "institutional-email": "emailInstitucional",
  "phone-extension": "telefone",
  "agency-institution": "orgao",
  department: "setor",
  "main-subject": "assunto",
  "question-description": "descricaoDuvida",
};

const stepOrder: Stage[] = ["calendar", "form", "review"];

const apiFieldToFormField: Record<string, AppointmentFieldId> = {
  nome: "full-name",
  orgao: "agency-institution",
  setor: "department",
  emailInstitucional: "institutional-email",
  telefone: "phone-extension",
  assunto: "main-subject",
  descricaoDuvida: "question-description",
};

function mapFieldErrors(fields?: Record<string, string>): FieldErrors {
  const errors: FieldErrors = {};
  for (const [name, message] of Object.entries(fields ?? {})) {
    const id = apiFieldToFormField[name] ?? (name in fieldBindings ? name as AppointmentFieldId : undefined);
    if (id) errors[id] = message;
  }
  return errors;
}

function dateKeyInTimezone(value: string, timezone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function todayInTimezone(timezone: string) {
  return dateKeyInTimezone(new Date().toISOString(), timezone);
}

function addDays(date: string, days: number) {
  const [year, month, day] = date.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}-${String(next.getUTCDate()).padStart(2, "0")}`;
}

function formatDate(value: string, timezone: string, options: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: timezone,
    day: "2-digit",
    month: "long",
    year: "numeric",
    ...options,
  }).format(new Date(value));
}

function formatDateOnly(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function monthKey(date: string) {
  return date.slice(0, 7);
}

function addMonth(month: string, offset: number) {
  const [year, value] = month.split("-").map(Number);
  const date = new Date(Date.UTC(year, value - 1 + offset, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(month: string) {
  const [year, value] = month.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, value - 1, 1)));
}

function calendarDays(month: string) {
  const [year, value] = month.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(year, value, 0)).getUTCDate();
  const firstWeekday = (new Date(Date.UTC(year, value - 1, 1)).getUTCDay() + 6) % 7;
  return [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => `${year}-${String(value).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`),
  ];
}

function errorMessage(error: unknown) {
  if (!(error instanceof AttendanceApiError)) return "Não foi possível conectar à agenda. Tente novamente.";
  if (error.code === "channel-unavailable") return "O atendimento está pausado no momento. Seus dados e sua Carta não foram enviados.";
  if (error.code === "rate-limited") return "Muitas tentativas em pouco tempo. Aguarde um pouco e tente novamente.";
  if (error.code === "csrf-failed" || error.code === "origin-denied") return "A sessão precisa ser atualizada antes de continuar.";
  if (error.code === "slot-unavailable") return "Esse horário deixou de estar disponível. Escolha outro horário; seus dados foram preservados.";
  if (error.code === "invalid-input") return "Revise os campos indicados e tente novamente.";
  if (error.code === "operation-expired") return "O prazo para consultar esta tentativa terminou. Não vamos criar outro pedido automaticamente.";
  if (error.code === "key-payload-mismatch") return "Não foi possível confirmar esta tentativa com segurança. Não envie outro pedido; consulte a equipe de apoio.";
  return "Não foi possível confirmar o resultado da solicitação. Verifique o status antes de tentar novamente.";
}

const heroQuestions: readonly HeroBubble[] = [
  { position: "center", tone: "ciano", content: "?" },
  { position: "topRight", tone: "laranja", content: "?" },
  { position: "topLeft", tone: "azul", content: "?" },
  { position: "bottomLeft", tone: "azul-claro", content: "?" },
  { position: "bottomRight", tone: "creme", content: "?" },
];

/* Opened from "Consultar ajuda" on a "Não é um serviço" result: that result does not lead to "Elaborar a Carta". */
function cameFromNotAService() {
  const origem = readOrigem();
  if (origem !== ORIGEM_DIAGNOSTICO && origem !== ORIGEM_DIAGNOSTICO_GUIA) return false;
  const { answers, completed } = loadDiagnosticoSession();
  return completed && hasCompleteAnswers(answers) && obterRespostaDoDiagnostico(answers) === "nao-e-servico";
}

function AppointmentProgress({ stage }: { stage: Stage }) {
  const current = stage === "result" ? 3 : Math.max(1, stepOrder.indexOf(stage) + 1);
  const labels = ["Escolha data e horário", "Preencha seus dados", "Revise a solicitação"];
  return (
    <ol className="appointment-progress" aria-label="Etapas da solicitação">
      {labels.map((label, index) => {
        const number = index + 1;
        const state = number < current || stage === "result" ? "done" : number === current ? "current" : "upcoming";
        return (
          <li className={`appointment-progress__step appointment-progress__step--${state}`} key={label} aria-current={state === "current" ? "step" : undefined}>
            <span className="appointment-progress__marker" aria-hidden="true">{state === "done" ? <CheckCircle2 size={24} /> : number}</span>
            <span>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function AtendimentoAgendadoPage() {
  const appointmentHeadingRef = useRef<HTMLHeadingElement>(null);
  const [stage, setStage] = useState<Stage>("entry");
  const [context, setContext] = useState<AttendanceContext | null>(null);
  const [range, setRange] = useState<DateRange | null>(null);
  const [slots, setSlots] = useState<AttendanceSlot[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<AttendanceSlot | null>(null);
  const [month, setMonth] = useState("");
  const [values, setValues] = useState<FormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [marker, setMarker] = useState<AttemptMarker | null>(() => lerMarcadorTentativa());
  const [receipt, setReceipt] = useState<AttendanceReceipt | null>(null);
  const [notice, setNotice] = useState("");
  const [apiMessage, setApiMessage] = useState("");
  const [availabilityState, setAvailabilityState] = useState<"idle" | "loading" | "ready" | "empty" | "failed">("idle");
  const [loadingContext, setLoadingContext] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [recoveryExpired, setRecoveryExpired] = useState(false);

  const content = scheduledServiceContent;
  const hideFormLink = useMemo(cameFromNotAService, []);
  const appointmentChannel = content.entry.channels.find((channel) => channel.id === "atendimento-agendado")!;
  const emailChannel = content.entry.channels.find((channel) => channel.id === "suporte-email")!;
  const datesWithSlots = useMemo(() => {
    const grouped = new Map<string, AttendanceSlot[]>();
    for (const slot of slots) {
      const key = dateKeyInTimezone(slot.inicio, slot.timezone);
      grouped.set(key, [...(grouped.get(key) ?? []), slot]);
    }
    for (const daySlots of grouped.values()) {
      daySlots.sort((a, b) => Date.parse(a.inicio) - Date.parse(b.inicio));
    }
    return grouped;
  }, [slots]);

  useEffect(() => {
    if (stage !== "entry") {
      window.requestAnimationFrame(() => appointmentHeadingRef.current?.focus({ preventScroll: true }));
    }
  }, [stage]);

  const visibleDates = calendarDays(month).map((day, index) => {
    if (!day || !range) return { key: `blank-${index}`, value: null as string | null };
    const insideRange = day >= range.from && day <= range.to;
    const hasSlots = datesWithSlots.has(day);
    return { key: day, value: day, insideRange, hasSlots };
  });

  async function loadSlots(currentContext: AttendanceContext, currentRange: DateRange) {
    setLoadingSlots(true);
    setAvailabilityState("loading");
    setApiMessage("");
    try {
      const result = await consultarHorarios(currentRange.from, currentRange.to);
      if (result.timezone !== currentContext.timezone || result.horarios.some((slot) => slot.timezone !== currentContext.timezone)) {
        throw new AttendanceApiError("invalid-response", 200);
      }
      setSlots(result.horarios);
      setSelectedDate(null);
      setSelectedSlot(null);
      setMonth(monthKey(currentRange.from));
      setStage("calendar");
      setAvailabilityState(result.horarios.length === 0 ? "empty" : "ready");
    } catch (error) {
      setStage("calendar");
      setAvailabilityState("failed");
      setApiMessage(errorMessage(error));
    } finally {
      setLoadingSlots(false);
    }
  }

  async function beginAppointment() {
    if (appointmentChannel.state.status !== "ativo" || appointmentChannel.action?.kind !== "open-calendar") return;
    setNotice("");
    setApiMessage("");
    setLoadingContext(true);
    try {
      const nextContext = await consultarContexto();
      setContext(nextContext);
      if (nextContext.canal.status !== "ativo" || !nextContext.aceitaNovasSolicitacoes) {
        setNotice(nextContext.canal.notice || "A equipe ainda não liberou novos pedidos de atendimento.");
        return;
      }
      const from = todayInTimezone(nextContext.timezone);
      const nextRange = { from, to: addDays(from, nextContext.maxDiasConsulta - 1) };
      setRange(nextRange);
      await loadSlots(nextContext, nextRange);
    } catch (error) {
      setNotice(errorMessage(error));
    } finally {
      setLoadingContext(false);
    }
  }

  async function retrySlots() {
    if (!context || !range || context.canal.status !== "ativo" || !context.aceitaNovasSolicitacoes) return;
    await loadSlots(context, range);
  }

  function chooseDate(day: string) {
    setSelectedDate(day);
    setSelectedSlot(null);
  }

  function updateField(id: AppointmentFieldId, value: string) {
    const name = fieldBindings[id];
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [id]: undefined }));
  }

  function continueToForm() {
    if (!selectedSlot) return;
    setStage("form");
  }

  function validateForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const requiredFields = content.form.fields.filter((field) => field.required);
    const nextErrors: FieldErrors = {};
    for (const field of requiredFields) {
      const value = values[fieldBindings[field.id]];
      if (typeof value !== "string" || !value.trim()) nextErrors[field.id] = "Preencha este campo.";
    }
    const emailInput = event.currentTarget.elements.namedItem("institutional-email");
    if (emailInput instanceof HTMLInputElement && emailInput.value && !emailInput.validity.valid) {
      nextErrors["institutional-email"] = "Informe um e-mail válido.";
    }
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstInvalid = event.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid?.focus();
      return;
    }
    setStage("review");
  }

  function clearDefinitivelyRejectedAttempt() {
    setAttempt(null);
    setMarker(null);
    removerMarcadorTentativa();
  }

  function storeAttempt(nextAttempt: Attempt) {
    setAttempt(nextAttempt);
    const nextMarker = { key: nextAttempt.key, createdAt: nextAttempt.createdAt };
    setMarker(nextMarker);
    if (!salvarMarcadorTentativa(nextAttempt)) {
      setNotice("O armazenamento temporário do navegador não está disponível. Mantenha esta página aberta para verificar a tentativa.");
    }
  }

  async function submitAttempt(existingAttempt?: Attempt) {
    if (!context?.csrfToken || !selectedSlot || submitting) return;
    setSubmitting(true);
    setApiMessage("");
    try {
      const nextAttempt = existingAttempt ?? createAttempt({
        nome: values.nome,
        orgao: values.orgao,
        setor: values.setor,
        emailInstitucional: values.emailInstitucional,
        telefone: values.telefone,
        assunto: values.assunto,
        descricaoDuvida: values.descricaoDuvida,
        horarioId: selectedSlot.id,
      });
      if (!existingAttempt) storeAttempt(nextAttempt);
      const result = await registrarSolicitacao(nextAttempt, context.csrfToken);
      setReceipt(result);
      setStage("result");
      setNotice("");
    } catch (error) {
      if (error instanceof AttendanceApiError && error.code === "slot-unavailable") {
        clearDefinitivelyRejectedAttempt();
        setSelectedSlot(null);
        setSelectedDate(null);
        setStage("calendar");
        setNotice(errorMessage(error));
        await retrySlots();
      } else if (error instanceof AttendanceApiError && error.code === "invalid-input") {
        clearDefinitivelyRejectedAttempt();
        setFieldErrors(mapFieldErrors(error.fields));
        setStage("form");
        setApiMessage(errorMessage(error));
      } else {
        setApiMessage(errorMessage(error));
        setStage("recovery");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function recoverAttempt() {
    const currentMarker = marker ?? lerMarcadorTentativa();
    if (!currentMarker || submitting) return;
    setSubmitting(true);
    setApiMessage("");
    try {
      const recoveryContext = context ?? await consultarContexto();
      setContext(recoveryContext);
      const result = await consultarOperacao(currentMarker.key, recoveryContext.csrfToken);
      if (result.status === "registered") {
        setReceipt(result.result);
        setStage("result");
        setApiMessage("");
      } else {
        setApiMessage("A solicitação ainda não foi observada. Isso não confirma que ela não foi registrada. Consulte novamente; não crie um novo pedido.");
      }
    } catch (error) {
      setApiMessage(errorMessage(error));
      if (error instanceof AttendanceApiError && error.code === "operation-expired") {
        setNotice("A referência de recuperação expirou. A equipe precisa confirmar o resultado antes de um novo pedido.");
        setRecoveryExpired(true);
      }
    } finally {
      setSubmitting(false);
    }
  }

  const daySlots = selectedDate ? datesWithSlots.get(selectedDate) ?? [] : [];
  const selectedSlotDate = selectedSlot && context
    ? formatDate(selectedSlot.inicio, selectedSlot.timezone, { weekday: "long" })
    : "";
  const monthStart = range ? monthKey(range.from) : "";
  const monthEnd = range ? monthKey(range.to) : "";
  const slotTime = (slot: AttendanceSlot) => new Intl.DateTimeFormat("pt-BR", {
    timeZone: slot.timezone,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(slot.inicio));

  function renderEntry() {
    return (
      <section className="appointment-channel-entry" aria-label="Canais de apoio">
        {content.entry.unavailableNotice ? <p className="appointment-alert" role="status">{content.entry.unavailableNotice}</p> : null}
        {notice ? <p className="appointment-alert" role="status">{notice}</p> : null}
        <div className="appointment-channel-grid">
          <article className="appointment-channel-card appointment-channel-card--email">
            <span className="appointment-channel-card__icon" aria-hidden="true"><Mail size={24} /></span>
            <h2>{emailChannel.title}</h2>
            <p>{emailChannel.description}</p>
            <div className="appointment-email-box">
              <p className="appointment-email-box__address">
                <span>{emailChannel.addressLabel}</span>
                <strong>{emailChannel.email}</strong>
              </p>
              {emailChannel.action?.kind === "copy-email" && emailSupportContent.copyAction ? <EmailCopyControl
                address={emailChannel.action.value}
                enabled
                label={emailSupportContent.copyAction.label}
                successMessage={emailSupportContent.copyAction.successMessage}
                failureMessage={emailSupportContent.copyAction.failureMessage}
              /> : null}
            </div>
            {emailChannel.action?.kind === "copy-email" ? null : (
              <p className="appointment-alert">{emailChannel.state.status === "ativo" ? "O canal de e-mail está temporariamente indisponível." : emailChannel.state.notice}</p>
            )}
          </article>

          <article className="appointment-channel-card appointment-channel-card--schedule">
            <span className="appointment-channel-card__icon" aria-hidden="true"><CalendarDays size={24} /></span>
            <h2>{appointmentChannel.title}</h2>
            <p>{appointmentChannel.description}</p>
            {appointmentChannel.state.status === "ativo" && appointmentChannel.action?.kind === "open-calendar" ? (
              <button className="appointment-button appointment-button--primary appointment-button--forward" type="button" onClick={beginAppointment} disabled={loadingContext || marker !== null || stage !== "entry"}>
                {loadingContext ? "Verificando agenda…" : appointmentChannel.action.label}
                {!loadingContext ? <ForwardArrow /> : null}
              </button>
            ) : (
              <div className="appointment-channel-card__unavailable">
                <AlertTriangle size={20} aria-hidden="true" />
                <div>
                  <strong>Indisponível no momento</strong>
                  <p>{appointmentChannel.state.status === "ativo" ? "A agenda ainda não foi liberada pelo serviço de atendimento." : appointmentChannel.state.notice}</p>
                </div>
              </div>
            )}
          </article>
        </div>
        <FooterNav label="Outros caminhos" back={pageBackLink("/preciso-de-ajuda")} next={hideFormLink ? undefined : { href: content.entry.returns[1].href, label: content.entry.returns[1].label }} />
      </section>
    );
  }

  function renderCalendar() {
    return (
      <section className="appointment-stage-card" aria-labelledby="appointment-stage-title">
        <div className="appointment-stage-card__heading">
          <div>
            <p className="eyebrow">Etapa 1 de 3</p>
            <h2 id="appointment-stage-title" ref={appointmentHeadingRef} tabIndex={-1}>Escolha uma data e um horário</h2>
            {context ? <p>Horários apresentados no fuso {context.timezone}.</p> : null}
          </div>
          <button type="button" className="appointment-text-button" onClick={() => setStage("entry")}><BackArrow /> Voltar aos canais</button>
        </div>
        {apiMessage ? <p className="appointment-alert" role="status">{apiMessage}</p> : null}
        {!loadingSlots && availabilityState === "failed" ? (
          <div className="appointment-empty-state">
            <p>Não exibimos horários de exemplo. A agenda só mostrará períodos confirmados pelo serviço de atendimento.</p>
            <button type="button" className="appointment-button appointment-button--secondary" onClick={retrySlots} disabled={!context || !range || loadingSlots}>{content.calendar.retryLabel}</button>
          </div>
        ) : null}
        {!loadingSlots && availabilityState === "empty" ? <p className="appointment-empty-state">{content.calendar.emptyMessage}</p> : null}
        {!loadingSlots && availabilityState === "ready" && slots.length > 0 ? (
          <div className="appointment-calendar-layout">
            <div className="appointment-calendar">
              <div className="appointment-calendar__heading">
                <button type="button" aria-label="Mês anterior" onClick={() => setMonth((value) => addMonth(value, -1))} disabled={month <= monthStart}><BackArrow /></button>
                <h3>{monthLabel(month)}</h3>
                <button type="button" aria-label="Próximo mês" onClick={() => setMonth((value) => addMonth(value, 1))} disabled={month >= monthEnd}><ForwardArrow /></button>
              </div>
              <div className="appointment-calendar__grid" role="group" aria-label={`Datas disponíveis em ${monthLabel(month)}`}>
                {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => <span className="appointment-calendar__weekday" key={day}>{day}</span>)}
                {visibleDates.map((day) => {
                  if (!day.value) return <span className="appointment-calendar__blank" key={day.key} aria-hidden="true" />;
                  const available = day.insideRange && day.hasSlots;
                  return (
                    <button
                      className={`appointment-calendar__day${selectedDate === day.value ? " is-selected" : ""}`}
                      key={day.key}
                      type="button"
                      disabled={!available}
                      aria-pressed={selectedDate === day.value}
                      aria-label={`${formatDateOnly(day.value)}${available ? ", disponível" : ", indisponível"}`}
                      onClick={() => chooseDate(day.value!)}
                    >{Number(day.value.slice(-2))}</button>
                  );
                })}
              </div>
              <p className="appointment-calendar__legend"><span aria-hidden="true" /> Os dias habilitados têm horários disponíveis</p>
            </div>
            <div className="appointment-times">
              <h3>{selectedDate ? `Horários de ${formatDateOnly(selectedDate)}` : "Escolha um dia disponível"}</h3>
              {selectedDate && daySlots.length ? (
                <div className="appointment-times__grid" role="group" aria-label="Horários disponíveis">
                  {daySlots.map((slot) => (
                    <button className={`appointment-time${selectedSlot?.id === slot.id ? " is-selected" : ""}`} type="button" key={slot.id} aria-pressed={selectedSlot?.id === slot.id} onClick={() => setSelectedSlot(slot)}>
                      <Clock3 size={16} aria-hidden="true" /> {slotTime(slot)}
                    </button>
                  ))}
                </div>
              ) : <p>{selectedDate ? "Não há mais horários disponíveis nesta data." : "Selecione no calendário uma data retornada pela agenda."}</p>}
              {selectedSlot ? <p className="appointment-selected-slot">Selecionado: {selectedSlotDate}, às {slotTime(selectedSlot)} ({selectedSlot.timezone}).</p> : null}
              <button className="appointment-button appointment-button--primary appointment-button--forward" type="button" onClick={continueToForm} disabled={!selectedSlot}>
                Continuar para seus dados <ForwardArrow />
              </button>
            </div>
          </div>
        ) : null}
      </section>
    );
  }

  function renderForm() {
    return (
      <section className="appointment-stage-card" aria-labelledby="appointment-stage-title">
        <div className="appointment-stage-card__heading">
          <div><p className="eyebrow">Etapa 2 de 3</p><h2 id="appointment-stage-title" ref={appointmentHeadingRef} tabIndex={-1}>Informe seus dados</h2></div>
          <button type="button" className="appointment-text-button" onClick={() => setStage("calendar")}><BackArrow /> Alterar data e horário</button>
        </div>
        {selectedSlot ? <p className="appointment-selected-slot"><CalendarDays size={18} aria-hidden="true" /> {formatDate(selectedSlot.inicio, selectedSlot.timezone, { weekday: "long" })}, às {slotTime(selectedSlot)} ({selectedSlot.timezone})</p> : null}
        {apiMessage ? <p className="appointment-alert" role="alert">{apiMessage}</p> : null}
        <form className="appointment-form" onSubmit={validateForm} noValidate>
          <p className="appointment-form__notice">{content.form.requiredFieldsNotice} Não informe senhas, documentos pessoais ou dados de cidadãos.</p>
          <div className="appointment-form__grid">
            {content.form.fields.map((field) => {
              const name = fieldBindings[field.id];
              const error = fieldErrors[field.id];
              const hintId = `${field.id}-hint`;
              const errorId = `${field.id}-error`;
              const describedBy = [field.description ? hintId : "", error ? errorId : ""].filter(Boolean).join(" ") || undefined;
              const common = {
                id: field.id,
                name: field.id,
                value: values[name],
                required: field.required,
                "aria-invalid": error ? true : undefined,
                "aria-describedby": describedBy,
                placeholder: field.example,
                    maxLength: context?.limitesCampos[name],
                onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => updateField(field.id, event.currentTarget.value),
              };
              return (
                <div className={`appointment-field${field.id === "question-description" ? " appointment-field--wide" : ""}`} key={field.id}>
                  <label htmlFor={field.id}>{field.label}{field.required ? <span aria-hidden="true"> *</span> : null}</label>
                  {field.id === "question-description" ? (
                    <textarea {...common} rows={4} />
                  ) : (
                    <input {...common} type={field.id === "institutional-email" ? "email" : field.id === "phone-extension" ? "tel" : "text"} autoComplete={field.id === "full-name" ? "name" : field.id === "institutional-email" ? "email" : field.id === "phone-extension" ? "tel" : "off"} />
                  )}
                  {field.description ? <small id={hintId}>{field.description}</small> : null}
                  {error ? <span className="appointment-field__error" id={errorId}>{error}</span> : null}
                </div>
              );
            })}
          </div>
          <div className="appointment-form__actions">
            <button type="button" className="appointment-button appointment-button--secondary" onClick={() => setStage("calendar")}><BackArrow /> Voltar aos horários</button>
            <button type="submit" className="appointment-button appointment-button--primary appointment-button--forward">Revisar solicitação <ForwardArrow /></button>
          </div>
        </form>
      </section>
    );
  }

  function renderReview() {
    return (
      <section className="appointment-stage-card" aria-labelledby="appointment-stage-title">
        <div className="appointment-stage-card__heading">
          <div><p className="eyebrow">Etapa 3 de 3</p><h2 id="appointment-stage-title" ref={appointmentHeadingRef} tabIndex={-1}>Revise antes de confirmar</h2></div>
          <button type="button" className="appointment-text-button" onClick={() => setStage("calendar")}><CalendarDays size={16} aria-hidden="true" /> Alterar data e horário</button>
        </div>
        {selectedSlot ? <div className="appointment-slot-summary"><h3>Data e horário</h3><p>{formatDate(selectedSlot.inicio, selectedSlot.timezone, { weekday: "long" })}, às {slotTime(selectedSlot)} ({selectedSlot.timezone})</p></div> : null}
        <dl className="appointment-review-list">
          {content.form.fields.map((field) => {
            const value = values[fieldBindings[field.id]];
            if (!value) return null;
            return <div key={field.id}><dt>{field.label.replace(/\s\*$/, "")}</dt><dd>{value}</dd></div>;
          })}
        </dl>
        <p className="appointment-review-notice">Confira os dados que serão enviados à equipe responsável para organizar a solicitação. O atendimento só estará agendado após confirmação da equipe.</p>
        {apiMessage ? <p className="appointment-alert" role="alert">{apiMessage}</p> : null}
        {notice ? <p className="appointment-alert" role="status">{notice}</p> : null}
        <div className="appointment-form__actions">
          <button type="button" className="appointment-button appointment-button--secondary" onClick={() => setStage("form")}><BackArrow /> Corrigir dados</button>
          {attempt ? (
            <button type="button" className="appointment-button appointment-button--primary" disabled={submitting} onClick={() => submitAttempt(attempt)}>
              {submitting ? "Verificando solicitação…" : "Tentar novamente com os mesmos dados"}
            </button>
          ) : (
            <button type="button" className="appointment-button appointment-button--primary" disabled={submitting || !context?.aceitaNovasSolicitacoes} onClick={() => submitAttempt()}>
              {submitting ? "Enviando solicitação…" : content.form.actionLabel}
            </button>
          )}
        </div>
        <p className="appointment-private-note">A Carta e as respostas do diagnóstico não são incluídas nesta solicitação.</p>
      </section>
    );
  }

  function renderResult() {
    if (!receipt) return null;
    return (
      <section className="appointment-result" aria-labelledby="appointment-result-title">
        <CheckCircle2 size={52} aria-hidden="true" />
        <h2 id="appointment-result-title" ref={appointmentHeadingRef} tabIndex={-1}>{content.confirmation.title}</h2>
        <p>{content.confirmation.message}</p>
        <p className="appointment-result__reference">Referência: <strong>{receipt.referencia}</strong></p>
        <div className="appointment-result__summary">
          <h3>{content.confirmation.summaryTitle}</h3>
          <p><strong>Data e horário:</strong> {formatDate(receipt.inicio, receipt.timezone, { weekday: "long" })}, às {new Intl.DateTimeFormat("pt-BR", { timeZone: receipt.timezone, hour: "2-digit", minute: "2-digit" }).format(new Date(receipt.inicio))}</p>
          <p><strong>Fuso:</strong> {receipt.timezone}</p>
          <p><strong>Status:</strong> Solicitação registrada; aguardando confirmação da equipe.</p>
        </div>
        <ButtonLink href={pageBackLink("/preciso-de-ajuda").href} variant="outline-navy" iconLeft={<BackArrow />}>{pageBackLink("/preciso-de-ajuda").label}</ButtonLink>
      </section>
    );
  }

  function renderRecovery() {
    return (
      <section className="appointment-stage-card appointment-recovery" aria-labelledby="appointment-recovery-title">
        <h2 id="appointment-recovery-title" ref={appointmentHeadingRef} tabIndex={-1}>Verifique sua solicitação</h2>
        <p>O resultado ainda não foi confirmado. Vamos consultar a mesma tentativa, sem criar outro pedido.</p>
        {apiMessage ? <p className="appointment-alert" role="status">{apiMessage}</p> : null}
        {notice ? <p className="appointment-alert" role="status">{notice}</p> : null}
        <button className="appointment-button appointment-button--primary" type="button" onClick={recoverAttempt} disabled={submitting || !marker || recoveryExpired}>
          {submitting ? "Consultando…" : content.calendar.recoveryLabel}
        </button>
        {attempt && !recoveryExpired ? <button className="appointment-button appointment-button--secondary" type="button" onClick={() => submitAttempt(attempt)} disabled={submitting}>
          {submitting ? "Verificando…" : "Repetir a mesma tentativa com segurança"}
        </button> : null}
        <p><a href="/ajuda">Voltar para ajuda</a></p>
      </section>
    );
  }

  return (
    <div className="appointment-page">
      {/* The same full-width gradient hero as "Explorar por etapas". */}
      <header className="explore-hero">
        <div className="explore-intro page-container">
          <Breadcrumb path="/preciso-de-ajuda" variant="on-dark" />
          <h1>{content.entry.title}</h1>
          <p>{content.entry.description}</p>
          <HeroBubbles items={heroQuestions} />
        </div>
      </header>
      <div className="appointment-content page-container">
        {marker && stage === "entry" ? (
          <section className="appointment-stage-card appointment-recovery" aria-labelledby="appointment-recovery-title">
            <h2 id="appointment-recovery-title">Há uma solicitação que precisa ser verificada</h2>
            <p>Verifique o resultado antes de iniciar outro pedido. Nenhum dado pessoal foi guardado para recuperação.</p>
            {apiMessage ? <p className="appointment-alert" role="status">{apiMessage}</p> : null}
            {notice ? <p className="appointment-alert" role="status">{notice}</p> : null}
            <button className="appointment-button appointment-button--primary" type="button" onClick={recoverAttempt} disabled={submitting || recoveryExpired}>
              {submitting ? "Consultando…" : content.calendar.recoveryLabel}
            </button>
            <p><a href="/ajuda">Voltar para ajuda</a></p>
          </section>
        ) : stage === "entry" ? renderEntry() : null}

        {stage !== "entry" && stage !== "result" && stage !== "recovery" ? <AppointmentProgress stage={stage} /> : null}
        {stage === "calendar" ? renderCalendar() : null}
        {stage === "form" ? renderForm() : null}
        {stage === "review" ? renderReview() : null}
        {stage === "result" ? renderResult() : null}
        {stage === "recovery" ? renderRecovery() : null}
      </div>
    </div>
  );
}
