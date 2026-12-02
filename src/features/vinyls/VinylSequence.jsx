import React, { useRef, useState } from "react";
import { buildStudioHref } from "../navigation/router.js";
import { stepVinylIndex, vinylRecords } from "./vinyls-data.js";
import "./vinyls.css";

function CoverArtwork({ record }) {
  switch (record.theme) {
    case "prism":
      return (
        <svg className="vinyl-cover-art" viewBox="0 0 240 240" aria-hidden="true">
          <rect width="240" height="240" fill="#06070c" />
          <line x1="0" y1="138" x2="96" y2="114" stroke="#f8fafc" strokeWidth="2.4" />
          <polygon points="120,66 174,162 66,162" fill="#0b0d14" stroke="#e2e8f0" strokeWidth="2.2" />
          <line x1="146" y1="112" x2="240" y2="92" stroke="#f87171" strokeWidth="4" />
          <line x1="149" y1="117" x2="240" y2="104" stroke="#fbbf24" strokeWidth="4" />
          <line x1="152" y1="122" x2="240" y2="116" stroke="#34d399" strokeWidth="4" />
          <line x1="154" y1="127" x2="240" y2="128" stroke="#60a5fa" strokeWidth="4" />
          <line x1="156" y1="132" x2="240" y2="140" stroke="#a78bfa" strokeWidth="4" />
        </svg>
      );
    case "blue":
      return (
        <svg className="vinyl-cover-art" viewBox="0 0 240 240" aria-hidden="true">
          <defs>
            <linearGradient id="kob-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#070d1c" />
              <stop offset="100%" stopColor="#0e1e3d" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#kob-bg)" />
          <circle cx="148" cy="126" r="56" fill="none" stroke="#60a5fa" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="148" cy="126" r="34" fill="none" stroke="#93c5fd" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M40 162 L195 162" stroke="#dbeafe" strokeWidth="1.2" strokeOpacity="0.4" />
          <text x="24" y="46" fill="#eff6ff" fontSize="14" letterSpacing="3" fontWeight="600">MILES DAVIS</text>
          <text x="24" y="68" fill="#93c5fd" fontSize="11" letterSpacing="2">KIND OF BLUE</text>
        </svg>
      );
    case "baroque":
      return (
        <svg className="vinyl-cover-art" viewBox="0 0 240 240" aria-hidden="true">
          <rect width="240" height="240" fill="#0d0b08" />
          <rect x="18" y="18" width="204" height="204" fill="none" stroke="#d4b375" strokeOpacity="0.38" strokeWidth="1" />
          <path d="M120 42 C146 68 146 106 120 124 C94 142 94 180 120 202" fill="none" stroke="#f3d59b" strokeWidth="2.2" />
          <line x1="111" y1="42" x2="111" y2="202" stroke="#e5e7eb" strokeOpacity="0.35" strokeWidth="0.9" />
          <line x1="117" y1="42" x2="117" y2="202" stroke="#e5e7eb" strokeOpacity="0.35" strokeWidth="0.9" />
          <line x1="123" y1="42" x2="123" y2="202" stroke="#e5e7eb" strokeOpacity="0.35" strokeWidth="0.9" />
          <line x1="129" y1="42" x2="129" y2="202" stroke="#e5e7eb" strokeOpacity="0.35" strokeWidth="0.9" />
          <text x="28" y="206" fill="#f3d59b" fontSize="10" letterSpacing="2.4">VIVALDI · ARCHIV</text>
        </svg>
      );
    case "amber":
      return (
        <svg className="vinyl-cover-art" viewBox="0 0 240 240" aria-hidden="true">
          <defs>
            <radialGradient id="unplugged-glow" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0b0807" />
            </radialGradient>
          </defs>
          <rect width="240" height="240" fill="url(#unplugged-glow)" />
          <circle cx="120" cy="126" r="46" fill="none" stroke="#fdba74" strokeWidth="2" strokeOpacity="0.7" />
          <circle cx="120" cy="126" r="38" fill="none" stroke="#fed7aa" strokeWidth="1" strokeOpacity="0.35" />
          <line x1="20" y1="126" x2="220" y2="126" stroke="#ffedd5" strokeOpacity="0.22" strokeWidth="1" />
          <text x="24" y="42" fill="#ffedd5" fontSize="13" letterSpacing="2.8" fontWeight="600">MTV UNPLUGGED</text>
          <text x="24" y="60" fill="#fdba74" fontSize="10" letterSpacing="2">NEW YORK · 1994</text>
        </svg>
      );
    case "ivory":
      return (
        <svg className="vinyl-cover-art" viewBox="0 0 240 240" aria-hidden="true">
          <rect width="240" height="240" fill="#121216" />
          <rect x="26" y="138" width="188" height="62" fill="#f4f4f5" rx="3" />
          {[0, 1, 2, 3, 4, 5, 6].map((key) => (
            <rect key={key} x={38 + key * 24} y="138" width="13" height="38" fill="#111115" rx="1.5" />
          ))}
          <text x="26" y="54" fill="#fafafa" fontSize="14" letterSpacing="3" fontWeight="600">QUEEN</text>
          <text x="26" y="74" fill="#a1a1aa" fontSize="10" letterSpacing="2">A NIGHT AT THE OPERA</text>
        </svg>
      );
    default:
      return (
        <svg className="vinyl-cover-art" viewBox="0 0 240 240" aria-hidden="true">
          <defs>
            <linearGradient id="ram-left" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4d4d8" />
              <stop offset="100%" stopColor="#3f3f46" />
            </linearGradient>
            <linearGradient id="ram-right" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="#09090d" />
          <path d="M116 54 A62 62 0 0 0 54 116 L54 176 L116 176 Z" fill="url(#ram-left)" fillOpacity="0.88" />
          <path d="M124 54 A62 62 0 0 1 186 116 L186 176 L124 176 Z" fill="url(#ram-right)" fillOpacity="0.88" />
          <rect x="64" y="106" width="46" height="16" rx="8" fill="#09090d" />
          <rect x="130" y="106" width="46" height="16" rx="8" fill="#09090d" />
          <text x="24" y="34" fill="#f4f4f5" fontSize="10" letterSpacing="2.4">RANDOM ACCESS MEMORIES</text>
        </svg>
      );
  }
}

