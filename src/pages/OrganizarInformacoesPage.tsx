import { BookOpen, Check, ChevronDown, CircleHelp, FileText, Info, Layers } from "lucide-react";
import { useMemo, useState } from "react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { PageHeader } from "../components/ui/PageHeader";
import { VerifiedCheck } from "../components/ui/VerifiedCheck";
import { GuideStepper } from "../components/diagnostico/GuideStepper";
import { FlowStepBadge } from "../components/fluxo/StepBadge";
import { organizeInformationPageContent, type PreparationTopicId } from "../content/pages/organizar-informacoes";
import { mainNavigation } from "../content/navigation";
import { GuideFooter } from "../components/fluxo/GuideFooter";
import { SubtopicNav, type SubtopicNavAction } from "../components/ui/SubtopicNav";
import { GuidancePanel, GuidanceToggle } from "../components/orientacao/GuidancePanel";

/* Icon of each topic in the "Tópicos" list (colour per topic in globals.css, .organize-topic--<id>). */
const topicIcons = { "about-service": FileText, requirements: BookOpen, "service-flow": Layers } as const satisfies Record<PreparationTopicId, unknown>;

/* "Preciso de ajuda": the same link (text and destination) as the navbar's. */
const helpLink = mainNavigation.find((item) => item.kind === "help")!;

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
                : <span className={`organize-topic__status organize-topic__status--${status}`} aria-hidden="true" />}
              <span className="sr-only">{topicStatusText[status]}</span>
            </button></li>;
          })}</ul>
        </nav>
      </aside>
      <main className="organize-content">
        <section className="content-card organize-topic-card" aria-labelledby="organize-topic-title">
          <div className="organize-topic-heading"><h2 id="organize-topic-title" tabIndex={-1}>{organizeInformationPageContent.topics[topicIndex].title}</h2><p>Revise cada informação e marque somente quando tiver reunido os dados ou confirmado que ela não se aplica.</p></div>
          <div className="organize-information-list">{information.map((item) => {
            const isExpanded = expanded === item.id;
            const isMarked = marked.has(item.id);
            const panelId = `orientacao-${item.id}`;
            return <article className={`organize-information-card${isMarked ? " is-marked" : ""}`} key={item.id}>
              <div className="organize-information-card__top">
                <div className="organize-information-card__copy">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  {typeof item.example === "string"
                    ? <p className="organize-information-card__example"><span className="organize-information-card__example-label">{card.exampleLabel}</span> {item.example}</p>
                    : item.example ? <div className="organize-information-card__example organize-information-card__example--list"><p className="organize-information-card__example-label">{card.exampleLabel}</p><ul>{item.example.map((part) => <li key={part.label ?? part.value}>{part.label ? <><span className="organize-information-card__example-part">{part.label}</span> </> : null}{part.value}</li>)}</ul></div> : null}
                </div>
                <div className="organize-information-card__actions">
                  <label className="organize-status"><input type="checkbox" className="organize-status__input" checked={isMarked} onChange={() => toggleMarked(item.id)} />{isMarked ? <Check className="organize-status__icon" size={16} strokeWidth={3} aria-hidden="true" /> : <span className="organize-status__circle" aria-hidden="true" />}<span>{isMarked ? card.marked : card.pending}</span></label>
                  <GuidanceToggle open={isExpanded} controls={panelId} onToggle={() => setExpanded((current) => current === item.id ? null : item.id)} />
                </div>
              </div>
              <GuidancePanel id={panelId} info={item} open={isExpanded} showAdditional />
            </article>;
          })}</div>
          <SubtopicNav label={organizeInformationPageContent.topicsLabel} actions={topicActions} />
        </section>
        <aside className="organize-tip" aria-labelledby="organize-tip-title">
          <span className="organize-tip__icon" aria-hidden="true"><Info size={20} strokeWidth={2.5} /></span>
          <div className="organize-tip__copy">
            <p className="organize-tip__label">{tip.label}</p>
            <p className="organize-tip__title" id="organize-tip-title">{tip.title}</p>
            <p className="organize-tip__text">{tip.text}</p>
            <a className="organize-tip__help" href={helpLink.href}><CircleHelp size={16} aria-hidden="true" />{helpLink.label}</a>
          </div>
        </aside>
      </main>
    </div>
    <GuideFooter current="organizar" className="footer-nav--organize" />
  </div></div>;
}
