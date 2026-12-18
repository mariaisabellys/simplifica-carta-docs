import type { CSSProperties } from "react";
import type { ContentItem, ServiceInformationFieldId } from "../../content/pages/o-que-e-carta";
import type { PreparationTopicId } from "../../content/pages/organizar-informacoes";

type ServiceInformationCardProps = {
  item: ContentItem<ServiceInformationFieldId>;
  icon: string;
  /* Topic of the field: the icon takes its color (.service-information-card--<topic>). */
  topic: PreparationTopicId;
};

export function ServiceInformationCard({ item, icon, topic }: ServiceInformationCardProps) {
  return (
    <article className={`service-information-card service-information-card--${topic}`}>
      {/* The SVG is used as a mask, so the icon is drawn in the topic color. */}
      <span className="service-information-card__icon" style={{ "--icon": `url("${icon}")` } as CSSProperties} aria-hidden="true" />
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  );
}
