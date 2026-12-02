import React from "react";
import { SplitText } from "../components/motion/SplitText.jsx";
import { CaptureLab } from "../features/capture/CaptureLab.jsx";
import { buildLandingHref } from "../features/navigation/router.js";

/**
 * Dedicated testing workspace route hosting the interactive CaptureLab.
 */
export function StudioPage({ locale, mode, copy, onModeChange, onOpenLanding }) {
  const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";

  return (
    <section className="shell studio-page" aria-labelledby="studio-title">
      <header className="studio-header">
        <a
          className="studio-mobile-back"
          href={buildLandingHref("", protocol)}
          onClick={(event) => {
            event.preventDefault();
            onOpenLanding("");
          }}
        >
          ← {copy.backToLanding}
        </a>
        <h1 id="studio-title" className="studio-heading">
          <SplitText key={`studio-t-${locale}`} text={copy.studioTitle} baseDelayMs={20} stepMs={18} />{" "}
          <em className="hero-accent-line">
            <SplitText key={`studio-a-${locale}`} text={copy.studioAccent} baseDelayMs={220} stepMs={18} />
          </em>
        </h1>
      </header>

      <div className="capture-layout">
        <CaptureLab locale={locale} mode={mode} onModeChange={onModeChange} />
      </div>
    </section>
  );
}
