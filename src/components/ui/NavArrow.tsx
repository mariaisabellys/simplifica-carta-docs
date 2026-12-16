import { ArrowLeft, ArrowRight } from "lucide-react";

/* The one pair of arrows for every "Voltar" / "Avançar" control in the project:
   lucide ArrowLeft / ArrowRight, 16px, stroke 2. Decorative: the button text names the action. */
const NAV_ARROW_SIZE = 16;
const NAV_ARROW_STROKE = 2;

export function BackArrow() {
  return <ArrowLeft size={NAV_ARROW_SIZE} strokeWidth={NAV_ARROW_STROKE} aria-hidden="true" />;
}

export function ForwardArrow() {
  return <ArrowRight size={NAV_ARROW_SIZE} strokeWidth={NAV_ARROW_STROKE} aria-hidden="true" />;
}