function getCardSlot(index, activeIndex, total) {
  if (index === activeIndex) return "active";
  if (index === stepVinylIndex(activeIndex, -1, total)) return "prev";
  if (index === stepVinylIndex(activeIndex, 1, total)) return "next";
  return "hidden";
}

/**
 * Centered 3-card layered vinyl carousel with album-tinted glassmorphism.
 */
export function VinylSequence({ locale = "es", copy, onTryStudio }) {
  const language = locale === "en" ? "en" : "es";
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = vinylRecords.length;
  const activeRecord = vinylRecords[activeIndex] || vinylRecords[0];
  const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";

  function goPrev() {
    setActiveIndex((current) => stepVinylIndex(current, -1, total));
  }

  function goNext() {
    setActiveIndex((current) => stepVinylIndex(current, 1, total));
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  }

  function handleTouchStart(event) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    if (delta < 0) goNext();
    else goPrev();
  }

  return (
    <section
      className="shell section section-stage vinyl-section"
      id="vinyls"
      aria-labelledby="vinyls-title"
    >
      <header className="vinyl-header" data-reveal="">
        <p className="eyebrow">{copy.vinylsEyebrow}</p>
        <h2 id="vinyls-title">{copy.vinylsTitle}</h2>
      </header>

      <div
        className="vinyl-carousel"
        style={{ "--active-glow": activeRecord.glowColor }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={copy.vinylsSelectorLabel}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="vinyl-ambient-glow" aria-hidden="true" />

        <button
          type="button"
          className="vinyl-nav vinyl-nav-prev"
          aria-label={copy.vinylsPrev}
          onClick={goPrev}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>

        <div className="vinyl-deck">
          {vinylRecords.map((record, index) => {
            const slot = getCardSlot(index, activeIndex, total);
            const detail = record[language];
            const isActive = slot === "active";

            return (
              <article
                key={record.id}
                className="vinyl-card"
                data-slot={slot}
                aria-hidden={slot === "hidden"}
                style={{
                  "--vinyl-accent": record.accent,
                  "--vinyl-label": record.labelColor,
                  "--card-tint-1": record.glassTintPrimary,
                  "--card-tint-2": record.glassTintSecondary,
                  "--card-border": record.glassBorder,
                }}
                onClick={() => {
                  if (slot === "prev") goPrev();
                  else if (slot === "next") goNext();
                }}
              >
                <div className="vinyl-pack">
                  <div className="vinyl-disc" aria-hidden="true">
                    <div className="vinyl-disc-grooves" />
                    <div className="vinyl-disc-label">
                      <span className="vinyl-disc-ring" />
                    </div>
                    <div className="vinyl-disc-spindle" />
                  </div>
                  <div className="vinyl-sleeve">
                    <CoverArtwork record={record} />
                  </div>
                </div>

                <div className="vinyl-card-meta">
                  <h3>{record.album}</h3>
                  <p className="vinyl-artist-line">{record.artist} · {record.year}</p>
                  <p className="vinyl-essential-tag">
                    {detail.instrument} · “{record.track}”
                  </p>
                  <a
                    className="button button-glass vinyl-card-cta"
                    href={buildStudioHref(record.mode, protocol)}
                    tabIndex={isActive ? 0 : -1}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      onTryStudio(record.mode);
                    }}
                  >
                    {copy.vinylsTryAction}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          className="vinyl-nav vinyl-nav-next"
          aria-label={copy.vinylsNext}
          onClick={goNext}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div
        className="vinyl-dots"
        style={{ "--active-accent": activeRecord.accent }}
        role="group"
        aria-label={copy.vinylsSelectorLabel}
      >
        {vinylRecords.map((record, index) => {
          const isCurrent = index === activeIndex;
          return (
            <button
              key={record.id}
              type="button"
              className={`vinyl-dot ${isCurrent ? "is-active" : ""}`}
              aria-label={`${copy.vinylsGoTo || ""} ${record.album}`.trim()}
              aria-current={isCurrent ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
            />
          );
        })}
      </div>
    </section>
  );
}
