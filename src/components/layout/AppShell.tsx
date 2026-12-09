import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import type { AppRoute } from "../../app/routes";
import { shouldHandleInternalLink } from "../../lib/navigation";
import { Brand } from "./Brand";
import { MainNavigation } from "./MainNavigation";
import { SiteFooter } from "./SiteFooter";

type AppShellProps = {
  children: ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
  routes: AppRoute[];
  /* "dark": blue navbar for pages with a white background; "light": white navbar for pages with a blue hero. */
  navbarVariant?: "light" | "dark";
};

export function AppShell({ children, currentPath, onNavigate, routes, navbarVariant = "light" }: AppShellProps) {
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = shellRef.current;
    const header = shell?.querySelector<HTMLElement>(".site-header");
    if (!shell || !header) return;

    const updateHeaderOffset = () => {
      shell.style.setProperty("--sticky-header-offset", `${header.getBoundingClientRect().height}px`);
    };
    updateHeaderOffset();
    const observer = new ResizeObserver(updateHeaderOffset);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  function handleInternalNavigation(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement)) return;
    if (!shouldHandleInternalLink(event, anchor)) return;
    event.preventDefault();
    onNavigate(anchor.href);
  }

  return (
    <div className="app-shell" ref={shellRef} onClickCapture={handleInternalNavigation}>
      <header className={navbarVariant === "dark" ? "site-header site-header--dark" : "site-header"}>
        <Brand onNavigate={onNavigate} />
        <MainNavigation currentPath={currentPath} onNavigate={onNavigate} />
      </header>

      <main className="site-main">{children}</main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}
