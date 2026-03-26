"use client";

import { useEffect } from "react";
import PageMenuCard from "./PageMenuCard";
import SiteLogo from "./SiteLogo";
import { setupFloatingPageMenu } from "./pageMenuBehavior";

export default function InfoPageClient({ kicker, title, copy }) {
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

      <main className="page-shell">
        <section className="page-panel">
          <p className="page-kicker">{kicker}</p>
          <h1 className="page-title">{title}</h1>
          <p className="page-copy">{copy}</p>
        </section>
      </main>
    </>
  );
}
