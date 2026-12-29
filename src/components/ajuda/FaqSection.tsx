import type { FaqItem } from "../../content/pages/ajuda";

type FaqSectionProps = {
  id: string;
  title: string;
  items: readonly FaqItem[];
};

export function FaqSection({ id, title, items }: FaqSectionProps) {
  /* No visible heading: the title only names the section for screen readers. */
  return (
    <section className="help-faq" id={id} aria-label={title} tabIndex={-1}>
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
