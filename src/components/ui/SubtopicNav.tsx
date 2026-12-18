import { BackArrow, ForwardArrow } from "./NavArrow";

export type SubtopicNavAction = {
  /* back: white "Voltar" on the left; next: orange, with the forward arrow; finish: orange, no arrow. */
  kind: "back" | "next" | "finish";
  label: string;
  onClick: () => void;
};

/* The forward button is the same .button-link--forward as the page footer's "Próxima etapa" (same border, corners, height, arrow).
   Navigation between the subtopics of a step page, at the bottom of its main card
   (tutorial steps, "Organizar informações" topics). Not the page footer (<GuideFooter>).
   With no "back" action, the forward button stays alone on the right. */
export function SubtopicNav({ actions, label }: { actions: readonly SubtopicNavAction[]; label: string }) {
  if (!actions.length) return null;
  return (
    <nav className="subtopic-nav" aria-label={label}>
      {actions.map((action) =>
        <button key={action.kind} type="button" className={action.kind === "back" ? "button-link button-link--subtopic-back" : "button-link button-link--forward"} onClick={action.onClick}>
          {action.kind === "back" && <BackArrow />}{action.label}{action.kind === "next" && <ForwardArrow />}
        </button>)}
    </nav>
  );
}
