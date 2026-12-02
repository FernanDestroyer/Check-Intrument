import React, { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { SoundWaves } from "./components/ambient/SoundWaves.jsx";
import { Navbar } from "./components/layout/Navbar.jsx";
import { LandingPage } from "./pages/LandingPage.jsx";
import { StudioPage } from "./pages/StudioPage.jsx";
import { getLandingCopy, normalizeLocale } from "./content/landing-copy.js";
import { useAppRoute, buildLandingHref } from "./features/navigation/router.js";
import { useScrollReveal } from "./hooks/useScrollReveal.js";
import { readTheme, saveTheme } from "./features/theme/theme.js";
import "./styles/landing.css";
import "./styles/light-theme.css";

const initialTheme = readTheme();
document.documentElement.dataset.theme = initialTheme;

function App() {
  const mainRef = useRef(null);
  const [locale, setLocale] = useState(() => normalizeLocale());
  const [theme, setTheme] = useState(initialTheme);
  const { page, mode, openStudio, openLanding, setStudioMode } = useAppRoute();
  const copy = getLandingCopy(locale);

  useScrollReveal(mainRef, page);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === "dark" ? "#040407" : "#f4f4f8";
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = page === "studio" ? copy.studioDocumentTitle : copy.documentTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = copy.metaDescription;
  }, [copy.documentTitle, copy.metaDescription, copy.studioDocumentTitle, locale, page]);

  const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";

  return (
    <>
      <SoundWaves />
      <Navbar
        page={page}
        locale={locale}
        theme={theme}
        copy={copy}
        onLocaleChange={setLocale}
        onThemeToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        onOpenStudio={openStudio}
        onOpenLanding={openLanding}
      />

      <main ref={mainRef}>
        {page === "studio" ? (
          <StudioPage
            locale={locale}
            mode={mode}
            copy={copy}
            onModeChange={setStudioMode}
            onOpenLanding={openLanding}
          />
        ) : (
          <LandingPage locale={locale} copy={copy} onOpenStudio={openStudio} />
        )}
      </main>

      <footer className="shell footer">
        <a
          className="brand"
          href={buildLandingHref("top", protocol)}
          aria-label="Check Instrument"
          onClick={(event) => {
            if (page === "studio") {
              event.preventDefault();
              openLanding("top");
            }
          }}
        >
          <span className="brand-mark" aria-hidden="true" />
          <span>
            Check <span className="brand-accent">Instrument</span>
          </span>
        </a>
        <span className="footer-note">
          {copy.modesEyebrow}
        </span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
