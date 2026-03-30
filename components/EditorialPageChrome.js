"use client";

import { useEffect } from "react";
import PageMenuCard from "./PageMenuCard";
import SiteLogo from "./SiteLogo";
import { setupFloatingPageMenu } from "./pageMenuBehavior";

export default function EditorialPageChrome({ children, showFloatingMenu = true }) {
  useEffect(() => {
    if (!showFloatingMenu) return undefined;

    const controller = new AbortController();

    setupFloatingPageMenu({ signal: controller.signal });

    return () => {
      controller.abort();
    };
  }, [showFloatingMenu]);

  return (
    <>
      <SiteLogo />
      {showFloatingMenu ? <PageMenuCard /> : null}
      {children}
    </>
  );
}
