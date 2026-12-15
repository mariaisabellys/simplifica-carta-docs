import { Mail } from "lucide-react";
import { ButtonLink } from "../components/ui/ButtonLink";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { EmailCopyControl } from "../components/ajuda/EmailCopyControl";
import { emailSupportContent } from "../content/ajuda/suporte-email";
import "../styles/email-support.css";
import { ForwardArrow } from "../components/ui/NavArrow";
import { FooterNav } from "../components/ui/FooterNav";
import { pageBackLink } from "../features/fluxo/fluxo";

export function SuporteEmailPage() {
  const content = emailSupportContent;
  const active = content.channelState.status === "ativo";

  return (
    <div className="email-support-page">
      <div className="page-breadcrumb"><Breadcrumb path="/ajuda/suporte-email" /></div>
      <header className="email-support-page__intro">
        <p className="eyebrow">Canais de apoio</p>
        <h1>{content.title}</h1>
        <p>{content.description}</p>
      </header>

      {content.unavailableNotice ? <p className="email-support-page__notice" role="status">{content.unavailableNotice}</p> : null}

      <section className="email-support-card" aria-labelledby="email-support-card-title">
        <Mail size={32} aria-hidden="true" />
        <div className="email-support-card__body">
          <h2 id="email-support-card-title">{content.contact.team}</h2>
          <p>{active ? content.copyInstruction : content.channelState.notice}</p>
          <div className="email-support-card__address">
            <span>{content.contact.addressLabel}</span>
            <p>{content.contact.address}</p>
          </div>
          {active && content.copyAction ? <EmailCopyControl
            address={content.copyAction.value}
            enabled
            label={content.copyAction.label}
            successMessage={content.copyAction.successMessage}
            failureMessage={content.copyAction.failureMessage}
          /> : null}
          {content.appointment.action?.kind === "navigate" ? <ButtonLink href={content.appointment.action.href} variant="secondary">
            {content.appointment.action.label}<ForwardArrow />
          </ButtonLink> : null}
        </div>
      </section>

      {active ? <section className="email-support-guidance" aria-labelledby="email-support-guidance-title">
        <h2 id="email-support-guidance-title">Como preparar sua mensagem</h2>
        <p>Use o endereço acima como destinatário no serviço de e-mail que preferir. Explique sua dúvida, informe seu órgão e setor e diga em que etapa da Carta está trabalhando. Você escolhe o assunto e escreve a mensagem.</p>
        <p>Não envie senhas nem dados pessoais de cidadãos. Não é necessário anexar a Carta ou um arquivo CSV.</p>
      </section> : <section className="email-support-guidance">
        <h2>Precisa de orientação?</h2>
        <p>Consulte as dúvidas frequentes ou volte à página de ajuda para ver as orientações disponíveis.</p>
      </section>}

      <FooterNav className="footer-nav--flush" label="Outros caminhos" back={pageBackLink("/ajuda/suporte-email")} next={{ href: content.returns[1].href, label: content.returns[1].label }} />
    </div>
  );
}
