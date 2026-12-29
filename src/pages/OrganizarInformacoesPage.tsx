import { BookOpen, Check, ChevronDown, FileText, Info, Layers, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { PageHeader } from "../components/ui/PageHeader";
import { VerifiedCheck } from "../components/ui/VerifiedCheck";
import { GuideStepper } from "../components/diagnostico/GuideStepper";
import { FlowStepBadge } from "../components/fluxo/StepBadge";
import { organizeInformationPageContent, type PreparationExampleItem, type PreparationTopicId } from "../content/pages/organizar-informacoes";
import { GuideFooter } from "../components/fluxo/GuideFooter";
import { SubtopicNav, type SubtopicNavAction } from "../components/ui/SubtopicNav";
import { GuidancePanel, GuidanceToggle } from "../components/orientacao/GuidancePanel";

/* Icon of each topic in the "Tópicos" list (colour per topic in globals.css, .organize-topic--<id>). */
const topicIcons = { "about-service": FileText, requirements: BookOpen, "service-flow": Layers } as const satisfies Record<PreparationTopicId, unknown>;


/* Content of the "Exemplo de preenchimento" popup: the example shown as form fields already filled in,
   as it will go into the Carta. One part: one field. Several parts: label + field per line (unlabeled part = full-width field,
   note = plain line of context). Parts with a tag (steps): one field per step, with numbered title + tag and the text below. */
function ExampleFields({ example }: { example: string | readonly PreparationExampleItem[] }) {
  const parts = typeof example === "string" ? null : example;
  const stacked = parts?.some((part) => part.tag);
  return <div className="organize-example">
    {!parts ? <p className="organize-example__field">{example as string}</p>
      : stacked ? <ol className="organize-example__steps">{parts.map((part) => <li key={part.label ?? part.value} className="organize-example__field">
        <p className="organize-example__step-title">{part.label}{part.tag ? <span className="organize-example__tag">{part.tag}</span> : null}</p>
        <p className="organize-example__step-text">{part.value}</p>
      </li>)}</ol>
      : <div className="organize-example__rows">{parts.map((part) => part.note
        ? <p key={part.value} className="organize-example__note">{part.value}</p>
        : part.label
          ? <div key={part.label} className="organize-example__row"><span className="organize-example__row-label">{part.label.replace(/:$/, "")}</span><p className="organize-example__field">{part.value}</p></div>
          : <p key={part.value} className="organize-example__field organize-example__field--full">{part.value}</p>)}</div>}
  </div>;
}

/* "Ver exemplo": small button under the description, on the line of "Ver orientação", that opens a popup with the example (saves space on the card).
   Closes with the X, with Esc (focus goes back to the button) or by clicking outside. */
function ExamplePopover({ title, buttonLabel, closeLabel, example }: { title: string; buttonLabel: string; closeLabel: string; example: string | readonly PreparationExampleItem[] }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverId = useId();
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => { if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false); };
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); buttonRef.current?.focus(); } };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => { document.removeEventListener("pointerdown", onPointerDown); document.removeEventListener("keydown", onKeyDown); };
  }, [open]);
  return <div className="organize-example-popover" ref={wrapperRef}>
    <button ref={buttonRef} type="button" className="organize-example-popover__toggle" aria-expanded={open} aria-controls={popoverId} onClick={() => setOpen((value) => !value)}>{buttonLabel}</button>
    {open ? <div id={popoverId} className="organize-example-popover__panel" role="dialog" aria-label={title}>
      <div className="organize-example-popover__header"><p className="organize-example__label">{title}</p><button type="button" className="organize-example-popover__close" aria-label={closeLabel} onClick={() => { setOpen(false); buttonRef.current?.focus(); }}><X size={16} aria-hidden="true" /></button></div>
      <div className="organize-example">
        <ExampleFields example={example} />
      </div>
    </div> : null}
  </div>;
}

/* Status of a topic in the list: none marked, some marked, all marked. */
type TopicStatus = "pending" | "partial" | "done";
const topicStatusText: Record<TopicStatus, string> = { pending: " (pendente)", partial: " (em andamento)", done: " (concluído)" };

