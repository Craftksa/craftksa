"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useComponentLanguage } from "./useComponentLanguage";

function DetailIcon({ icon }) {
  if (icon === "schedule") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="6" width="16" height="14" rx="2" />
        <path d="M8 4v4" />
        <path d="M16 4v4" />
        <path d="M4 10h16" />
      </svg>
    );
  }

  if (icon === "quality") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.4-2.4 7.7-7 10-4.6-2.3-7-5.6-7-10V6l7-3z" />
        <path d="M9.2 12.2l2 2 4-4" />
      </svg>
    );
  }

  if (icon === "target") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
        <path d="M19 5l-4.5 4.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 8V5h3" />
      <path d="M18 8V5h-3" />
      <path d="M6 16v3h3" />
      <path d="M18 16v3h-3" />
      <path d="M9 12h6" />
      <path d="M12 9v6" />
    </svg>
  );
}

export default function ProjectCaseStudyOverlay({ project, onClose }) {
  const closeButtonRef = useRef(null);
  const { language, isArabic, toggleLanguage } = useComponentLanguage();

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  if (!project?.detail) {
    return null;
  }

  const { detail } = project;
  const [inspirationSection, conceptSection] = detail.sections;
  const conceptSecondaryImage = conceptSection?.images?.[1];
  const conceptSecondaryImageAlt =
    conceptSecondaryImage?.alt?.[language] ||
    conceptSecondaryImage?.alt?.en ||
    "";

  return (
    <div
      className={`case-study-overlay ${isArabic ? "is-arabic" : "is-english"}`}
      lang={language}
      role="dialog"
      aria-modal="true"
      aria-labelledby="caseStudyTitle"
    >
      <button
        ref={closeButtonRef}
        type="button"
        className="case-study-close"
        onClick={onClose}
        aria-label={isArabic ? "إغلاق تفاصيل المشروع" : "Close project details"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={isArabic ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
        </svg>
      </button>

      <button
        type="button"
        className="lang-toggle case-study-lang-toggle"
        onClick={toggleLanguage}
        lang="en"
      >
        {isArabic ? "EN" : "AR"}
      </button>

      <div className="case-study-scroll" dir={isArabic ? "rtl" : "ltr"} lang={language}>
        <div className="case-study-track" lang={language}>
          <section className="case-study-panel case-study-hero-panel" lang={language}>
            <div className="case-study-meta" dir={isArabic ? "rtl" : "ltr"} lang={language}>
              <h1 className="case-study-title" id="caseStudyTitle">
                {detail.title[language]}
              </h1>
              <p className="case-study-intro">{detail.intro[language]}</p>

              <div className="case-study-info-grid">
                {detail.infoItems.map((item) => (
                  <article className="case-study-info-item" key={item.icon}>
                    <div className="case-study-info-icon">
                      <DetailIcon icon={item.icon} />
                    </div>
                    <div className="case-study-info-copy">
                      <h2>{item.label[language]}</h2>
                      <p>{item.value[language]}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="case-study-hero-media">
              <div className="case-study-hero-frame">
                <Image
                  src={detail.heroImage.src}
                  alt={detail.heroImage.alt[language]}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 52vw"
                  className="case-study-image"
                  quality={90}
                />
              </div>
            </div>
          </section>

          <section className="case-study-panel case-study-editorial-panel" lang={language}>
            <div className="case-study-copy-flow" dir={isArabic ? "rtl" : "ltr"} lang={language}>
              <span className="case-study-section-label">
                {inspirationSection.label[language]}
              </span>
              <p>{inspirationSection.text[language]}</p>
            </div>

            <div className="case-study-media-card case-study-media-card-tall">
              <Image
                src={inspirationSection.images[0].src}
                alt={inspirationSection.images[0].alt[language]}
                fill
                sizes="(max-width: 900px) 100vw, 24vw"
                className="case-study-image"
                quality={86}
                loading="lazy"
              />
            </div>

            <div className="case-study-media-card case-study-media-card-wide">
              <Image
                src={inspirationSection.images[1].src}
                alt={inspirationSection.images[1].alt[language]}
                fill
                sizes="(max-width: 900px) 100vw, 38vw"
                className="case-study-image"
                quality={86}
                loading="lazy"
              />
            </div>
          </section>

          <section className="case-study-panel case-study-gallery-panel" lang={language}>
            <div className="case-study-media-card case-study-media-card-large">
              <Image
                src={conceptSection.images[0].src}
                alt={conceptSection.images[0].alt[language]}
                fill
                sizes="(max-width: 900px) 100vw, 42vw"
                className="case-study-image"
                quality={86}
                loading="lazy"
              />
            </div>

            <div className="case-study-gallery-stack">
              <div
                className="case-study-copy-flow case-study-copy-flow-strong"
                dir={isArabic ? "rtl" : "ltr"}
                lang={language}
              >
                <span className="case-study-section-label">
                  {conceptSection.label[language]}
                </span>
                <p>{conceptSection.text[language]}</p>
              </div>

              {conceptSecondaryImage?.src ? (
                <div className="case-study-media-card case-study-media-card-compact">
                  <Image
                    src={conceptSecondaryImage.src}
                    alt={conceptSecondaryImageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 28vw"
                    className="case-study-image"
                    quality={86}
                    loading="lazy"
                  />
                </div>
              ) : null}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
