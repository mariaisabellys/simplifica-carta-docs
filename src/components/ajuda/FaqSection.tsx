import type { FaqItem } from "../../content/pages/ajuda";

type FaqSectionProps = {
  id: string;
  title: string;
  items: readonly FaqItem[];
};

export function FaqSection({ id, title, items }: FaqSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section className="help-faq" id={id} aria-labelledby={titleId} tabIndex={-1}>
      <h2 id={titleId}>{title}</h2>
      <div className="help-faq__items">
        {items.map((item) => (
          <details className="help-faq__item" key={item.id}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
