"use client";

import { useState } from "react";

export function useComponentLanguage(initialLanguage = "ar") {
  // Components mounted after hydration (e.g. the case-study overlay opened from /en)
  // start in the page's language; server-rendered ones keep the given default.
  const [language, setLanguage] = useState(() =>
    typeof document !== "undefined" && document.documentElement.lang === "en" ? "en" : initialLanguage
  );
  const isArabic = language === "ar";

  return {
    language,
    isArabic,
    direction: isArabic ? "rtl" : "ltr",
    setLanguage,
    toggleLanguage() {
      setLanguage((current) => (current === "ar" ? "en" : "ar"));
    },
  };
}
