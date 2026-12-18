import { CircleHelp, Lock, MessageCircleMore, Play } from "lucide-react";
import { ButtonLink } from "../components/ui/ButtonLink";
import { CtaBanner } from "../components/ui/CtaBanner";
import { homeContent } from "../content/pages/home";
import heroImage from "../assets/home/hero-carta-servico.png";
import playIcon from "../assets/home/play.svg";
import listIcon from "../assets/home/text-align-start.svg";
import arrowIcon from "../assets/home/arrow-right.svg";

export function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="page-container home-hero__grid">
          <div className="home-hero__content">
            <p className="eyebrow">Guia para criação de Cartas de Serviços</p>
            <h1>Menos burocracia,<br /><span>mais praticidade.</span></h1>
            <p>{homeContent.hero.description}</p>
            <div className="hero-actions">
              {homeContent.hero.actions.map((action) => (
                <ButtonLink key={action.href} href={action.href} variant={action.variant} icon={action.icon === "list" ? listIcon : undefined} iconLeft={action.icon === "play" ? <Play size={16} fill="currentColor" aria-hidden="true" /> : undefined}>
                  {action.label}
                </ButtonLink>
              ))}
            </div>
          </div>
          {/* Two of the floating icons of the illustration redrawn on top of it, in the secondary colors:
              the chat bubble in roxo (support) and the lock in verde. Positions are % of the image. */}
          <div className="home-hero__visual">
            <img className="home-hero__image" src={heroImage} alt="Ilustração de uma Carta de Serviços" />
            <span className="home-hero__float home-hero__float--support" aria-hidden="true"><MessageCircleMore strokeWidth={2.25} /></span>
            <span className="home-hero__float home-hero__float--done" aria-hidden="true"><Lock strokeWidth={2.25} /></span>
          </div>
        </div>
      </section>

      <section className="home-process page-container" aria-labelledby="process-title">
        <div className="home-section-heading">
          <h2 id="process-title">{homeContent.process.title}</h2>
          <p>{homeContent.process.description}</p>
        </div>
        <ol className="process-grid">
          {homeContent.process.steps.map((step) => (
            <li className="process-step" key={step.id}>
              <a className="process-step__link" href={step.href}>
                <span className="process-step__number anel-azul-escuro" aria-hidden="true">
                  {step.number}
                </span>
                <p className="process-step__eyebrow">{step.eyebrow}</p>
                <h3>{step.title}</h3>
                <p className="process-step__description">{step.description}</p>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <div className="page-container home-cta">
        <CtaBanner
          id="intro-cta"
          className="cta-banner--home"
          icon={<CircleHelp />}
          label={homeContent.introCta.eyebrow}
          title={homeContent.introCta.title}
          description={homeContent.introCta.description}
          actionLabel={homeContent.introCta.actionLabel}
          actionHref={homeContent.introCta.actionHref}
        />
      </div>
    </div>
  );
}
