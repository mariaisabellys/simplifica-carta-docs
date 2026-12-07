import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ChevronDown, CircleAlert, CircleHelp, Lightbulb, Plus, Sparkles, Trash2 } from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CartaPreview } from "../components/carta/CartaPreview";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { ButtonLink } from "../components/ui/ButtonLink";
import { GuideStepper } from "../components/diagnostico/GuideStepper";
import { FlowStepBadge } from "../components/fluxo/StepBadge";
import { adjacentSteps, withFluxo } from "../features/fluxo/fluxo";
import { criarCartaServicoInicial } from "../features/carta/carta.schema";
import { charterFormPageContent } from "../content/pages/formulario-carta";
import { organizeInformationPageContent, type PreparationInformation, type PreparationInformationId } from "../content/pages/organizar-informacoes";
import { languageMessages } from "../content/validation/linguagem-simples";
import { sugerirNomeServico } from "../features/carta/carta.suggestions";
import { categoriasServico, modalidadesEtapa, perfisUsuario, publicosEspecificos, subcategoriasPorCategoria, tiposPrazo } from "../features/carta/carta.catalogs";
import { criarModeloPreviaCarta } from "../features/carta/carta.preview";
import { adicionarDocumento, adicionarEtapa, moverEtapa as moverEtapaNaCarta, removerDocumento as removerDocumentoDaCarta, removerEtapa as removerEtapaDaCarta, selecionarCategoria } from "../features/carta/carta.operations";
import { useCartaSession } from "../features/carta/CartaSessionProvider";
import { validarCartaObrigatoria, type CharterPartId, type ValidacaoCarta } from "../features/carta/carta.validation";
import { analisarLinguagemSimples, criarRevisaoNaoAnalisada, explicacaoJargaoValida } from "../features/carta/carta.language";
import { medirParagrafosDoControle } from "../features/carta/carta.language.geometry";
import { criarAlvosLinguagem } from "../features/carta/carta.language.targets";
import type { LanguageChecklist, LanguageGeometry, LanguageManualAnswer, LanguageOccurrence, LanguageReview, LanguageTargetReview } from "../features/carta/carta.language.types";
import type { CartaServico, TipoAgendamento } from "../features/carta/carta.types";

const parts = charterFormPageContent.parts;
/* Required items of an empty Carta: the total used by "x de y preenchidos". */
const requiredFields = [...new Set(validarCartaObrigatoria(criarCartaServicoInicial()).map((item) => item.campo))];
const REQUIRED_MESSAGE = "Campo obrigatório para concluir a Carta.";
const LanguageReviewContext = createContext<LanguageReview | null>(null);
const uid = () => typeof crypto !== "undefined" && "randomUUID" in crypto
  ? crypto.randomUUID()
  : `item-${Date.now()}-${Math.random().toString(16).slice(2)}`;

function focusAfterRender(id: string) {
  requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.focus()));
}

