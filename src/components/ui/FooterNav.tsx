import { useId, type ReactNode } from "react";
import { BackArrow, ForwardArrow } from "./NavArrow";

/* A footer action: a link to another page (href) or an in-page action (onClick). */
export type FooterNavAction = {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
  /* Show the arrow (default). Off for actions that are not navigation, such as "Revisar Carta". */
  arrow?: boolean;
  /* Replaces the default arrow, e.g. the RotateCcw of "Recomeçar diagnóstico". */
  icon?: ReactNode;
  /* Right-hand button only: "forward" (default, orange) goes on to another page; "action" (cyan) is an action
     that does not move the flow forward, such as "Consultar ajuda". Orange is reserved for going forward. */
  tone?: "forward" | "action";
  /* Right-hand button only: the step is not available yet. Shown greyed out in the same place, does not navigate;
     disabledHint is the short reason shown beside it (above it on small screens). */
  disabledHint?: string;
  /* "Voltar" only: "page" (default) goes to another page and uses the navy-outlined back button
     (.button-link--outline-navy, as "Voltar para página inicial"); "section" goes to the previous
     subtopic of the same page and keeps the grey-bordered button. */
  scope?: "page" | "section";
};

type FooterNavProps = {
  back?: FooterNavAction;
  next?: FooterNavAction;
  /* Other actions (e.g. "Precisa de ajuda?"), shown on the right, before the next button. */
  extra?: ReactNode;
  label?: string;
  className?: string;
};

function FooterNavButton({ action, kind }: { action: FooterNavAction; kind: "back" | "next" }) {
  const hintId = useId();
  const arrow = action.arrow !== false;
  const className = kind === "back" && action.scope !== "section"
    ? "button-link button-link--outline-navy footer-nav__page-back"
    : kind === "back" ? "button-link button-link--subtopic-back footer-nav__back"
    : action.tone === "action" ? "button-link footer-nav__next footer-nav__next--action" : "button-link button-link--forward footer-nav__next";
  const content = <>{kind === "back" && arrow ? action.icon ?? <BackArrow /> : null}{action.label}{kind === "next" && arrow ? action.icon ?? <ForwardArrow /> : null}</>;
  if (kind === "next" && action.disabledHint) {
    return <>
      <p className="footer-nav__hint" id={hintId}>{action.disabledHint}</p>
      <button type="button" className={className} disabled aria-disabled="true" aria-describedby={hintId}>{content}</button>
    </>;
  }
  return action.href
    ? <a className={className} href={action.href} onClick={action.onClick}>{content}</a>
    : <button type="button" className={className} onClick={action.onClick}>{content}</button>;
}

/* The one page-footer navigation: thin divider, "Voltar" on the left, the forward button on the right.
   Either side may be missing; with no button at all nothing (not even the divider) is rendered. */
export function FooterNav({ back, next, extra, label = "Navegação da página", className }: FooterNavProps) {
  if (!back && !next && !extra) return null;
  return (
    <nav className={className ? `footer-nav ${className}` : "footer-nav"} aria-label={label}>
      {back ? <FooterNavButton action={back} kind="back" /> : null}
      {next || extra ? <div className="footer-nav__end">{extra}{next ? <FooterNavButton action={next} kind="next" /> : null}</div> : null}
    </nav>
  );
}
