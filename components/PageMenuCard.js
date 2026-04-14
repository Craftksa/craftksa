"use client";

import { useComponentLanguage } from "./useComponentLanguage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { sharedPageMenu } from "../lib/siteTranslations";

export default function PageMenuCard() {
  const router = useRouter();
  const { language, isArabic, toggleLanguage } = useComponentLanguage();
  const content = sharedPageMenu[language];
  const links = content.links.some((link) => link.href === "/blog")
    ? content.links
    : [
        ...content.links,
        {
          href: "/blog",
          label: isArabic ? "المدونة" : "Blog",
        },
      ];

  useEffect(() => {
    links.forEach((link) => {
      router.prefetch(link.href);
    });
  }, [links, router]);

  return (
    <div className="menu-card page-menu" id="pageMenuCard">
      <div className="menu-header">
        <div className="menu-header-left">
          <span className="menu-dot"></span>
          <span className="menu-title" lang={language}>
            {content.title}
          </span>
        </div>
        <button
          className="lang-toggle"
          id="pageMenuLangToggle"
          lang="en"
          type="button"
          onClick={toggleLanguage}
        >
          {isArabic ? "EN" : "AR"}
        </button>
      </div>

      <div
        className={`menu-links ${isArabic ? "rtl" : ""}`}
        id="pageMenuLinks"
        lang={language}
        dir={isArabic ? "rtl" : "ltr"}
      >
        {links.map((link) => (
          <Link href={link.href} prefetch key={`${link.href}-${link.label}`}>
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