export function FormularioCartaPage() {
  const { carta, revision, storageMode, loadStatus, review, updateCarta, reviewCarta, replaceStoredCarta } = useCartaSession();
  const [partId, setPartId] = useState<CharterPartId>("about-service");
  const [touched, setTouched] = useState(() => new Set<string>());
  const [languageReview, setLanguageReview] = useState<LanguageReview | null>(null);
  const [languageChecklist, setLanguageChecklist] = useState<LanguageChecklist>({});
  const [languageGeometry, setLanguageGeometry] = useState<LanguageGeometry>({});
  const [resolvedJargon, setResolvedJargon] = useState(() => new Set<string>());
  const [explanationDrafts, setExplanationDrafts] = useState<Record<string, string>>({});
  const [announcement, setAnnouncement] = useState("");
  const partIndex = parts.findIndex((item) => item.id === partId);
  const part = parts[partIndex];
  const currentIssues = useMemo(() => validarCartaObrigatoria(carta), [carta]);
  const filledCount = useMemo(() => { const open = new Set(currentIssues.map((item) => item.campo)); return requiredFields.filter((campo) => !open.has(campo)).length; }, [currentIssues]);
  /* "O que falta para finalizar?" starts open when the list is short; the pendências badge toggles it. */
  const [pendingOpen, setPendingOpen] = useState<boolean | null>(null);
  const showPending = currentIssues.length > 0 && (pendingOpen ?? currentIssues.length <= 3);
  const previousStep = adjacentSteps("elaborar").previous;
  const previewModel = useMemo(() => criarModeloPreviaCarta(carta), [carta]);
  const reviewIsCurrent = review?.revision === revision;
  const ready = reviewIsCurrent && review.status === "complete";
  const handledTarget = useRef(false);

  useEffect(() => {
    if (handledTarget.current) return;
    handledTarget.current = true;
    const targetId = new URLSearchParams(window.location.search).get("campo");
    const targetIssue = targetId ? currentIssues.find((item) => item.targetId === targetId) : undefined;
    if (!targetIssue) return;
    setTouched((current) => new Set(current).add(targetIssue.campo));
    setPartId(targetIssue.partId);
    focusAfterRender(targetIssue.targetId);
  }, [currentIssues]);

  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return;
    const widths = new Map<string, number>();
    const paths = new Map<Element, string>();
    const observer = new ResizeObserver((entries) => {
      const invalidated = entries.filter((entry) => {
        const previous = widths.get(entry.target.id);
        widths.set(entry.target.id, entry.contentRect.width);
        return previous !== undefined && Math.abs(previous - entry.contentRect.width) > 0.5;
      }).map((entry) => paths.get(entry.target)).filter((path): path is string => !!path);
      if (!invalidated.length) return;
      setLanguageGeometry((current) => {
        const next = { ...current };
        invalidated.forEach((path) => { next[path] = undefined; });
        return next;
      });
    });
    for (const target of criarAlvosLinguagem(carta, true)) {
      const control = document.getElementById(target.targetId);
      if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) continue;
      widths.set(control.id, control.getBoundingClientRect().width);
      paths.set(control, target.fieldPath);
      observer.observe(control);
    }
    return () => observer.disconnect();
  }, [partId, carta.etapas.length, carta.publicoRequisitos.documentos.length]);

  useEffect(() => {
    if (!languageReview || languageReview.status === "nao-analisado") return;
    setLanguageReview(analisarLinguagemSimples(carta, { textRevision: revision, checklist: languageChecklist, geometry: languageGeometry, resolvedJargonOccurrenceIds: resolvedJargon }));
  }, [languageGeometry]);

  useEffect(() => {
    if (!document.fonts || document.fonts.status !== "loading") return;
    let active = true;
    void document.fonts.ready.then(() => {
      if (active) setLanguageGeometry((current) => collectMountedGeometry(current));
    });
    return () => { active = false; };
  }, [partId]);

  const update = (mutate: (next: CartaServico) => void | CartaServico) => {
    updateCarta(mutate);
    setLanguageReview(criarRevisaoNaoAnalisada(revision + 1));
  };
  const markTouched = (path: string) => setTouched((current) => new Set(current).add(path));
  const errorFor = (path: string) => (touched.has(path) || reviewIsCurrent)
    ? currentIssues.find((item) => item.campo === path)
    : undefined;
  const announce = (message: string) => { setAnnouncement(""); requestAnimationFrame(() => setAnnouncement(message)); };

  function runReview() {
    const result = reviewCarta();
    const geometry = collectMountedGeometry(languageGeometry);
    setLanguageGeometry(geometry);
    const editorial = analyzeLanguage(languageChecklist, geometry, resolvedJargon);
    setLanguageReview(editorial);
    announce(editorial.message);
    if (result.issues.length) focusIssue(result.issues[0]);
  }

  function analyzeLanguage(checklist = languageChecklist, geometry = languageGeometry, resolved = resolvedJargon) {
    return analisarLinguagemSimples(carta, { textRevision: revision, checklist, geometry, resolvedJargonOccurrenceIds: resolved });
  }

  function collectMountedGeometry(current: LanguageGeometry): LanguageGeometry {
    const next = { ...current };
    for (const target of criarAlvosLinguagem(carta)) {
      const control = document.getElementById(target.targetId);
      if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) continue;
      const measurement = medirParagrafosDoControle(control, revision);
      if (measurement) next[target.fieldPath] = { text: control.value, ...measurement };
    }
    return next;
  }

  function editorialTargetFromEvent(event: FormEvent<HTMLElement>) {
    const control = event.target;
    if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) return null;
    const target = criarAlvosLinguagem(carta, true).find((item) => item.targetId === control.id);
    return target ? { target, control } : null;
  }

  function handleEditorialChange(event: FormEvent<HTMLElement>) {
    const match = editorialTargetFromEvent(event);
    if (!match) return;
    setLanguageChecklist((current) => ({ ...current, [match.target.fieldPath]: undefined }));
    setLanguageGeometry((current) => ({ ...current, [match.target.fieldPath]: undefined }));
    setResolvedJargon(new Set());
    setLanguageReview(criarRevisaoNaoAnalisada(revision + 1));
  }

  function handleEditorialBlur(event: FormEvent<HTMLElement>) {
    const match = editorialTargetFromEvent(event);
    if (!match || !match.control.value.trim()) return;
    const measurement = medirParagrafosDoControle(match.control, revision);
    const geometry = measurement
      ? { ...languageGeometry, [match.target.fieldPath]: { text: match.control.value, ...measurement } }
      : languageGeometry;
    setLanguageGeometry(geometry);
    setLanguageReview(analyzeLanguage(languageChecklist, geometry, resolvedJargon));
  }

  function answerChecklist(fieldPath: string, key: keyof NonNullable<LanguageChecklist[string]>, answer: LanguageManualAnswer) {
    const checklist = { ...languageChecklist, [fieldPath]: { ...languageChecklist[fieldPath], [key]: answer } };
    setLanguageChecklist(checklist);
    setLanguageReview(analyzeLanguage(checklist, languageGeometry, resolvedJargon));
  }

  function focusLanguageTarget(target: LanguageTargetReview) {
    setPartId(target.partId);
    focusAfterRender(target.targetId);
  }

  function confirmJargon(found: LanguageOccurrence) {
    const target = criarAlvosLinguagem(carta).find((item) => item.targetId === found.targetId);
    const explanation = explanationDrafts[found.id] ?? "";
    if (!target || !explicacaoJargaoValida(target.text, found, explanation)) {
      announce("Informe o trecho explicativo na mesma frase ou na frase seguinte do mesmo parágrafo.");
      return;
    }
    const resolved = new Set(resolvedJargon).add(found.id);
    setResolvedJargon(resolved);
    setLanguageReview(analyzeLanguage(languageChecklist, languageGeometry, resolved));
    announce("Explicação vinculada a esta revisão editorial.");
  }

  /* Part tabs and the in-card navigation: change part and move focus to its heading (start of the card). */
  function goToPart(id: CharterPartId) {
    setPartId(id);
    focusAfterRender("charter-part-title");
  }

  function focusIssue(item: ValidacaoCarta) {
    setPartId(item.partId);
    focusAfterRender(item.targetId);
  }

  function addDocument() {
    const id = uid();
    update((next) => adicionarDocumento(next, id));
    announce("Documento adicionado.");
    focusAfterRender(`carta-document-${id}-name`);
  }

  function removeDocument(id: string) {
    const index = carta.publicoRequisitos.documentos.findIndex((item) => item.id === id);
    const remaining = carta.publicoRequisitos.documentos.filter((item) => item.id !== id);
    const nextTarget = remaining[index]?.id ?? remaining[index - 1]?.id;
    update((next) => removerDocumentoDaCarta(next, id));
    announce("Documento removido.");
    focusAfterRender(nextTarget ? `carta-document-${nextTarget}-name` : "carta-add-document");
  }

  function addStep() {
    const id = uid();
    update((next) => adicionarEtapa(next, id));
    announce("Etapa adicionada.");
    focusAfterRender(`carta-step-${id}-titulo`);
  }

  function removeStep(id: string) {
    const index = carta.etapas.findIndex((item) => item.id === id);
    const remaining = carta.etapas.filter((item) => item.id !== id);
    const nextTarget = remaining[index]?.id ?? remaining[index - 1]?.id;
    update((next) => removerEtapaDaCarta(next, id));
    announce("Etapa removida.");
    focusAfterRender(nextTarget ? `carta-step-${nextTarget}-titulo` : "carta-add-step");
  }

  function moveStep(id: string, direction: -1 | 1) {
    const from = carta.etapas.findIndex((item) => item.id === id);
    const to = from + direction;
    if (from < 0 || to < 0 || to >= carta.etapas.length) return;
    update((next) => moverEtapaNaCarta(next, id, direction));
    announce(`Etapa movida para a posição ${to + 1}.`);
    focusAfterRender(`carta-step-${id}-move-${direction < 0 ? "up" : "down"}`);
  }

  const [titleLead] = charterFormPageContent.title.split(charterFormPageContent.titleHighlight);
  return <div className="charter-form-page"><div className="charter-form-container">
    <Breadcrumb path="/formulario-carta" />
    <GuideStepper current="elaborar" />
    <header className="charter-form-header"><FlowStepBadge step="elaborar" /><p className="eyebrow">{charterFormPageContent.sectionLabel}</p><h1>{titleLead}<span>{charterFormPageContent.titleHighlight}</span></h1><p>{charterFormPageContent.description}</p></header>
    <p className="sr-only" aria-live="polite">{announcement}</p>
    <StorageNotice mode={storageMode} status={loadStatus} replace={replaceStoredCarta} />
    {review && !reviewIsCurrent ? <div className="charter-session-notice"><strong>A Carta foi alterada após a última revisão.</strong><p>Revise novamente para confirmar o estado atual.</p></div> : null}
    <div className="charter-form-layout">
      <div className="charter-form-main">
        <section className="charter-progress" aria-labelledby="charter-progress-title">
          <div className="charter-progress__row">
            <h2 id="charter-progress-title">{charterFormPageContent.progress.title}</h2>
            <span className="charter-progress__count">{filledCount} de {requiredFields.length} preenchidos</span>
            {currentIssues.length ? <button type="button" className="charter-progress__badge" aria-expanded={showPending} aria-controls="charter-pending" onClick={() => setPendingOpen(!showPending)}><CircleAlert size={14} aria-hidden="true" />{currentIssues.length} {currentIssues.length === 1 ? "pendência" : "pendências"}<ChevronDown size={14} aria-hidden="true" className="charter-progress__chevron" /></button> : <span className="charter-progress__badge charter-progress__badge--done">Sem pendências detectadas</span>}
          </div>
          <div className="charter-progress__bar" role="progressbar" aria-label="Campos obrigatórios preenchidos" aria-valuemin={0} aria-valuemax={requiredFields.length} aria-valuenow={filledCount}><span style={{ width: `${(filledCount / requiredFields.length) * 100}%` }} /></div>
        </section>
        {currentIssues.length ? <section id="charter-pending" className="charter-pending" aria-labelledby="charter-pending-title" hidden={!showPending}>
          <h2 id="charter-pending-title">{charterFormPageContent.progress.question}</h2>
          <ul>{currentIssues.map((item) => <li key={`${item.campo}-${item.targetId}`}><button type="button" onClick={() => focusIssue(item)}><span className="charter-pending__icon" aria-hidden="true">!</span><span><strong>{item.label}</strong><small>{item.mensagem === REQUIRED_MESSAGE ? "Obrigatório" : item.mensagem} · Clique para ir ao campo</small></span></button></li>)}</ul>
        </section> : null}
        <nav className="charter-part-tabs" aria-label="Partes da Carta"><ol>{parts.map((item, index) => <li key={item.id}><button type="button" aria-current={item.id === partId ? "step" : undefined} className={item.id === partId ? "is-active" : ""} onClick={() => goToPart(item.id)}><span aria-hidden="true">{index + 1}</span>{item.shortTitle}</button></li>)}</ol></nav>
        <LanguageReviewContext.Provider value={languageReview}><main className="charter-form-content" onChangeCapture={handleEditorialChange} onBlurCapture={handleEditorialBlur}>
          <section className="charter-part-heading"><p className="eyebrow">Parte {partIndex + 1} de {parts.length}</p><h2 id="charter-part-title" tabIndex={-1}>{part.title}</h2><p>{part.description}</p></section>
        {partId === "about-service" ? <AboutService carta={carta} update={update} errorFor={errorFor} touch={markTouched} announce={announce} /> : null}
        {partId === "audience-requirements" ? <Audience carta={carta} update={update} errorFor={errorFor} touch={markTouched} addDocument={addDocument} removeDocument={removeDocument} /> : null}
        {partId === "service-flow" ? <ServiceFlow carta={carta} update={update} errorFor={errorFor} touch={markTouched} addStep={addStep} removeStep={removeStep} moveStep={moveStep} /> : null}
        {partId === "service-attendance" ? <Attendance carta={carta} update={update} errorFor={errorFor} touch={markTouched} /> : null}
        {partId === "final-information" ? <FinalInfo carta={carta} update={update} touch={markTouched} /> : null}
          <div className="charter-part-navigation">
            {partIndex === 0
              ? previousStep ? <ButtonLink href={previousStep.href} variant="outline-navy" iconLeft={<ArrowLeft size={16} aria-hidden="true" />}>Voltar: {previousStep.shortTitle}</ButtonLink> : <span />
              : <button type="button" className="button-link button-link--outline-navy" onClick={() => goToPart(parts[partIndex - 1].id)}><ArrowLeft size={16} aria-hidden="true" />Voltar: {parts[partIndex - 1].shortTitle}</button>}
            {partIndex < parts.length - 1
              ? <button type="button" className="button-link button-link--primary" onClick={() => goToPart(parts[partIndex + 1].id)}>Continuar<ArrowRight size={16} aria-hidden="true" /></button>
              : <button type="button" className="button-link button-link--primary" onClick={runReview}>Revisar Carta</button>}
          </div>
        {reviewIsCurrent ? <ReviewSummary review={review} ready={ready} focusIssue={focusIssue} /> : null}
        {languageReview ? <LanguageSummary review={languageReview} checklist={languageChecklist} explanationDrafts={explanationDrafts} setExplanationDrafts={setExplanationDrafts} answerChecklist={answerChecklist} focusTarget={focusLanguageTarget} confirmJargon={confirmJargon} /> : null}
        </main></LanguageReviewContext.Provider>
      </div>
      <aside className="charter-live-preview" aria-labelledby={`form-preview-${part.id}-title`}><CartaPreview model={previewModel} idPrefix={`form-preview-${part.id}`} headingLevel={2} scrollable headerAction={<a className="carta-preview-card__action" href={withFluxo("/previa")}>Abrir prévia completa</a>} /></aside>
    </div>
  </div></div>;
}

