import { useEffect, useMemo, useState } from "react";
import { AppShell } from "../components/layout/AppShell";
import { findRoute, routes } from "./routes";

function normalizePath(pathname: string) {
  return pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
}

export function App() {
  const [location, setLocation] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const handleLocation = () => setLocation({ pathname: normalizePath(window.location.pathname), search: window.location.search, hash: window.location.hash });
    window.addEventListener("popstate", handleLocation);
    window.addEventListener("hashchange", handleLocation);
    return () => {
      window.removeEventListener("popstate", handleLocation);
      window.removeEventListener("hashchange", handleLocation);
    };
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    window.requestAnimationFrame(() => {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    });
  }, [location.hash, location.pathname]);

  const route = useMemo(() => findRoute(location.pathname), [location.pathname]);

  function navigate(nextPath: string) {
    const next = new URL(nextPath, window.location.origin);
    /* Same page, same query (e.g. ?origem=) and same anchor: nothing to do. */
    if (next.pathname === location.pathname && next.search === window.location.search && next.hash === location.hash) {
      return;
    }

    window.history.pushState(window.history.state, "", `${next.pathname}${next.search}${next.hash}`);
    setLocation({ pathname: normalizePath(next.pathname), search: next.search, hash: next.hash });
    if (!next.hash) window.scrollTo({ top: 0 });
  }

  const CurrentPage = route.Component;

  return (
    <AppShell currentPath={route.path} onNavigate={navigate} routes={routes} navbarVariant={route.darkHero ? "light" : "dark"}>
      <CurrentPage />
    </AppShell>
  );
}
