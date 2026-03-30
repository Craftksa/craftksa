"use client";

import { useState } from "react";

export function useComponentLanguage(initialLanguage = "ar") {
  const [language, setLanguage] = useState(initialLanguage);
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
