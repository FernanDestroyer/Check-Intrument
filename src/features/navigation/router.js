import { useCallback, useEffect, useState } from "react";
import { normalizeMode } from "../../content/landing-copy.js";

/**
 * Parse pathname, search query, and hash into the application route state.
 */
export function parseLocation(pathname = "/", search = "", hash = "") {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const normalizedHash = hash.startsWith("#") ? hash.slice(1) : hash;
  const isHashStudio = normalizedHash.startsWith("/studio");
  const isPathStudio = normalizedPath === "/studio" || normalizedPath.endsWith("/studio");
  const page = isPathStudio || isHashStudio ? "studio" : "landing";

  let queryString = search;
  if (!queryString && isHashStudio && normalizedHash.includes("?")) {
    queryString = normalizedHash.slice(normalizedHash.indexOf("?"));
  }
  const params = new URLSearchParams(queryString);
  const mode = normalizeMode(params.get("mode"));
  const anchor = !isHashStudio && normalizedHash ? normalizedHash : "";

  return { page, mode, anchor };
}

/**
 * Build a navigable href for the dedicated Studio view.
 */
export function buildStudioHref(mode = "camera", protocol = "http:") {
  const normalized = normalizeMode(mode);
  const query = `?mode=${normalized}`;
  if (protocol === "file:") {
    return `#/studio${query}`;
  }
  return `/studio${query}`;
}

/**
 * Build a navigable href back to the Landing view (optionally to a section anchor).
 */
export function buildLandingHref(anchor = "", protocol = "http:") {
  const cleanAnchor = anchor ? (anchor.startsWith("#") ? anchor : `#${anchor}`) : "";
  if (protocol === "file:") {
    return cleanAnchor || "#top";
  }
  return `/${cleanAnchor}`;
}

function readBrowserRoute() {
  if (typeof window === "undefined") {
    return { page: "landing", mode: "camera", anchor: "" };
  }
  return parseLocation(window.location.pathname, window.location.search, window.location.hash);
}

/**
 * Manage client-side navigation between the Landing portal and Studio workspace.
 */
export function useAppRoute() {
  const [route, setRoute] = useState(readBrowserRoute);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(readBrowserRoute());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = useCallback((href, options = {}) => {
    if (typeof window === "undefined") return;
    const { replace = false, scrollTarget = "" } = options;
    const protocol = window.location.protocol;
    if (protocol !== "file:") {
      if (replace) window.history.replaceState(null, "", href);
      else window.history.pushState(null, "", href);
    } else {
      window.location.hash = href.startsWith("#") ? href : `#${href}`;
    }

    const next = readBrowserRoute();
    setRoute(next);

    const anchorId = scrollTarget || next.anchor;
    if (anchorId) {
      window.requestAnimationFrame(() => {
        const element = document.getElementById(anchorId.replace(/^#/, ""));
        if (element) element.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const openStudio = useCallback((mode = "camera") => {
    const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";
    navigateTo(buildStudioHref(mode, protocol));
  }, [navigateTo]);

  const openLanding = useCallback((anchor = "") => {
    const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";
    navigateTo(buildLandingHref(anchor, protocol), { scrollTarget: anchor });
  }, [navigateTo]);

  const setStudioMode = useCallback((mode) => {
    const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";
    navigateTo(buildStudioHref(mode, protocol), { replace: true });
  }, [navigateTo]);

  return {
    page: route.page,
    mode: route.mode,
    openStudio,
    openLanding,
    setStudioMode,
  };
}