type CommonPartProps = { carta: CartaServico; update: (mutate: (next: CartaServico) => void | CartaServico) => void; errorFor: (path: string) => ValidacaoCarta | undefined; touch: (path: string) => void };
type FieldProps = { label: string; id: string; path: string; value: string; onChange: (value: string) => void; touch: (path: string) => void; issue?: ValidacaoCarta; help?: string; type?: "text" | "url"; guidance?: PreparationInformationId; guidanceNote?: string; required?: boolean; extra?: ReactNode };

function Field({ label, id, path, value, onChange, touch, issue, help, type = "text", guidance, guidanceNote, required, extra }: FieldProps) {
  const descriptionId = `${id}-description`;
  const editorial = useContext(LanguageReviewContext)?.occurrences.filter((item) => item.fieldPath === path) ?? [];
  const editorialId = `${id}-editorial`;
  const describedBy = [help || issue ? descriptionId : "", editorial.length ? editorialId : ""].filter(Boolean).join(" ") || undefined;
  return <FieldShell label={label} htmlFor={id} guidance={guidance} guidanceNote={guidanceNote} required={required} filled={!!value.trim()} extra={extra}><input id={id} type={type} value={value} aria-required={required || undefined} onChange={(event) => onChange(event.target.value)} onBlur={() => touch(path)} aria-invalid={issue ? true : undefined} aria-describedby={describedBy} />{help || issue ? <small id={descriptionId} className={issue ? "charter-error" : undefined}>{issue?.mensagem ?? help}</small> : null}{editorial.length ? <EditorialMessages id={editorialId} occurrences={editorial} /> : null}</FieldShell>;
}

