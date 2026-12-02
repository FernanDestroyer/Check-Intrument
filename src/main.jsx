import React, { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { SoundWaves } from "./components/ambient/SoundWaves.jsx";
import { CaptureLab } from "./features/capture/CaptureLab.jsx";
import { getLandingCopy, normalizeLocale, normalizeMode } from "./content/landing-copy.js";
import { useScrollReveal } from "./hooks/useScrollReveal.js";
import { readTheme, saveTheme } from "./features/theme/theme.js";
import "./styles/landing.css";
import "./styles/light-theme.css";

const initialTheme = readTheme();
document.documentElement.dataset.theme = initialTheme;

function App() {
  const mainRef = useRef(null);
  const [locale, setLocale] = useState(() => normalizeLocale());
  const [mode, setMode] = useState("camera");
  const [theme, setTheme] = useState(initialTheme);
  const copy = getLandingCopy(locale);
  const toggleThemeLabel = theme === "dark" ? copy.switchToLight : copy.switchToDark;
  useScrollReveal(mainRef);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === "dark" ? "#0c0d19" : "#f4eef9";
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.documentTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = copy.metaDescription;
  }, [copy.documentTitle, copy.metaDescription, locale]);

  function selectMode(nextMode) {
    setMode(normalizeMode(nextMode));
  }

  return (
    <>
      <svg className="sprite" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <symbol id="wave" viewBox="0 0 24 24"><path d="M2 12h2m3-4v8m5-13v18m5-13v8m3-4h2"/></symbol>
        <symbol id="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></symbol>
        <symbol id="moon" viewBox="0 0 24 24"><path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/></symbol>
      </svg>
      <SoundWaves />
      <div className="header-band">
        <header className="header shell">
          <a className="brand" href="#top" aria-label="Check Instrument"><span className="brand-mark" aria-hidden="true"></span><span>Check <span className="brand-accent">Instrument</span></span></a>
          <div className="header-actions">
            <button className="theme-toggle" type="button" aria-label={toggleThemeLabel} title={toggleThemeLabel} onClick={() => setTheme(current => current === "dark" ? "light" : "dark")}>
              <svg aria-hidden="true"><use href={theme === "dark" ? "#sun" : "#moon"}/></svg>
            </button>
            <div className="language-switch" role="group" aria-label={copy.languageLabel}>
              <button type="button" lang="es" aria-pressed={locale === "es"} onClick={() => setLocale("es")}>ES</button>
              <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>EN</button>
            </div>
          </div>
        </header>
      </div>

      <main ref={mainRef}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">{copy.heroTitle}<br /><em>{copy.heroAccent}</em></h1>
              <p>{copy.heroDescription}</p>
              <div className="actions">
                <a className="button button-primary" href="#modes"><svg aria-hidden="true"><use href="#wave"/></svg>{copy.heroPrimary}</a>
                <a className="button button-glass" href="#how">{copy.heroSecondary}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="shell section modes" id="modes" aria-labelledby="modes-title">
          <div data-reveal="">
            <div className="eyebrow">{copy.modesEyebrow}</div>
            <h2 id="modes-title">{copy.modesTitle}</h2>
          </div>
          <div className="capture-layout" data-reveal="">
            <CaptureLab locale={locale} mode={mode} onModeChange={selectMode} />
          </div>
        </section>

        <section className="shell section how" id="how" aria-labelledby="how-title">
          <div data-reveal="">
            <div className="eyebrow">{copy.guideEyebrow}</div>
            <h2 id="how-title">{copy.guideTitle}</h2>
            <p className="guide-intro">{copy.guideIntro}</p>
          </div>
          <div className="guide-grid">
            <article data-reveal=""><h3>{copy.guideCameraTitle}</h3><p>{copy.guideCamera}</p></article>
            <article data-reveal=""><h3>{copy.guideAudioTitle}</h3><p>{copy.guideAudio}</p></article>
            <article className="guide-model" data-reveal=""><h3>{copy.guideModelTitle}</h3><p>{copy.guideModel}</p></article>
          </div>
        </section>
      </main>
      <footer className="shell footer"><a className="brand" href="#top" aria-label="Check Instrument"><span className="brand-mark" aria-hidden="true"></span><span>Check <span className="brand-accent">Instrument</span></span></a></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
