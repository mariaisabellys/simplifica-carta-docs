import type { ReactNode } from "react";

type PageHeaderProps = {
  /** Label above the title (e.g. "REUNIR DADOS"). */
  eyebrow?: ReactNode;
  /** The page H1. May contain a highlighted <span>; its colour comes from the page's own CSS. */
  title: ReactNode;
  /** Supporting text below the title. */
  description?: ReactNode;
  titleId?: string;
  /** Page class (e.g. "charter-form-header"): outer spacing and accent colours only. */
  className?: string;
};

/* Title with one part in the accent color (header pattern: orange label + one word of the H1 in cyan). */
export function highlightTitle(title: string, highlight: string): ReactNode {
  const index = title.indexOf(highlight);
  if (index < 0) return title;
  return <>{title.slice(0, index)}<span className="page-title-highlight">{highlight}</span>{title.slice(index + highlight.length)}</>;
}

/* Header of every step page: eyebrow + H1 + description, with the same size and spacing everywhere
   (tokens --page-* in tokens.css, rules .page-heading in globals.css). */
export function PageHeader({ className, description, eyebrow, title, titleId }: PageHeaderProps) {
  return (
    <header className={className ? `page-heading ${className}` : "page-heading"}>
      {eyebrow ? <p className="eyebrow page-heading__eyebrow">{eyebrow}</p> : null}
      <h1 id={titleId} className="page-heading__title">{title}</h1>
      {description ? <p className="page-heading__lead">{description}</p> : null}
    </header>
  );
}
