import { Breadcrumb } from "../components/ui/Breadcrumb";
import { Route } from "lucide-react";
import { CtaBanner } from "../components/ui/CtaBanner";
import { ExploreStepsCarousel } from "../components/explorar/ExploreStepsCarousel";
import { explorePageContent } from "../content/pages/explorar-por-etapas";

export function ExplorarPorEtapasPage() {
  return (
    <div className="explore-page">
      {/* Full-width gradient hero; the step cards below overlap its bottom edge. */}
      <header className="explore-hero">
        <div className="explore-intro explore-container">
          <Breadcrumb path="/explorar-por-etapas" variant="on-dark" />
          <h1>{explorePageContent.introTitle}</h1>
          <p>{explorePageContent.description}</p>
        </div>
      </header>
      <div className="explore-content explore-container">
        <ExploreStepsCarousel />
        <CtaBanner
          id="explore-guide"
          icon={<Route />}
          label={explorePageContent.guideCta.label}
          title={explorePageContent.guideCta.title}
          description={explorePageContent.guideCta.description}
          actionLabel={explorePageContent.guideCta.actionLabel}
          actionHref={explorePageContent.guideCta.href}
        />
      </div>
    </div>
  );
}
