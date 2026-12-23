import { CalendarDays, ChartNoAxesCombined, Clock, Files, FileText, Globe, Headset, Info, Landmark, ListChecks, RefreshCw, Route, ShieldCheck, Tag, UserCheck, Users, Wallet, type LucideIcon } from "lucide-react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { CtaBanner } from "../components/ui/CtaBanner";
import { PageHeader, highlightTitle } from "../components/ui/PageHeader";
import { CharterExampleCard } from "../components/o-que-e-carta/CharterExampleCard";
import { LegalReferenceItem } from "../components/o-que-e-carta/LegalReferenceItem";
import { ServiceInformationCard, type IconTone } from "../components/o-que-e-carta/ServiceInformationCard";
import { aboutCharterPageContent as content, type FoundationItemId, type ImportanceItemId, type ServiceInformationFieldId } from "../content/pages/o-que-e-carta";

/* Every icon of the page is a lucide outline icon (same stroke), inside a .charter-icon tile.
   Solid tiles on the blue band. */
const importanceIcons: Record<ImportanceItemId, { icon: LucideIcon; tone: "solid-laranja" | "solid-ciano" | "solid-roxo" }> = {
  citizen: { icon: Users, tone: "solid-laranja" },
  "public-agency": { icon: Landmark, tone: "solid-ciano" },
  management: { icon: ChartNoAxesCombined, tone: "solid-roxo" },
};
const foundationIcons: Record<FoundationItemId, { icon: LucideIcon; tone: IconTone }> = {
  mandatory: { icon: ShieldCheck, tone: "laranja" },
  published: { icon: Globe, tone: "ciano" },
  updated: { icon: RefreshCw, tone: "verde" },
};
/* The tones only add variety: neighbouring cards never repeat a color. */
const informationIcons: Record<ServiceInformationFieldId, { icon: LucideIcon; tone: IconTone }> = {
  name: { icon: Tag, tone: "ciano" },
  description: { icon: FileText, tone: "roxo" },
  audience: { icon: UserCheck, tone: "laranja" },
  documents: { icon: Files, tone: "verde" },
  steps: { icon: ListChecks, tone: "rosa" },
  deadline: { icon: Clock, tone: "amarelo" },
  costs: { icon: Wallet, tone: "ciano" },
  channels: { icon: Headset, tone: "roxo" },
  scheduling: { icon: CalendarDays, tone: "laranja" },
  "additional-information": { icon: Info, tone: "verde" },
};

export function OQueECartaPage() {
  return (
    <div className="charter-page">
      <section className="charter-intro page-container">
        <div className="page-breadcrumb">
          <Breadcrumb path="/o-que-e-carta-de-servicos" />
        </div>
        <PageHeader eyebrow={content.eyebrow} title={highlightTitle(content.title, content.titleHighlight)} description={content.description} />
      </section>

      <section className="importance-section" aria-labelledby="importance-title">
        <div className="page-container">
          <div className="charter-section__heading">
            <h2 id="importance-title">{content.importance.title}</h2>
            <p>{content.importance.description}</p>
          </div>
          <ul className="importance-grid">
            {content.importance.items.map((item) => {
              const { icon: Icon, tone } = importanceIcons[item.id];
              return (
                <li className="importance-card" key={item.id}>
                  <span className={`charter-icon charter-icon--${tone}`} aria-hidden="true"><Icon /></span>
                  <div><h3>{item.title}</h3><p>{item.description}</p></div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="charter-section charter-section--before-band page-container" aria-labelledby="information-title">
        <div className="charter-section__heading">
          <h2 id="information-title">{content.information.title}</h2>
          <p>{content.information.description}</p>
        </div>
        <div className="service-information-grid">
          {content.information.fields.map((item) => <ServiceInformationCard key={item.id} item={item} {...informationIcons[item.id]} />)}
        </div>
      </section>

      <CharterExampleCard />

      <section className="charter-section page-container" aria-labelledby="foundations-title">
        <div className="charter-section__heading">
          <h2 id="foundations-title">{content.foundations.title}</h2>
          <p>{content.foundations.description}</p>
        </div>
        <ul className="foundations-grid">
          {content.foundations.items.map((item) => {
            const { icon: Icon, tone } = foundationIcons[item.id];
            return (
              <li className="foundation-card" key={item.id}>
                <span className={`charter-icon charter-icon--${tone}`} aria-hidden="true"><Icon /></span>
                <div><h3>{item.title}</h3><p>{item.description}</p></div>
              </li>
            );
          })}
        </ul>
        <div className="charter-section__subheading">
          <h3>{content.legislation.title}</h3>
          <p>{content.legislation.description}</p>
        </div>
        <div className="legal-reference-list">
          {content.legislation.references.map((reference) => <LegalReferenceItem key={reference.id} reference={reference} />)}
        </div>
      </section>

      <div className="page-container">
        <CtaBanner
          id="charter-guide"
          icon={<Route />}
          label={content.guideCta.label}
          title={content.guideCta.title}
          description={content.guideCta.description}
          actionLabel={content.guideCta.actionLabel}
          actionHref={content.guideCta.href}
        />
      </div>
    </div>
  );
}
