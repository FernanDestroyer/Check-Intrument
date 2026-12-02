import React from "react";
import { SplitText } from "../components/motion/SplitText.jsx";
import { VinylSequence } from "../features/vinyls/VinylSequence.jsx";
import { buildStudioHref } from "../features/navigation/router.js";

/**
 * Landing page acting purely as the atmospheric portal and showcase before entering the Studio.
 */
export function LandingPage({ locale, copy, onOpenStudio }) {
  const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">
              <SplitText key={`title-${locale}`} text={copy.heroTitle} baseDelayMs={40} stepMs={20} />
              <br />
              <em className="hero-accent-line">
                <SplitText key={`accent-${locale}`} text={copy.heroAccent} baseDelayMs={280} stepMs={22} />
              </em>
            </h1>
            <p className="hero-subtitle">{copy.heroDescription}</p>
            <div className="actions">
              <a
                className="button button-primary"
                href={buildStudioHref("camera", protocol)}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenStudio("camera");
                }}
              >
                {copy.heroPrimary}
              </a>
              <a className="button button-glass" href="#vinyls">
                {copy.heroSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      <VinylSequence locale={locale} copy={copy} onTryStudio={onOpenStudio} />

      <section className="shell section section-stage modes" id="modes" aria-labelledby="modes-title">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">{copy.modesEyebrow}</div>
          <h2 id="modes-title">{copy.modesTitle}</h2>
          <p className="guide-intro">{copy.modesIntro}</p>
        </div>

        <div className="portal-grid">
          <article className="portal-card glass-surface" data-reveal="">
            <span className="portal-tag">{copy.modeCameraTag}</span>
            <h3>{copy.modeCameraTitle}</h3>
            <p>{copy.modeCameraDesc}</p>
            <a
              className="button button-glass portal-action"
              href={buildStudioHref("camera", protocol)}
              onClick={(event) => {
                event.preventDefault();
                onOpenStudio("camera");
              }}
            >
              {copy.modeCameraAction}
            </a>
          </article>

          <article className="portal-card glass-surface" data-reveal="">
            <span className="portal-tag">{copy.modeAudioTag}</span>
            <h3>{copy.modeAudioTitle}</h3>
            <p>{copy.modeAudioDesc}</p>
            <a
              className="button button-glass portal-action"
              href={buildStudioHref("audio", protocol)}
              onClick={(event) => {
                event.preventDefault();
                onOpenStudio("audio");
              }}
            >
              {copy.modeAudioAction}
            </a>
          </article>
        </div>
      </section>

      <section className="shell section section-stage how" id="how" aria-labelledby="how-title">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">{copy.guideEyebrow}</div>
          <h2 id="how-title">{copy.guideTitle}</h2>
          <p className="guide-intro">{copy.guideIntro}</p>
        </div>
        <div className="guide-grid">
          <article className="glass-surface" data-reveal="">
            <h3>{copy.guideCameraTitle}</h3>
            <p>{copy.guideCamera}</p>
          </article>
          <article className="glass-surface" data-reveal="">
            <h3>{copy.guideAudioTitle}</h3>
            <p>{copy.guideAudio}</p>
          </article>
          <article className="guide-model glass-surface" data-reveal="">
            <h3>{copy.guideModelTitle}</h3>
            <p>{copy.guideModel}</p>
          </article>
        </div>
      </section>
    </>
  );
}
