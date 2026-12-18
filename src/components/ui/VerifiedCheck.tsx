import { Check } from "lucide-react";

type VerifiedCheckProps = {
  /** Outer size in px (ring included). */
  size?: number;
  className?: string;
};

/* "Verified seal" check of the lists: ciano filled circle with a bold white check, a small white gap and a thin
   azul-escuro ring around it — the ring of the home process steps (.anel-azul-escuro). The ring is drawn outside the
   circle, so the circle is smaller than `size` and the CSS margin fills the rest. Styles in globals.css. Decorative. */
export function VerifiedCheck({ size = 20, className }: VerifiedCheckProps) {
  const circle = `calc(${size}px - 2 * (var(--anel-espaco) + var(--anel-largura)))`;
  return (
    <span className={`verified-check anel-azul-escuro${className ? ` ${className}` : ""}`} style={{ width: circle, height: circle }} aria-hidden="true">
      <Check size={Math.round(size * 0.5)} strokeWidth={3.5} />
    </span>
  );
}
