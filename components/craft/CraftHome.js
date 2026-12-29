"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { journalLabels } from "../../lib/blogEntries";
import { DEFAULT_LOCALE, homePath, resolveLocale } from "../../lib/siteLocale";
import { homeContent } from "../../lib/siteTranslations";
import { projects } from "../projectsData";
import { useDocumentLanguage } from "../useDocumentLanguage";
import { CONTACT, CONTENT, SCENE_IDS } from "./content";
import styles from "./CraftHome.module.css";
import layout from "./CraftViewport.module.css";
import "./case-study.css";

const ProjectCaseStudyOverlay = dynamic(() => import("../ProjectCaseStudyOverlay"), { ssr: false });

function sectionHash(id) {
  return id === "home" ? "" : '#' + id;
}

function Arrow({ flip = false }) {
  return (
    <svg className={flip ? styles.arrowFlip : undefined} width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" fill="none" strokeWidth="1.3" />
    </svg>
  );
}

function External() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 8L8 2M3 2h5v5" stroke="currentColor" fill="none" strokeWidth="1.2" />
    </svg>
  );
}

function Section({ id, active, className, children }) {
  return (
    <section className={styles.panel} data-section={id} data-active={active} inert={!active}
      aria-labelledby={'craft-heading-' + id}>
      <div className={className} tabIndex={id === "home" ? undefined : 0}>
        {children}
      </div>
    </section>
  );
}

