import { ChevronRight } from "lucide-react";
import { getBreadcrumbTrail, type RoutePath } from "../../app/breadcrumbs";
import { readFluxo, withFluxo } from "../../features/fluxo/fluxo";

type BreadcrumbProps = {
  /* The current page's route. The trail and its links come from the central map in app/breadcrumbs.ts. */
  path: RoutePath;
  /* "on-dark": for dark/gradient heroes (white text). Default: light backgrounds. */
  variant?: "default" | "on-dark";
};

export function Breadcrumb({ path, variant = "default" }: BreadcrumbProps) {
  const fluxo = readFluxo();
  const trail = getBreadcrumbTrail(path, fluxo);
  return (
    <nav className={variant === "on-dark" ? "breadcrumb breadcrumb--on-dark" : "breadcrumb"} aria-label="Breadcrumb">
      <ol>
        {trail.map((item, index) => {
          const current = index === trail.length - 1;
          return (
            <li key={item.href}>
              {index > 0 ? <ChevronRight className="breadcrumb__separator" size={14} aria-hidden="true" /> : null}
              {current
                ? <span aria-current="page">{item.label}</span>
                : <a href={withFluxo(item.href, fluxo)}>{item.label}</a>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
