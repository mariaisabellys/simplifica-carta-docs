import { AlertTriangle } from "lucide-react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { FooterNav } from "../components/ui/FooterNav";
import { PageHeader } from "../components/ui/PageHeader";
import { agendarVisitaContent as content } from "../content/pages/agendar-visita";
import { backLinkTo } from "../features/fluxo/fluxo";

export function AgendarVisitaPage() {
  return (
    <div className="schedule-visit-page">
      <div className="page-breadcrumb"><Breadcrumb path="/ajuda/agendar-visita" /></div>

      <PageHeader
        className="schedule-visit-header"
        eyebrow={content.sectionLabel}
        title={<>{content.titleLead}<span>{content.titleHighlight}</span></>}
        description={content.description}
      />

      <p className="schedule-visit-notice" role="status">
        <AlertTriangle size={20} aria-hidden="true" />
        {content.notice}
      </p>

      <FooterNav back={backLinkTo("/ajuda")} />
    </div>
  );
}
