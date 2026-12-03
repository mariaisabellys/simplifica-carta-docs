import { Breadcrumb } from "../components/ui/Breadcrumb";
import { Route } from "lucide-react";
import { CtaBanner } from "../components/ui/CtaBanner";
import { ExploreStepsCarousel } from "../components/explorar/ExploreStepsCarousel";
import { explorePageContent } from "../content/pages/explorar-por-etapas";

export function ExplorarPorEtapasPage() {
  return (
    <div className="explore-page">
      <div className="explore-content explore-container">
        <header className="explore-intro">
          <Breadcrumb items={[{ label: "Início", href: "/" }, { label: explorePageContent.title, current: true }]} />
          <h1>{explorePageContent.introTitle}</h1>
          <p>{explorePageContent.description}</p>
        </header>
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
