"use client";

import { useEffect } from "react";
import PageMenuCard from "./PageMenuCard";
import SiteLogo from "./SiteLogo";
import { setupFloatingPageMenu } from "./pageMenuBehavior";
import { getLocalizedValue } from "../lib/siteTranslations";

export default function InfoPageClient({ kicker, title, copy }) {
  const language = "ar";

  useEffect(() => {
    const controller = new AbortController();

    setupFloatingPageMenu({ signal: controller.signal });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <>
      <SiteLogo />
      <PageMenuCard />

      <main className="page-shell" lang={language} dir="rtl">
        <section className="page-panel" lang={language} dir="rtl">
          <p className="page-kicker">{getLocalizedValue(kicker, language)}</p>
          <h1 className="page-title">{getLocalizedValue(title, language)}</h1>
          <p className="page-copy">{getLocalizedValue(copy, language)}</p>
        </section>
      </main>
    </>
  );
}