function TextArea(props: FieldProps) {
  const { label, id, path, value, onChange, touch, issue, help, guidance, guidanceNote, required, extra } = props;
  const descriptionId = `${id}-description`;
  const editorial = useContext(LanguageReviewContext)?.occurrences.filter((item) => item.fieldPath === path) ?? [];
  const editorialId = `${id}-editorial`;
  const describedBy = [help || issue ? descriptionId : "", editorial.length ? editorialId : ""].filter(Boolean).join(" ") || undefined;
  return <FieldShell label={label} htmlFor={id} guidance={guidance} guidanceNote={guidanceNote} required={required} filled={!!value.trim()} extra={extra}><textarea id={id} value={value} aria-required={required || undefined} onChange={(event) => onChange(event.target.value)} onBlur={() => touch(path)} rows={5} aria-invalid={issue ? true : undefined} aria-describedby={describedBy} />{help || issue ? <small id={descriptionId} className={issue ? "charter-error" : undefined}>{issue?.mensagem ?? help}</small> : null}{editorial.length ? <EditorialMessages id={editorialId} occurrences={editorial} /> : null}</FieldShell>;
}

function EditorialMessages({ id, occurrences }: { id: string; occurrences: readonly LanguageOccurrence[] }) {
  return <span id={id} className="charter-editorial-messages">{occurrences.map((item) => <small key={item.id}>{item.message}</small>)}</span>;
}

/* Per-field guidance. Content comes from "Organizar informações" (organizeInformationPageContent),
   the same data source as that page, so the text is not duplicated. */
function findGuidance(infoId?: PreparationInformationId) {
  return infoId ? organizeInformationPageContent.information.find((item) => item.id === infoId) : undefined;
}

/* Toggle ("? Ver orientação" / "Ocultar orientação") plus the panel it controls. */
function useFieldGuidance(infoId: PreparationInformationId | undefined, fieldId: string, note?: string) {
  const [open, setOpen] = useState(false);
  const info = findGuidance(infoId);
  if (!info) return { toggle: null, panel: null };
  const panelId = `${fieldId}-guidance`;
  const toggle = <button type="button" className="field-guidance-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}><CircleHelp size={15} aria-hidden="true" />{open ? "Ocultar orientação" : "Ver orientação"}</button>;
  const panel = <GuidancePanel id={panelId} info={info} note={note} open={open} />;
  return { toggle, panel };
}

