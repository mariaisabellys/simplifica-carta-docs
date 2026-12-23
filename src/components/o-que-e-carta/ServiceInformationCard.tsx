import type { LucideIcon } from "lucide-react";
import type { ContentItem, ServiceInformationFieldId } from "../../content/pages/o-que-e-carta";

/* Soft color of the icon tile (.charter-icon--<tone>). */
export type IconTone = "ciano" | "roxo" | "laranja" | "verde" | "rosa" | "amarelo";

type ServiceInformationCardProps = {
  item: ContentItem<ServiceInformationFieldId>;
  icon: LucideIcon;
  tone: IconTone;
};

export function ServiceInformationCard({ item, icon: Icon, tone }: ServiceInformationCardProps) {
  return (
    <article className="service-information-card">
      <span className={`charter-icon charter-icon--${tone}`} aria-hidden="true"><Icon /></span>
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  );
}
