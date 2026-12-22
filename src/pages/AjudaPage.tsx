import { ButtonLink } from "../components/ui/ButtonLink";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { CtaBanner } from "../components/ui/CtaBanner";
import { FaqSection } from "../components/ajuda/FaqSection";
import { helpPageContent } from "../content/pages/ajuda";
import { ForwardArrow } from "../components/ui/NavArrow";

export function AjudaPage() {
  const content = helpPageContent;

  return (
    <div className="help-page">
      <div className="page-breadcrumb"><Breadcrumb path="/ajuda" /></div>

      <div className="help-page__layout">
        <header className="help-page__intro">
          <p className="eyebrow">{content.tagline}</p>
         <h1>
            {helpPageContent.title}
            <br />
             <span>{helpPageContent.titleHighlight}</span>
        </h1>
          <p>{content.description}</p>
          <a className="help-page__support-link" href={content.primaryAction.href}>
            {content.primaryAction.label}
            <ForwardArrow />
          </a>
        </header>

        <FaqSection id={content.faq.id} title={content.faq.title} items={content.faq.items} />
      </div>

      <CtaBanner
        id={content.support.id}
        className="help-page__support"
        icon={<span aria-hidden="true">?</span>}
        label={content.support.sectionTitle}
        title={content.support.title}
        description={content.support.description}
        notice={content.support.notice}
        actionLabel={content.support.action.label.replace(/\s*->$/, "")}
        actionHref={content.support.action.href}
      />

      <div className="help-page__return">
        <ButtonLink href={content.returnAction.href} variant="secondary">
          {content.returnAction.label}
        </ButtonLink>
      </div>
    </div>
  );
}