export function OrganizarInformacoesPage() {
  const [activeTopic, setActiveTopic] = useState<PreparationTopicId>("about-service");
  const [marked, setMarked] = useState<Set<string>>(() => new Set());
  const [expanded, setExpanded] = useState<string | null>(null);
  /* Mobile only: the topic list of the compact progress panel is collapsible (always shown on desktop). */
  const [topicsOpen, setTopicsOpen] = useState(false);
  const information = useMemo(() => organizeInformationPageContent.information.filter((item) => item.topicId === activeTopic), [activeTopic]);
  const toggleMarked = (id: string) => setMarked((current) => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  const topicIndex = organizeInformationPageContent.topics.findIndex((item) => item.id === activeTopic);
  const [titleLead, titleTail] = organizeInformationPageContent.title.split(organizeInformationPageContent.titleHighlight);
  const { preparation, card, tip } = organizeInformationPageContent;
  const selectTopic = (id: PreparationTopicId) => { setActiveTopic(id); setTopicsOpen(false); };
  /* "Voltar" / "Próximo tópico" at the bottom of the topic card: shows the topic, then brings its card into view. */
  const goToTopic = (index: number) => {
    selectTopic(organizeInformationPageContent.topics[index].id);
    requestAnimationFrame(() => {
      const title = document.getElementById("organize-topic-title");
      title?.closest(".organize-topic-card")?.scrollIntoView({ block: "start" });
      title?.focus({ preventScroll: true });
    });
  };
  const topicActions: SubtopicNavAction[] = [
    ...(topicIndex > 0 ? [{ kind: "back" as const, label: organizeInformationPageContent.topicNavigation.back, onClick: () => goToTopic(topicIndex - 1) }] : []),
    ...(topicIndex < organizeInformationPageContent.topics.length - 1 ? [{ kind: "next" as const, label: organizeInformationPageContent.topicNavigation.next, onClick: () => goToTopic(topicIndex + 1) }] : []),
  ];
  const total = organizeInformationPageContent.information.length;
  const remaining = total - marked.size;
  /* Share of the topic's information already marked (0 to 1): fills the status circle little by little. */
  const topicProgress = (id: PreparationTopicId) => {
    const items = organizeInformationPageContent.information.filter((item) => item.topicId === id);
    return items.filter((item) => marked.has(item.id)).length / items.length;
  };
  const topicStatus = (id: PreparationTopicId): TopicStatus => {
    const items = organizeInformationPageContent.information.filter((item) => item.topicId === id);
    const count = items.filter((item) => marked.has(item.id)).length;
    return count === items.length ? "done" : count > 0 ? "partial" : "pending";
  };
  return <div className="organize-page"><div className="organize-container page-container">
    <Breadcrumb path="/organizar-informacoes" />
    <GuideStepper current="organizar" /><FlowStepBadge step="organizar" />
    <PageHeader className="organize-header" eyebrow={preparation.title} title={<>{titleLead}<span>{organizeInformationPageContent.titleHighlight}</span>{titleTail}</>} description={organizeInformationPageContent.description} />
    <div className="organize-layout">
      <aside className="organize-sidebar" aria-label="Progresso da preparação">
        <div className="organize-progress">
          <h2 className="organize-progress__label">{preparation.title}</h2>
          <p className="organize-progress__count" aria-live="polite"><strong>{marked.size}</strong> {preparation.progressOf} {total} {preparation.progressSuffix}</p>
          <div className="organize-progress__bar" aria-hidden="true"><i style={{ width: `${(marked.size / total) * 100}%` }} /></div>
          <p className="organize-progress__remaining">{remaining === 0 ? preparation.remainingNone : remaining === 1 ? preparation.remainingOne : preparation.remainingMany.replace("{count}", String(remaining))}</p>
          <p className="organize-progress__current">{preparation.currentTopicLabel} <strong>{organizeInformationPageContent.topics[topicIndex].title}</strong></p>
        </div>
        <nav className={`organize-topics${topicsOpen ? " is-open" : ""}`} aria-label={organizeInformationPageContent.topicsLabel}>
          <h2 className="organize-topics__title">{organizeInformationPageContent.topicsLabel}</h2>
          <button type="button" className="organize-topics__toggle" aria-expanded={topicsOpen} aria-controls="organize-topic-list" onClick={() => setTopicsOpen((open) => !open)}>
            {organizeInformationPageContent.topicsLabel}<ChevronDown className="organize-topics__chevron" size={18} aria-hidden="true" />
          </button>
          <ul className="step-list" id="organize-topic-list">{organizeInformationPageContent.topics.map((topic) => {
            const Icon = topicIcons[topic.id];
            const status = topicStatus(topic.id);
            return <li key={topic.id}><button type="button" className={`step-list__item organize-topic organize-topic--${topic.id}`} aria-current={activeTopic === topic.id ? "true" : undefined} onClick={() => selectTopic(topic.id)}>
              <span className="step-list__marker" aria-hidden="true"><Icon className="organize-topic__icon" size={18} strokeWidth={2} /></span>
              <span className="step-list__label">{topic.title}</span>
              {status === "done"
                ? <VerifiedCheck className="organize-topic__status organize-topic__status--done" size={18} />
                : <span className={`organize-topic__status organize-topic__status--${status}`} style={{ "--topic-progress": `${topicProgress(topic.id) * 100}%` } as CSSProperties} aria-hidden="true" />}
              <span className="sr-only">{topicStatusText[status]}</span>
            </button></li>;
          })}</ul>
        </nav>
      </aside>
      <main className="organize-content">
        <section className="content-card organize-topic-card" aria-labelledby="organize-topic-title">
          <div className="organize-topic-heading"><h2 id="organize-topic-title" tabIndex={-1}>{organizeInformationPageContent.topics[topicIndex].title}</h2><p>Revise cada informação e marque quando já tiver os dados em mãos.</p></div>
          <div className="organize-information-list">{information.map((item) => {
            const isExpanded = expanded === item.id;
            const isMarked = marked.has(item.id);
            const panelId = `orientacao-${item.id}`;
            return <article className={`organize-information-card${isMarked ? " is-marked" : ""}`} key={item.id}>
              <div className="organize-information-card__top">
                <div className="organize-information-card__copy">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <div className="organize-information-card__actions">
                  <label className="organize-status"><input type="checkbox" className="organize-status__input" checked={isMarked} onChange={() => toggleMarked(item.id)} />{isMarked ? <Check className="organize-status__icon" size={16} strokeWidth={3} aria-hidden="true" /> : <span className="organize-status__circle" aria-hidden="true" />}<span>{isMarked ? card.marked : card.pending}</span></label>
                  {item.example ? <ExamplePopover title={card.exampleLabel} buttonLabel={card.exampleButton} closeLabel={card.exampleClose} example={item.example} /> : null}
                  <GuidanceToggle open={isExpanded} controls={panelId} onToggle={() => setExpanded((current) => current === item.id ? null : item.id)} />
                </div>
              </div>
              <GuidancePanel id={panelId} info={item} open={isExpanded} showAdditional />
            </article>;
          })}</div>
          <SubtopicNav label={organizeInformationPageContent.topicsLabel} actions={topicActions} />
        </section>
        <aside className="cta-banner cta-banner--ciano organize-tip" aria-labelledby="organize-tip-title">
          <span className="cta-banner__icon" aria-hidden="true"><Info size={20} strokeWidth={2.5} /></span>
          <div className="cta-banner__content organize-tip__copy">
            <p className="cta-banner__label organize-tip__label">{tip.label}</p>
            <p className="cta-banner__title" id="organize-tip-title">{tip.title}</p>
            <p>{tip.text}</p>
          </div>
        </aside>
      </main>
    </div>
    <GuideFooter current="organizar" className="footer-nav--organize" />
  </div></div>;
}
