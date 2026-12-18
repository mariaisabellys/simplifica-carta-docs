import { Sparkles } from "lucide-react";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { plainLanguagePageContent as content } from "../content/pages/linguagem-simples";
import { backLinkTo } from "../features/fluxo/fluxo";
import { FooterNav } from "../components/ui/FooterNav";
import { highlightTitle } from "../components/ui/PageHeader";

export function LinguagemSimplesPage() {
  return (
    <div className="plain-language-page">
      <div className="page-breadcrumb"><Breadcrumb path="/linguagem-simples" /></div>

      <header className="plain-language-header">
        <p className="eyebrow">{content.sectionLabel}</p>
        <h1>{highlightTitle(content.title, content.titleHighlight)}</h1>
        <p>{content.description}</p>
      </header>

      <section className="plain-language-section" aria-labelledby="plain-language-why">
        <h2 id="plain-language-why">{content.why.title}</h2>
        <ul className="plain-language-why">
          {content.why.items.map((item) => (
            <li key={item.id}><h3>{item.title}</h3><p>{item.description}</p></li>
          ))}
        </ul>
      </section>

      <section className="plain-language-section" aria-labelledby="plain-language-how">
        <h2 id="plain-language-how">{content.principles.title}</h2>
        <ol className="plain-language-principles">
          {content.principles.items.map((item, index) => (
            <li key={item.id} className="plain-language-principle">
              <h3><span aria-hidden="true">{index + 1}</span>{item.title}</h3>
              <p>{item.description}</p>
              {item.avoid || item.prefer ? (
                <div className="compare-cards">
                  {item.avoid ? <div className="compare-card compare-card--avoid"><p className="compare-card__label">Evite</p><p className="compare-card__text">{item.avoid}</p></div> : null}
                  {item.prefer ? <div className="compare-card compare-card--prefer"><p className="compare-card__label">Prefira</p><p className="compare-card__text">{item.prefer}</p></div> : null}
                </div>
              ) : null}
              {item.id === "jargon" ? (
                <table className="plain-language-jargon">
                  <caption className="sr-only">{content.jargon.title}</caption>
                  <thead><tr><th scope="col">Evite</th><th scope="col">Prefira</th></tr></thead>
                  <tbody>{content.jargon.items.map((entry) => <tr key={entry.term}><td>{entry.term}</td><td>{entry.replacement}</td></tr>)}</tbody>
                </table>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="plain-language-help" aria-labelledby="plain-language-help">
        <span className="plain-language-help__icon" aria-hidden="true"><Sparkles size={22} /></span>
        <div>
          <h2 id="plain-language-help">{content.help.title}</h2>
          <p>{content.help.description}</p>
        </div>
      </section>

      <FooterNav className="footer-nav--flush" back={backLinkTo(content.help.actionHref)} />
    </div>
  );
}
