import { CircleHelp } from "lucide-react";
import { useMemo } from "react";
import { CartaPreview } from "../components/carta/CartaPreview";
import { ExportCsvAction } from "../components/carta/ExportCsvAction";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { PageHeader, highlightTitle } from "../components/ui/PageHeader";
import { ButtonLink } from "../components/ui/ButtonLink";
import { previaCartaContent } from "../content/pages/previa-carta";
import { criarModeloPreviaCarta } from "../features/carta/carta.preview";
import { useCartaSession } from "../features/carta/CartaSessionProvider";
import { validarCartaObrigatoria } from "../features/carta/carta.validation";
import { pageBackLink } from "../features/fluxo/fluxo";
import { FooterNav } from "../components/ui/FooterNav";
import { stepNextAction } from "../components/fluxo/GuideFooter";
import { navegacaoEtapasContent } from "../content/fluxo/navegacao";

export function PreviaCartaPage() {
  const { carta } = useCartaSession();
  const model = useMemo(() => criarModeloPreviaCarta(carta), [carta]);
  const issues = useMemo(() => validarCartaObrigatoria(carta), [carta]);
  return <div className="preview-page"><div className="preview-page__container page-container">
    <Breadcrumb path="/previa" />
    <PageHeader className="preview-page__header" eyebrow={previaCartaContent.eyebrow} title={highlightTitle(previaCartaContent.title, previaCartaContent.titleHighlight)} description={previaCartaContent.description} />
    {model.hasContent && issues.length ? <aside className="preview-page__notice" aria-label="Resumo da revisão"><strong>{issues.length} pendência(s) estrutural(is)</strong><p>A prévia preserva os dados informados. Corrija os campos no formulário antes de exportar ou publicar.</p></aside> : null}
    {model.hasEmptyItems ? <aside className="preview-page__notice preview-page__notice--warning"><p>{previaCartaContent.emptyItemsWarning}</p></aside> : null}
    <CartaPreview model={model} idPrefix="page-preview" headingLevel={2} headerAction={<ExportCsvAction />} />
    <FooterNav className="footer-nav--preview" label="Ações da prévia" back={pageBackLink("/previa")} extra={<ButtonLink href="/preciso-de-ajuda" variant="secondary" iconLeft={<CircleHelp size={16} aria-hidden="true" />}>{previaCartaContent.actions.help}</ButtonLink>} next={stepNextAction("elaborar", issues.length ? navegacaoEtapasContent.lockedHints.carta : undefined)} />
  </div></div>;
}
