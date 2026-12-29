"use client";

import Link from "next/link";
import { homePath } from "../lib/siteLocale";
import { useDocumentLanguage } from "./useDocumentLanguage";
import layout from "./craft/CraftViewport.module.css";

export default function JournalArticlePage({ locale, alternatePath, children }) {
  const isAr = locale === "ar";
  const home = homePath(locale);
  useDocumentLanguage(locale);

  return (
    <main className={`${layout.viewport} internal-page-canvas internal-blog-scroll`} lang={locale} dir={isAr ? "rtl" : "ltr"}>
      <nav className="internal-blog-nav" aria-label={isAr ? "التنقل" : "Navigation"}>
        <Link href={home + "#blog"} aria-label={isAr ? "العودة إلى مقالات كرافت" : "Back to the CRAFT journal"}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d={isAr ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"} />
          </svg>
        </Link>
        <Link href={home + "#services"}>{isAr ? "الخدمات" : "Expertise"}</Link>
        <Link href={alternatePath} scroll={false}
          lang={isAr ? "en" : "ar"} aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}>
          {isAr ? "English" : "العربية"}
        </Link>
      </nav>
      {children}
    </main>
  );
}