export default function CraftHome({ locale: initialLocale = DEFAULT_LOCALE }) {
  const [{ locale, id }, setSelection] = useState({ locale: initialLocale, id: "home" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState(null);
  const [openService, setOpenService] = useState(null);
  const header = useRef(null);
  const main = useRef(null);
  const menuButton = useRef(null);
  const projectTrigger = useRef(null);
  const nextControl = useRef(null);
  const nextControlHadFocus = useRef(false);
  const t = CONTENT[locale];
  const journal = journalLabels[locale];
  const isAr = locale === "ar";
  const nextIndex = (SCENE_IDS.indexOf(id) + 1) % SCENE_IDS.length;
  const nextId = SCENE_IDS[nextIndex];

  // The focused control follows its placement when crossing the Home section.
  const bindNextControl = useCallback((node) => {
    if (!node) {
      nextControlHadFocus.current = document.activeElement === nextControl.current;
    } else if (nextControlHadFocus.current) {
      node.focus({ preventScroll: true });
      nextControlHadFocus.current = false;
    }
    nextControl.current = node;
  }, []);

  useDocumentLanguage(locale);

  useLayoutEffect(() => {
    function restoreSelection() {
      const { pathname, hash } = window.location;
      const section = hash === "#scene-03" ? "services" : hash.slice(1);
      setSelection({
        locale: resolveLocale(pathname.replace(/^\/|\/$/g, "")),
        id: SCENE_IDS.includes(section) ? section : "home",
      });
      if (section !== "projects") setOpenProject(null);
      setMenuOpen(false);
    }

    restoreSelection();
    window.addEventListener("popstate", restoreSelection);
    window.addEventListener("hashchange", restoreSelection);
    return () => {
      window.removeEventListener("popstate", restoreSelection);
      window.removeEventListener("hashchange", restoreSelection);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const desktop = window.matchMedia("(min-width: 768px)");

    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }

    function closeOnResize() {
      setMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnResize);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!openProject) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setOpenProject(null);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      projectTrigger.current?.focus({ preventScroll: true });
    };
  }, [openProject]);

  function selectSection(destination, language) {
    const url = homePath(language) + window.location.search + sectionHash(destination);
    const current = window.location.pathname + window.location.search + window.location.hash;

    if (current !== url) window.history.pushState(null, "", url);
    setSelection({ locale: language, id: destination });
    if (destination !== "projects") setOpenProject(null);
    setMenuOpen(false);
  }

  function followSection(event, destination, language = locale) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (menuOpen && event.currentTarget.closest("nav")) menuButton.current?.focus({ preventScroll: true });
    selectSection(destination, language);
  }

  function sectionLink(destination) {
    return sectionHash(destination) || homePath(locale);
  }

  const nextLink = (
    <a ref={bindNextControl} href={sectionLink(nextId)} className={styles.textLink} dir={t.dir}
      title={homeContent[locale].arrows.next} onClick={(event) => followSection(event, nextId)}>
      <span className={styles.nextLabel}>
        {t.scenes[nextIndex]} <Arrow flip={isAr} />
      </span>
    </a>
  );

  return (
    <div className={`${layout.viewport} ${styles.root}`} lang={locale} dir={t.dir} data-locale={locale}>
      <div className={styles.stage} aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="/assets/images/hero/stair-mobile.webp" />
          <source media="(max-width: 1199px)" srcSet="/assets/images/hero/stair-tablet.webp" />
          <img src="/assets/images/hero/stair-desktop.webp" alt="" fetchPriority="high" />
        </picture>
        <div className={styles.shade} />
      </div>

      <div className={styles.shell} inert={Boolean(openProject)}>
        <a className={styles.skip} href="#craft-content" onClick={(event) => {
          event.preventDefault();
          main.current.focus({ preventScroll: true });
        }}>
          {isAr ? "تخطَّ إلى المحتوى" : "Skip to content"}
        </a>

        <header className={styles.header} ref={header} onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
        }}>
          <a href={sectionLink("home")} className={styles.logo}
            aria-label={isAr ? "كرافت — الرئيسية" : "CRAFT — home"}
            onClick={(event) => followSection(event, "home")}>
            <img src="/assets/images/brand/craft-logo-white.png" alt={isAr ? "كرافت" : "CRAFT"} width="900" height="551" />
          </a>

          <button ref={menuButton} type="button" className={styles.menuButton} aria-expanded={menuOpen}
            aria-controls="craft-menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? t.close : t.menu}
            <span aria-hidden="true" className={styles.menuIcon}><i /><i /></span>
          </button>

          <nav id="craft-menu" className={styles.nav} data-open={menuOpen}
            aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}>
            <div className={styles.navLinks}>
              {t.nav.map(({ id: destination, label }) => (
                <a key={destination} href={sectionLink(destination)}
                  aria-current={id === destination ? "location" : undefined}
                  onClick={(event) => followSection(event, destination)}>{label}</a>
              ))}
            </div>
          </nav>

          <a href={homePath(t.switchLang) + sectionHash(id)} lang={t.switchLang} hrefLang={t.switchLang}
            className={styles.langSwitch} aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
            onClick={(event) => followSection(event, id, t.switchLang)}>
            {t.switchLabel}
          </a>
        </header>

        <main className={styles.content} id="craft-content" ref={main} tabIndex={-1}>
          <Section id="home" active={id === "home"} className={styles.heroBody}>
            <p className={styles.eyebrow} data-enter="1">{t.hero.eyebrow}</p>
            <h1 className={isAr ? styles.heroTitleAr : styles.heroTitle} id="craft-heading-home" data-enter="0">
              {t.hero.title.map((line) => <span key={line}>{line}</span>)}
            </h1>
            <div className={styles.heroActions}>
              <a href={CONTACT.portal} className={`${styles.buttonPrimary} ${styles.heroPortal}`}>
                <span>{t.contact.portal}</span> <External />
              </a>
              {id === "home" && nextLink}
            </div>
          </Section>

          <Section id="about" active={id === "about"} className={styles.readingPane}>
            <h2 className={styles.sectionTitle} id="craft-heading-about" data-enter="0">{t.scenes[1]}</h2>
            <p className={styles.sectionLead} data-enter="1">{t.about.statement}</p>
            <p className={styles.description} data-enter="2">{t.about.body}</p>
          </Section>

          <Section id="services" active={id === "services"} className={styles.readingPane}>
            <h2 className={styles.sectionTitle} id="craft-heading-services" data-enter="0">{t.scenes[2]}</h2>
            <div className={styles.serviceList}>
              {t.expertise.items.map(({ id: serviceId, title, body }) => (
                <details key={serviceId} open={openService === serviceId}>
                  <summary data-enter="1" onClick={(event) => {
                    event.preventDefault();
                    setOpenService((current) => current === serviceId ? null : serviceId);
                  }}>{title}</summary>
                  <p className={styles.description} data-enter="2">{body}</p>
                </details>
              ))}
            </div>
          </Section>

          <Section id="projects" active={id === "projects"} className={styles.readingPane}>
            <h2 className={styles.sectionTitle} id="craft-heading-projects" data-enter="0">{t.scenes[3]}</h2>
            <ul className={styles.projectGrid}>
              {t.projects.list.map((project) => (
                <li key={project.slug}>
                  <button type="button" className={styles.projectCard} aria-haspopup="dialog"
                    onClick={(event) => {
                      projectTrigger.current = event.currentTarget;
                      setOpenProject(projects.find(({ slug }) => slug === project.slug));
                    }}>
                    <img src={project.image.src} alt={project.image.alt} width="120" height="88" loading="lazy" />
                    <span className={styles.projectCaption} data-enter="1">
                      <span lang={project.nameLang}>{project.name}</span>
                      {project.location && <small>{project.location}</small>}
                    </span>
                    <Arrow flip={isAr} />
                  </button>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="blog" active={id === "blog"} className={styles.readingPane}>
            <h2 className={styles.sectionTitle} id="craft-heading-blog" data-enter="0">{journal.title}</h2>
            {t.journal.entries.map((article) => (
              <article className={styles.journalEntry} key={article.slug}>
                <p className={styles.secondaryText} data-enter="1">
                  {journal.published}{" "}<time dateTime={article.publishedOn}>{article.date}</time>
                </p>
                <h3 className={styles.sectionLead} data-enter="1">{article.title}</h3>
                <p className={styles.description} data-enter="2">{article.excerpt}</p>
                <a href={article.href} className={styles.textLink} data-enter="3">
                  {journal.read} <Arrow flip={isAr} />
                </a>
              </article>
            ))}
          </Section>

          <Section id="contact" active={id === "contact"} className={styles.readingPane}>
            <h2 className={styles.sectionTitle} id="craft-heading-contact" data-enter="0">{t.scenes[5]}</h2>
            <div className={styles.contactDetails} data-enter="1">
              <a href={CONTACT.phoneHref} aria-label={isAr ? homeContent.ar.contact.phone : "WhatsApp"}
                target="_blank" rel="noreferrer"><bdi>{CONTACT.phoneDisplay}</bdi></a>
              <a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>
            </div>
            <div className={styles.contactActions}>
              <a href={'mailto:' + CONTACT.email} className={styles.buttonPrimary}>
                {t.contact.cta} <Arrow flip={isAr} />
              </a>
            </div>
            <div className={styles.contactChannels}>
              <a href={CONTACT.website} target="_blank" rel="noreferrer" data-enter="2">{homeContent.en.contact.website}</a>
              <ul className={styles.socialLinks} aria-label={t.contact.socialLabel}>
                {CONTACT.social.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" data-enter="2"><span lang="en">{label}</span><External /></a>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        </main>

        <footer className={styles.sectionActions}>
          {id !== "home" && nextLink}
        </footer>
        <span className={styles.status} role="status">{t.scenes[SCENE_IDS.indexOf(id)]}</span>
      </div>

      {openProject && <ProjectCaseStudyOverlay project={openProject} onClose={() => setOpenProject(null)}
        locale={locale} onLanguageChange={() => selectSection(id, t.switchLang)} />}
    </div>
  );
}