function GuidancePanel({ id, info, note, open }: { id: string; info: PreparationInformation; note?: string; open: boolean }) {
  return <div id={id} className={`field-guidance${open ? " is-open" : ""}`} role="region" aria-label={`Orientação: ${info.title}`}><div className="field-guidance__inner"><div className="field-guidance__content">
    <p className="field-guidance__title"><Sparkles size={18} aria-hidden="true" />Como identificar?</p>
    {info.howToIdentify.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    {note ? <p>{note}</p> : null}
    {info.avoid || info.prefer ? <div className="compare-cards">
      {info.avoid ? <div className="compare-card compare-card--avoid"><p className="compare-card__label">Evite</p><p className="compare-card__text">{info.avoid}</p></div> : null}
      {info.prefer ? <div className="compare-card compare-card--prefer"><p className="compare-card__label">Prefira</p><p className="compare-card__text">{info.prefer}</p></div> : null}
    </div> : null}
    {info.tips.length ? <div className="field-guidance__tips"><p className="field-guidance__title field-guidance__title--tips"><Lightbulb size={18} aria-hidden="true" />Dicas</p><ul>{info.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul></div> : null}
  </div></div></div>;
}

/* "Preenchido" once the field has content; "Necessário" while a required field is empty. */
function FieldStatus({ required, filled }: { required?: boolean; filled?: boolean }) {
  if (filled) return <span className="field-status field-status--filled">Preenchido</span>;
  if (required) return <span className="field-status field-status--required">Necessário</span>;
  return null;
}

/* Field wrapper: label (required mark + status badge, guidance toggle on the right), the control,
   an optional extra block (e.g. "Sugestão de melhoria"), then the guidance panel. */
function FieldShell({ label, htmlFor, guidance, guidanceNote, required, filled, extra, children }: { label: string; htmlFor: string; guidance?: PreparationInformationId; guidanceNote?: string; required?: boolean; filled?: boolean; extra?: ReactNode; children: ReactNode }) {
  const { toggle, panel } = useFieldGuidance(guidance, htmlFor, guidanceNote);
  return <div className="charter-field"><span className="charter-field__label-row"><span className="charter-field__label"><label htmlFor={htmlFor}>{label}{required ? <><span className="charter-field__required" aria-hidden="true"> *</span><span className="sr-only"> (obrigatório)</span></> : null}</label><FieldStatus required={required} filled={filled} /></span>{toggle}</span>{children}{extra}{panel}</div>;
}

/* "Sugestão de melhoria" for the service name (see carta.suggestions). The live region is always
   rendered so screen readers hear the suggestion when it appears. */
function NameSuggestion({ value, apply }: { value: string; apply: (suggestion: string) => void }) {
  const suggestion = sugerirNomeServico(value);
  const show = suggestion !== null && suggestion !== value.trim();
  return <div aria-live="polite">{show ? <div className="field-suggestion">
    <p className="field-suggestion__title"><Sparkles size={16} aria-hidden="true" />Sugestão de melhoria</p>
    <p>{languageMessages.serviceNameInfinitive}</p>
    <p className="field-suggestion__value"><span className="sr-only">Sugestão: </span>{suggestion}</p>
    <div className="field-suggestion__actions"><button type="button" className="field-suggestion__apply" onClick={() => apply(suggestion!)}>Aplicar sugestão</button><a href={withFluxo("/linguagem-simples")}>Ver mais sobre Linguagem simples<ArrowRight size={14} aria-hidden="true" /></a></div>
  </div> : null}</div>;
}

function AboutService({ carta, update, errorFor, touch, announce }: CommonPartProps & { announce: (message: string) => void }) {
  const subcategories = carta.sobreServico.categoria ? subcategoriasPorCategoria[carta.sobreServico.categoria] : [];
  return <div className="charter-card-grid">
    <Field label="Nome do serviço" id="carta-service-name" path="sobreServico.nome" value={carta.sobreServico.nome} onChange={(value) => update((next) => { next.sobreServico.nome = value; })} touch={touch} issue={errorFor("sobreServico.nome")} guidance="service-name" required extra={<NameSuggestion value={carta.sobreServico.nome} apply={(suggestion) => { update((next) => { next.sobreServico.nome = suggestion; }); announce("Sugestão aplicada ao nome do serviço."); document.getElementById("carta-service-name")?.focus(); }} />} />
    <Field label="Nome popular" id="carta-popular-name" path="sobreServico.nomePopular" value={carta.sobreServico.nomePopular} onChange={(value) => update((next) => { next.sobreServico.nomePopular = value; })} touch={touch} guidance="popular-name" />
    <TextArea label="O que é o serviço" id="carta-service-description" path="sobreServico.descricao" value={carta.sobreServico.descricao} onChange={(value) => update((next) => { next.sobreServico.descricao = value; })} touch={touch} issue={errorFor("sobreServico.descricao")} help="Use até 20 palavras significativas em toda a descrição." guidance="service-description" required />
    <FieldShell label="Categoria" htmlFor="carta-category" guidance="category" required filled={!!carta.sobreServico.categoria}><select id="carta-category" aria-required="true" value={carta.sobreServico.categoria ?? ""} onBlur={() => touch("sobreServico.categoria")} aria-invalid={errorFor("sobreServico.categoria") ? true : undefined} onChange={(event) => { const value = (event.target.value || null) as CartaServico["sobreServico"]["categoria"]; const cleared = !!carta.sobreServico.subcategoria; update((next) => selecionarCategoria(next, value)); if (cleared) announce("A subcategoria foi limpa porque a categoria mudou."); }}><option value="">Selecione</option>{categoriasServico.map((item) => <option key={item}>{item}</option>)}</select>{errorFor("sobreServico.categoria") ? <small className="charter-error">{errorFor("sobreServico.categoria")!.mensagem}</small> : null}</FieldShell>
    <FieldShell label="Subcategoria" htmlFor="carta-subcategory" required filled={!!carta.sobreServico.subcategoria}><select id="carta-subcategory" aria-required="true" value={carta.sobreServico.subcategoria ?? ""} disabled={!carta.sobreServico.categoria} onBlur={() => touch("sobreServico.subcategoria")} aria-invalid={errorFor("sobreServico.subcategoria") ? true : undefined} onChange={(event) => update((next) => { next.sobreServico.subcategoria = (event.target.value || null) as CartaServico["sobreServico"]["subcategoria"]; })}><option value="">Selecione</option>{subcategories.map((item) => <option key={item}>{item}</option>)}</select>{errorFor("sobreServico.subcategoria") ? <small className="charter-error">{errorFor("sobreServico.subcategoria")!.mensagem}</small> : null}</FieldShell>
    <Field label="Tópico" id="carta-topic" path="sobreServico.topico" value={carta.sobreServico.topico} onChange={(value) => update((next) => { next.sobreServico.topico = value; })} touch={touch} help="Escreva o assunto mais específico, se houver." />
    <label className="charter-check charter-field" htmlFor="carta-active"><input id="carta-active" type="checkbox" checked={carta.sobreServico.ativo} onChange={(event) => update((next) => { next.sobreServico.ativo = event.target.checked; })} /><span>Serviço ativo</span><small>Este é apenas o estado configurado na Carta; não publica nem despublica o serviço.</small></label>
  </div>;
}

function Audience({ carta, update, errorFor, touch, addDocument, removeDocument }: CommonPartProps & { addDocument: () => void; removeDocument: (id: string) => void }) {
  const cost = carta.publicoRequisitos.custo;
  const documentsGuide = useFieldGuidance("documents", "carta-documents");
  const costsGuide = useFieldGuidance("costs", "carta-costs");
  return <div className="charter-card-grid">
    <fieldset id="carta-specific-audience" className="charter-fieldset" tabIndex={-1}><legend>Público específico <small>Escolha até 2 grupos.</small></legend><div className="charter-options">{publicosEspecificos.map((item) => <label key={item}><input type="checkbox" checked={carta.publicoRequisitos.publicosEspecificos.includes(item)} disabled={!carta.publicoRequisitos.publicosEspecificos.includes(item) && carta.publicoRequisitos.publicosEspecificos.length >= 2} onChange={() => update((next) => { next.publicoRequisitos.publicosEspecificos = next.publicoRequisitos.publicosEspecificos.includes(item) ? next.publicoRequisitos.publicosEspecificos.filter((value) => value !== item) : [...next.publicoRequisitos.publicosEspecificos, item]; })} />{item}</label>)}</div></fieldset>
    <fieldset id="carta-user-profile" className="charter-fieldset charter-fieldset--wide" tabIndex={-1} aria-invalid={errorFor("publicoRequisitos.perfisUsuario") ? true : undefined}><legend>Perfil do usuário <small>Selecione ao menos um.</small></legend><div className="charter-options charter-options--many">{perfisUsuario.map((item) => <label key={item}><input type="checkbox" checked={carta.publicoRequisitos.perfisUsuario.includes(item)} onBlur={() => touch("publicoRequisitos.perfisUsuario")} onChange={() => update((next) => { next.publicoRequisitos.perfisUsuario = next.publicoRequisitos.perfisUsuario.includes(item) ? next.publicoRequisitos.perfisUsuario.filter((value) => value !== item) : [...next.publicoRequisitos.perfisUsuario, item]; })} />{item}</label>)}</div>{errorFor("publicoRequisitos.perfisUsuario") ? <small className="charter-error">{errorFor("publicoRequisitos.perfisUsuario")!.mensagem}</small> : null}</fieldset>
    <Field label="Quem pode utilizar" id="carta-who-can-use" path="publicoRequisitos.quemPodeUtilizar" value={carta.publicoRequisitos.quemPodeUtilizar} onChange={(value) => update((next) => { next.publicoRequisitos.quemPodeUtilizar = value; })} touch={touch} issue={errorFor("publicoRequisitos.quemPodeUtilizar")} required guidance="audience" guidanceNote="Selecione até dois públicos específicos, ao menos um perfil e descreva as condições de acesso." />
    <fieldset className="charter-fieldset charter-fieldset--wide"><legend><span className="charter-field__label-row">Documentos necessários{documentsGuide.toggle}</span><small>Se nenhum documento for exigido, mantenha a lista vazia.</small></legend>{carta.publicoRequisitos.documentos.map((document, index) => <div className="charter-collection-row" key={document.id}><Field label={`Documento ${index + 1}`} id={`carta-document-${document.id}-name`} path={`publicoRequisitos.documentos.${document.id}.nome`} value={document.nome} onChange={(value) => update((next) => { const item = next.publicoRequisitos.documentos.find((entry) => entry.id === document.id); if (item) item.nome = value; })} touch={touch} issue={errorFor(`publicoRequisitos.documentos.${document.id}.nome`)} required /><button type="button" className="charter-remove" onClick={() => removeDocument(document.id)}><Trash2 size={16} aria-hidden="true" />Remover documento {index + 1}</button></div>)}<button id="carta-add-document" type="button" className="button-link button-link--outline-navy" onClick={addDocument}><Plus size={16} aria-hidden="true" />Adicionar documento</button>{documentsGuide.panel}</fieldset>
    <fieldset id="carta-costs" className="charter-fieldset" tabIndex={-1}><legend><span className="charter-field__label-row">Custos e taxas{costsGuide.toggle}</span></legend><div className="charter-options">{([['gratuito','Gratuito'],['sob-consulta','Sob consulta'],['com-taxa','Com taxa']] as const).map(([id, label]) => <label key={id}><input type="radio" name="carta-cost" checked={cost.tipo === id} onBlur={() => touch("publicoRequisitos.custo.tipo")} onChange={() => update((next) => { next.publicoRequisitos.custo.tipo = id; })} />{label}</label>)}</div>{errorFor("publicoRequisitos.custo.tipo") ? <small className="charter-error">{errorFor("publicoRequisitos.custo.tipo")!.mensagem}</small> : null}{cost.tipo && cost.tipo !== "gratuito" ? <Field label="Valor, orientação ou link para consulta" id="carta-cost-detail" path="publicoRequisitos.custo.detalhe" value={cost.detalhe} onChange={(value) => update((next) => { next.publicoRequisitos.custo.detalhe = value; })} touch={touch} issue={errorFor("publicoRequisitos.custo.detalhe")} /> : null}{costsGuide.panel}</fieldset>
    <div className="charter-inline-fields"><Field label="Prazo máximo" id="carta-deadline" path="publicoRequisitos.prazo.maximo" value={carta.publicoRequisitos.prazo.maximo} onChange={(value) => update((next) => { next.publicoRequisitos.prazo.maximo = value; })} touch={touch} issue={errorFor("publicoRequisitos.prazo.maximo")} help="Use um inteiro positivo, sem zeros à esquerda." guidance="deadline" required /><FieldShell label="Tipo de prazo" htmlFor="carta-deadline-type" required filled={!!carta.publicoRequisitos.prazo.tipo}><select id="carta-deadline-type" aria-required="true" value={carta.publicoRequisitos.prazo.tipo ?? ""} onBlur={() => touch("publicoRequisitos.prazo.tipo")} onChange={(event) => update((next) => { next.publicoRequisitos.prazo.tipo = (event.target.value || null) as CartaServico["publicoRequisitos"]["prazo"]["tipo"]; })}><option value="">Selecione</option>{tiposPrazo.map((item) => <option key={item}>{item}</option>)}</select>{errorFor("publicoRequisitos.prazo.tipo") ? <small className="charter-error">{errorFor("publicoRequisitos.prazo.tipo")!.mensagem}</small> : null}</FieldShell></div>
  </div>;
}

function ServiceFlow({ carta, update, errorFor, touch, addStep, removeStep, moveStep }: CommonPartProps & { addStep: () => void; removeStep: (id: string) => void; moveStep: (id: string, direction: -1 | 1) => void }) {
  const stepsGuide = useFieldGuidance("steps", "carta-steps");
  return <div className="charter-card-grid"><fieldset className="charter-fieldset charter-fieldset--wide"><legend><span className="charter-field__label-row">Etapas do serviço{stepsGuide.toggle}</span></legend>{carta.etapas.map((step, index) => <article className="charter-step" key={step.id}><div className="charter-step__heading"><strong>Etapa {index + 1}</strong><div className="charter-step__actions"><button id={`carta-step-${step.id}-move-up`} type="button" disabled={index === 0} onClick={() => moveStep(step.id, -1)} aria-label={`Mover etapa ${index + 1} para cima`}><ArrowUp size={16} aria-hidden="true" /></button><button id={`carta-step-${step.id}-move-down`} type="button" disabled={index === carta.etapas.length - 1} onClick={() => moveStep(step.id, 1)} aria-label={`Mover etapa ${index + 1} para baixo`}><ArrowDown size={16} aria-hidden="true" /></button><button type="button" className="charter-remove" onClick={() => removeStep(step.id)}><Trash2 size={16} aria-hidden="true" />Remover</button></div></div><Field label="Título da etapa" id={`carta-step-${step.id}-titulo`} path={`etapas.${step.id}.titulo`} value={step.titulo} onChange={(value) => update((next) => { const item = next.etapas.find((entry) => entry.id === step.id); if (item) item.titulo = value; })} touch={touch} issue={errorFor(`etapas.${step.id}.titulo`)} required /><TextArea label="Orientação ao cidadão" id={`carta-step-${step.id}-orientacaoCidadao`} path={`etapas.${step.id}.orientacaoCidadao`} value={step.orientacaoCidadao} onChange={(value) => update((next) => { const item = next.etapas.find((entry) => entry.id === step.id); if (item) item.orientacaoCidadao = value; })} touch={touch} issue={errorFor(`etapas.${step.id}.orientacaoCidadao`)} required /><label className="charter-field" htmlFor={`carta-step-${step.id}-modalidade`}><span>Modalidade</span><select id={`carta-step-${step.id}-modalidade`} value={step.modalidade ?? ""} onBlur={() => touch(`etapas.${step.id}.modalidade`)} onChange={(event) => update((next) => { const item = next.etapas.find((entry) => entry.id === step.id); if (item) item.modalidade = (event.target.value || null) as CartaServico["etapas"][number]["modalidade"]; })}><option value="">Selecione</option>{modalidadesEtapa.map((item) => <option key={item}>{item}</option>)}</select>{errorFor(`etapas.${step.id}.modalidade`) ? <small className="charter-error">{errorFor(`etapas.${step.id}.modalidade`)!.mensagem}</small> : null}</label></article>)}<button id="carta-add-step" type="button" className="button-link button-link--outline-navy" onClick={addStep}><Plus size={16} aria-hidden="true" />Adicionar etapa</button>{errorFor("etapas") ? <small className="charter-error">{errorFor("etapas")!.mensagem}</small> : null}{stepsGuide.panel}</fieldset></div>;
}

function Attendance({ carta, update, errorFor, touch }: CommonPartProps) {
  const attendance = carta.atendimento;
  const scheduled = attendance.exigeAgendamento === true;
  const online = scheduled && attendance.tiposAgendamento.includes("online");
  const external = online && attendance.sistemaAgendamento === "sistema-externo";
  return <div className="charter-card-grid"><FieldShell label="Necessita de agendamento?" htmlFor="carta-requires-scheduling" required filled={attendance.exigeAgendamento !== null} guidance="scheduling" guidanceNote="O sistema é necessário apenas quando o tipo inclui On-line; dados ocultos continuam preservados para uma possível restauração."><select id="carta-requires-scheduling" aria-required="true" value={attendance.exigeAgendamento === null ? "" : attendance.exigeAgendamento ? "sim" : "nao"} onBlur={() => touch("atendimento.exigeAgendamento")} onChange={(event) => update((next) => { next.atendimento.exigeAgendamento = event.target.value === "" ? null : event.target.value === "sim"; })}><option value="">Selecione</option><option value="sim">Sim</option><option value="nao">Não</option></select>{errorFor("atendimento.exigeAgendamento") ? <small className="charter-error">{errorFor("atendimento.exigeAgendamento")!.mensagem}</small> : null}</FieldShell>{scheduled ? <fieldset id="carta-scheduling-types" className="charter-fieldset charter-fieldset--wide" tabIndex={-1}><legend>Tipo de agendamento</legend><div className="charter-options">{(["online", "presencial"] as TipoAgendamento[]).map((type) => <label key={type}><input type="checkbox" checked={attendance.tiposAgendamento.includes(type)} onBlur={() => touch("atendimento.tiposAgendamento")} onChange={() => update((next) => { next.atendimento.tiposAgendamento = next.atendimento.tiposAgendamento.includes(type) ? next.atendimento.tiposAgendamento.filter((item) => item !== type) : [...next.atendimento.tiposAgendamento, type]; })} />{type === "online" ? "Online" : "Presencial"}</label>)}</div>{errorFor("atendimento.tiposAgendamento") ? <small className="charter-error">{errorFor("atendimento.tiposAgendamento")!.mensagem}</small> : null}</fieldset> : null}{online ? <fieldset id="carta-scheduling-system" className="charter-fieldset charter-fieldset--wide" tabIndex={-1}><legend>Sistema usado no agendamento on-line</legend><div className="charter-options"><label><input type="radio" name="carta-scheduling-system" checked={attendance.sistemaAgendamento === "paraiba-digital"} onBlur={() => touch("atendimento.sistemaAgendamento")} onChange={() => update((next) => { next.atendimento.sistemaAgendamento = "paraiba-digital"; })} />Paraíba Digital</label><label><input type="radio" name="carta-scheduling-system" checked={attendance.sistemaAgendamento === "sistema-externo"} onBlur={() => touch("atendimento.sistemaAgendamento")} onChange={() => update((next) => { next.atendimento.sistemaAgendamento = "sistema-externo"; })} />Outro sistema ou site</label></div>{errorFor("atendimento.sistemaAgendamento") ? <small className="charter-error">{errorFor("atendimento.sistemaAgendamento")!.mensagem}</small> : null}</fieldset> : null}{external ? <><Field label="Link do agendamento" id="carta-scheduling-link" path="atendimento.linkAgendamento" value={attendance.linkAgendamento} type="url" onChange={(value) => update((next) => { next.atendimento.linkAgendamento = value; })} touch={touch} issue={errorFor("atendimento.linkAgendamento")} /><fieldset id="carta-scheduling-display" className="charter-fieldset" tabIndex={-1}><legend>Como será exibido?</legend><div className="charter-options"><label><input type="radio" name="carta-scheduling-display" checked={attendance.exibicaoAgendamento === "dentro-paraiba-digital"} onBlur={() => touch("atendimento.exibicaoAgendamento")} onChange={() => update((next) => { next.atendimento.exibicaoAgendamento = "dentro-paraiba-digital"; })} />Dentro do Paraíba Digital</label><label><input type="radio" name="carta-scheduling-display" checked={attendance.exibicaoAgendamento === "nova-pagina"} onBlur={() => touch("atendimento.exibicaoAgendamento")} onChange={() => update((next) => { next.atendimento.exibicaoAgendamento = "nova-pagina"; })} />Em uma nova página</label></div>{errorFor("atendimento.exibicaoAgendamento") ? <small className="charter-error">{errorFor("atendimento.exibicaoAgendamento")!.mensagem}</small> : null}</fieldset></> : null}</div>;
}

function FinalInfo({ carta, update, touch }: Pick<CommonPartProps, "carta" | "update" | "touch">) {
  return <div className="charter-card-grid"><TextArea label="Informações adicionais importantes" id="carta-additional-information" path="informacoesFinais.informacoesAdicionais" value={carta.informacoesFinais.informacoesAdicionais} onChange={(value) => update((next) => { next.informacoesFinais.informacoesAdicionais = value; })} touch={touch} guidance="additional-information" /><Field label="Palavras-chave" id="carta-keywords" path="informacoesFinais.palavrasChave" value={carta.informacoesFinais.palavrasChave} onChange={(value) => update((next) => { next.informacoesFinais.palavrasChave = value; })} touch={touch} guidance="keywords" /></div>;
}

function StorageNotice({ mode, status, replace }: { mode: "session" | "memory-only" | "replacement-required"; status: string; replace: () => boolean }) {
  if (mode === "session") return null;
  return <aside className="charter-session-notice" role="status"><strong>{mode === "replacement-required" ? "Não foi possível recuperar a Carta salva." : "A Carta está somente na memória."}</strong><p>{mode === "replacement-required" ? `O registro existente (${status === "unsupported" ? "de outra versão" : "inválido"}) foi preservado e não será sobrescrito sem sua confirmação.` : "Se a página for recarregada, as alterações podem ser perdidas."}</p>{mode === "replacement-required" ? <button type="button" className="button-link button-link--outline-navy" onClick={replace}>Usar esta nova Carta na sessão</button> : null}</aside>;
}

function ReviewSummary({ review, ready, focusIssue }: { review: NonNullable<ReturnType<typeof useCartaSession>["review"]>; ready: boolean; focusIssue: (issue: ValidacaoCarta) => void }) {
  return <section className={`charter-review ${ready ? "is-complete" : "has-issues"}`} aria-live="polite"><h3>{review.status === "failed" ? "Não foi possível concluir a revisão" : ready ? "Informações obrigatórias concluídas" : "Ainda há informações para revisar"}</h3>{review.status === "failed" ? <p>Tente revisar novamente. A Carta continua disponível para edição.</p> : review.issues.length ? <ol>{review.issues.map((item) => <li key={`${item.campo}-${item.mensagem}`}><button type="button" onClick={() => focusIssue(item)}><strong>{item.label}:</strong> {item.mensagem}</button></li>)}</ol> : <p>A estrutura está completa no snapshot atual. Isso não representa aprovação institucional nem publicação automática.</p>}<div className="charter-review__actions"><ButtonLink href={withFluxo("/previa")} variant="outline-navy">Conferir prévia</ButtonLink><ButtonLink href={withFluxo(charterFormPageContent.completion.action.href)} variant={ready ? "primary" : "secondary"} iconRight={<ArrowRight size={16} aria-hidden="true" />}>{ready ? "Ver tutorial de publicação" : "Consultar tutorial com dados parciais"}</ButtonLink></div></section>;
}

type LanguageSummaryProps = {
  review: LanguageReview;
  checklist: LanguageChecklist;
  explanationDrafts: Record<string, string>;
  setExplanationDrafts: (value: Record<string, string>) => void;
  answerChecklist: (fieldPath: string, key: keyof NonNullable<LanguageChecklist[string]>, answer: LanguageManualAnswer) => void;
  focusTarget: (target: LanguageTargetReview) => void;
  confirmJargon: (occurrence: LanguageOccurrence) => void;
};

function LanguageSummary({ review, checklist, explanationDrafts, setExplanationDrafts, answerChecklist, focusTarget, confirmJargon }: LanguageSummaryProps) {
  return <section className={`charter-language-review ${review.status === "aprovado" ? "is-complete" : "has-guidance"}`} aria-labelledby="language-review-title">
    <h3 id="language-review-title">Revisão em linguagem simples</h3><p><strong>Estado:</strong> {review.status.replaceAll("-", " ")}.</p><p>{review.message}</p>
    {review.targetReviews.map((target) => {
      const answers = checklist[target.fieldPath] ?? {};
      const prose = target.ruleResults.some(({ ruleId }) => ruleId === "information-hierarchy");
      const occurrences = review.occurrences.filter((item) => item.fieldPath === target.fieldPath);
      return <article className="charter-language-target" key={target.fieldPath}><h4><button type="button" onClick={() => focusTarget(target)}>{target.label}</button></h4>
        {occurrences.length ? <ul>{occurrences.map((item) => <li key={item.id}><button type="button" className="charter-language-focus" onClick={() => focusTarget(target)}>{item.message}</button>{item.excerpt ? <blockquote>{item.excerpt}</blockquote> : null}{item.ruleId === "unexplained-jargon" ? <div className="charter-language-explanation"><label htmlFor={`explanation-${safeDomId(item.id)}`}>Trecho que explica o termo</label><input id={`explanation-${safeDomId(item.id)}`} value={explanationDrafts[item.id] ?? ""} onChange={(event) => setExplanationDrafts({ ...explanationDrafts, [item.id]: event.target.value })} /><button type="button" className="button-link button-link--outline-navy" onClick={() => confirmJargon(item)}>Confirmar explicação</button></div> : null}</li>)}</ul> : null}
        <ChecklistQuestion name={`${target.targetId}-jargon`} question={languageMessages.otherJargon} value={answers.otherJargon} onChange={(answer) => answerChecklist(target.fieldPath, "otherJargon", answer)} />
        {prose ? <><ChecklistQuestion name={`${target.targetId}-voice`} question={languageMessages.activeVoice} value={answers.activeVoice} onChange={(answer) => answerChecklist(target.fieldPath, "activeVoice", answer)} /><ChecklistQuestion name={`${target.targetId}-address`} question={languageMessages.clearAddress} value={answers.directAddress} onChange={(answer) => answerChecklist(target.fieldPath, "directAddress", answer)} /><ChecklistQuestion name={`${target.targetId}-hierarchy`} question={languageMessages.hierarchy} value={answers.hierarchy} onChange={(answer) => answerChecklist(target.fieldPath, "hierarchy", answer)} /></> : null}
      </article>;
    })}
    <small>Esta orientação editorial não altera o texto nem bloqueia prévia, navegação, cópia ou exportação.</small>
  </section>;
}

function ChecklistQuestion({ name, question, value, onChange }: { name: string; question: string; value?: LanguageManualAnswer; onChange: (answer: LanguageManualAnswer) => void }) {
  return <fieldset className="charter-language-question"><legend>{question}</legend><div>{(["sim", "nao", "revisar"] as const).map((answer) => <label key={answer}><input type="radio" name={name} checked={value === answer} onChange={() => onChange(answer)} />{answer === "sim" ? "Sim" : answer === "nao" ? "Não" : "A revisar"}</label>)}</div></fieldset>;
}

function safeDomId(value: string) { return value.replace(/[^a-zA-Z0-9_-]/g, "-"); }
