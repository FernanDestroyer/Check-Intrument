import React, { useEffect, useState } from "react";
import { buildLandingHref, buildStudioHref } from "../../features/navigation/router.js";

/**
 * Sticky glassmorphic navigation bar shared by Landing and Studio views.
 */
export function Navbar({
  page,
  locale,
  theme,
  copy,
  onLocaleChange,
  onThemeToggle,
  onOpenStudio,
  onOpenLanding,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleThemeLabel = theme === "dark" ? copy.switchToLight : copy.switchToDark;
  const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const syncScroll = () => {
      setIsScrolled(window.scrollY > 340);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, [page]);

  const ctaVariant = page === "landing" && !isScrolled ? "button-glass" : "button-primary";

  return (
    <div className="header-band" data-page={page} data-scrolled={isScrolled ? "true" : "false"}>
      <header className="header shell">
        <a
          className="brand"
          href={buildLandingHref("top", protocol)}
          aria-label="Check Instrument"
          onClick={(event) => {
            if (page === "studio") {
              event.preventDefault();
              onOpenLanding("top");
            }
          }}
        >
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-wordmark">
            Check <span className="brand-accent">Instrument</span>
          </span>
        </a>

        <nav className="header-nav" aria-label={copy.navLabel}>
          {page === "landing" ? (
            <>
              <a href="#top">{copy.navHome}</a>
              <a href="#vinyls">{copy.navVinyls}</a>
              <a href="#modes">{copy.navModes}</a>
              <a href="#how">{copy.navGuide}</a>
            </>
          ) : (
            <a
              className="nav-back"
              href={buildLandingHref("", protocol)}
              onClick={(event) => {
                event.preventDefault();
                onOpenLanding("");
              }}
            >
              ← {copy.backToLanding}
            </a>
          )}
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={toggleThemeLabel}
            title={toggleThemeLabel}
            onClick={onThemeToggle}
          >
            <span className={`eclipse-dot ${theme === "light" ? "is-light" : ""}`} aria-hidden="true" />
          </button>

          <div className="language-switch" role="group" aria-label={copy.languageLabel}>
            <button type="button" lang="es" aria-pressed={locale === "es"} onClick={() => onLocaleChange("es")}>
              ES
            </button>
            <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => onLocaleChange("en")}>
              EN
            </button>
          </div>

          {page === "landing" && (
            <a
              className={`button ${ctaVariant} nav-cta`}
              href={buildStudioHref("camera", protocol)}
              onClick={(event) => {
                event.preventDefault();
                onOpenStudio("camera");
              }}
            >
              {copy.openStudio}
            </a>
          )}
        </div>
      </header>
    </div>
  );
}
