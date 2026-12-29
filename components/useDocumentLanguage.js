"use client";

import { useLayoutEffect } from "react";

export function useDocumentLanguage(locale) {
  useLayoutEffect(() => {
    const html = document.documentElement;
    const original = { lang: html.lang, dir: html.dir };
    return () => Object.assign(html, original);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
}
