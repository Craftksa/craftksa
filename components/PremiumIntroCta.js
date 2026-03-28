"use client";

import { useEffect, useState } from "react";
import styles from "./PremiumIntroCta.module.css";

const COPY = {
  en: {
    intro: "Follow every stage of execution... from anywhere, at any time",
    cta: "Track Progress",
    toggle: "AR",
    dir: "ltr",
  },
  ar: {
    intro: "تابع جميع مراحل التنفيذ… من أي مكان، وفي كل وقت",
    cta: "تتبعنا",
    toggle: "EN",
    dir: "rtl",
  },
};

const defaultMetrics = {
  viewport: "desktop",
  buttonWidth: 228,
  buttonHeight: 46,
  buttonRadius: "11px",
  dialogWidth: 420,
  initialLeft: 0,
  finalLeft: 0,
  dockedOffsetX: "-50%",
  initialTop: 0,
  finalTop: 0,
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getMobileMetrics(heroRect, anchorRect, buttonRadius) {
  const outerMargin = 16;
  const buttonWidth = Math.round(anchorRect.width);
  const buttonHeight = Math.round(anchorRect.height);
  const maxDialogWidth = Math.min(heroRect.width - outerMargin * 2, 332);
  const preferredDialogWidth = heroRect.width * 0.88;
  const dialogWidth = Math.max(248, Math.min(maxDialogWidth, preferredDialogWidth));
  const initialTop = Math.max(160, heroRect.height * 0.34);
  const initialLeft = clamp(
    heroRect.width * 0.5,
    dialogWidth / 2 + outerMargin,
    heroRect.width - dialogWidth / 2 - outerMargin
  );
  const finalTop = heroRect.height - buttonHeight - outerMargin;

  return {
    viewport: "mobile",
    buttonWidth,
    buttonHeight,
    buttonRadius,
    dialogWidth,
    initialLeft,
    finalLeft: heroRect.width - buttonWidth - outerMargin,
    dockedOffsetX: "0px",
    initialTop,
    finalTop,
  };
}

function getDesktopMetrics(heroRect, anchorRect, buttonRadius) {
  const outerMargin = 32;
  const desktopRightInset = 72;
  const desktopBottomInset = 56;
  const buttonWidth = Math.round(anchorRect.width);
  const buttonHeight = Math.round(anchorRect.height);
  const maxDialogWidth = Math.min(heroRect.width - outerMargin * 2, 560);
  const preferredDialogWidth = Math.max(buttonWidth * 2.1, 320);
  const dialogWidth = Math.max(260, Math.min(maxDialogWidth, preferredDialogWidth));
  const initialTop = heroRect.height * 0.5;
  const initialLeft = clamp(
    heroRect.width * 0.5,
    dialogWidth / 2 + outerMargin,
    heroRect.width - dialogWidth / 2 - outerMargin
  );
  const finalTop = clamp(
    heroRect.height - buttonHeight - desktopBottomInset,
    outerMargin,
    heroRect.height - buttonHeight - outerMargin
  );

  return {
    viewport: "desktop",
    buttonWidth,
    buttonHeight,
    buttonRadius,
    dialogWidth,
    initialLeft,
    finalLeft: clamp(
      heroRect.width - desktopRightInset - buttonWidth / 2,
      buttonWidth / 2 + outerMargin,
      heroRect.width - buttonWidth / 2 - outerMargin
    ),
    dockedOffsetX: "-50%",
    initialTop,
    finalTop,
  };
}

export default function PremiumIntroCta({
  heroId = "hero",
  anchorId = "enterServices",
  href = "https://craft-9kbvier24-craftksa.vercel.app/login?callbackUrl=%2F",
  onDockComplete,
}) {
  const [language, setLanguage] = useState("en");
  const [isVisible, setIsVisible] = useState(false);
  const [isButton, setIsButton] = useState(false);
  const [isDocked, setIsDocked] = useState(false);
  const [metrics, setMetrics] = useState(defaultMetrics);

  useEffect(() => {
    function measure() {
      const hero = document.getElementById(heroId);
      const anchor = document.getElementById(anchorId);

      if (!hero || !anchor) return;

      const heroRect = hero.getBoundingClientRect();
      const anchorRect = anchor.getBoundingClientRect();
      const controlBar = anchor.closest(".control-bar");
      const controlBarStyles = controlBar ? window.getComputedStyle(controlBar) : null;
      const isMobileViewport = window.innerWidth <= 768;
      const buttonRadius = controlBarStyles?.borderRadius || "11px";

      setMetrics(
        isMobileViewport
          ? getMobileMetrics(heroRect, anchorRect, buttonRadius)
          : getDesktopMetrics(heroRect, anchorRect, buttonRadius)
      );
    }

    measure();

    const showTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, 40);

    const morphTimer = window.setTimeout(() => {
      setIsButton(true);

      window.requestAnimationFrame(() => {
        setIsDocked(true);
      });
    }, 3000);

    window.addEventListener("resize", measure);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(morphTimer);
      window.removeEventListener("resize", measure);
    };
  }, [anchorId, heroId]);

  useEffect(() => {
    if (!isButton || !isDocked || !onDockComplete) return;

    const revealTimer = window.setTimeout(() => {
      onDockComplete();
    }, 900);

    return () => {
      window.clearTimeout(revealTimer);
    };
  }, [isButton, isDocked, onDockComplete]);

  const className = [
    styles.root,
    "premium-intro",
    isVisible ? styles.isVisible : "",
    isButton ? styles.isButton : "",
    isDocked ? styles.isDocked : "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = COPY[language];

  return (
    <div
      className={className}
      dir={content.dir}
      style={{
        "--premium-shell-width": `${isButton ? metrics.buttonWidth : metrics.dialogWidth}px`,
        "--premium-dialog-width": `${metrics.dialogWidth}px`,
        "--premium-button-width": `${metrics.buttonWidth}px`,
        "--premium-button-height": `${metrics.buttonHeight}px`,
        "--premium-button-radius": metrics.buttonRadius,
        "--premium-initial-left": `${metrics.initialLeft}px`,
        "--premium-final-left": `${metrics.finalLeft}px`,
        "--premium-docked-offset-x": metrics.dockedOffsetX,
        "--premium-initial-top": `${metrics.initialTop}px`,
        "--premium-final-top": `${metrics.finalTop}px`,
      }}
      data-viewport={metrics.viewport}
    >
      {!isButton ? (
        <button
          type="button"
          className={`lang-toggle ${styles.langToggle}`}
          onClick={() => {
            setLanguage((current) => (current === "en" ? "ar" : "en"));
          }}
        >
          {content.toggle}
        </button>
      ) : null}

      <button
        type="button"
        className={`${styles.surface} ${isButton ? "control-enter" : ""}`}
        disabled={!isButton}
        onClick={() => {
          if (!isButton) return;
          window.location.assign(href);
        }}
      >
        <span className={styles.label}>{isButton ? content.cta : content.intro}</span>
      </button>
    </div>
  );
}
