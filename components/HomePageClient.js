"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getBlogEntries } from "../lib/blogEntries";
import { useComponentLanguage } from "./useComponentLanguage";
import PremiumIntroCta from "./PremiumIntroCta";
import SiteLogo from "./SiteLogo";
import { homeContent } from "../lib/siteTranslations";

const HERO_CARDS_REVEAL_DELAY_MS = 3000;

function setCardPosition(hero, card, left, top) {
  if (!hero || !card || card.offsetParent === null) return;

  const heroRect = hero.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const maxLeft = Math.max(0, heroRect.width - cardRect.width);
  const maxTop = Math.max(0, heroRect.height - cardRect.height);
  const safeLeft = Math.min(Math.max(left, 0), maxLeft);
  const safeTop = Math.min(Math.max(top, 0), maxTop);

  card.style.right = "auto";
  card.style.transform = "none";
  card.style.left = `${safeLeft}px`;
  card.style.top = `${safeTop}px`;
}

function keepCardInBounds(hero, card) {
  if (!hero || !card || card.offsetParent === null) return;

  const heroRect = hero.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const currentLeft = cardRect.left - heroRect.left;
  const currentTop = cardRect.top - heroRect.top;

  setCardPosition(hero, card, currentLeft, currentTop);
}

export default function HomePageClient() {
  const contactLanguage = useComponentLanguage();
  const aboutLanguage = useComponentLanguage();
  const menuLanguage = useComponentLanguage();
  const blogLanguage = useComponentLanguage();
  const defaultContent = homeContent.ar;
  const contactContent = homeContent[contactLanguage.language].contact;
  const aboutContent = homeContent[aboutLanguage.language].about;
  const menuContent = homeContent[menuLanguage.language].menu;
  const blogContent = homeContent[blogLanguage.language].blog;
  const menuLinks = useMemo(
    () =>
      menuContent.links.map((link) =>
        link.href === "#" && (link.label === "Blog" || link.label === "المدونة")
          ? { ...link, href: "/blog" }
          : link
      ),
    [menuContent.links]
  );
  const primaryBlogEntry = useMemo(() => getBlogEntries()[0] ?? null, []);
  const blogPreview = primaryBlogEntry
    ? {
        href: `/blog/${primaryBlogEntry.slug}`,
        date: primaryBlogEntry.date,
        title: primaryBlogEntry.title,
        excerpt: primaryBlogEntry.content?.[1] ?? primaryBlogEntry.content?.[0] ?? "",
        language: "ar",
        direction: "rtl",
      }
    : {
        href: "#",
        date: "",
        title: blogContent.articleTitle,
        excerpt: blogContent.excerpt,
        language: blogLanguage.language,
        direction: blogLanguage.direction,
      };
  const [areHeroCardsVisible, setAreHeroCardsVisible] = useState(false);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);

  const heroCardsRevealStyle = useMemo(
    () => ({
      opacity: areHeroCardsVisible ? 1 : 0,
      visibility: areHeroCardsVisible ? "visible" : "hidden",
      pointerEvents: areHeroCardsVisible ? "auto" : "none",
      transform: areHeroCardsVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
      filter: areHeroCardsVisible ? "blur(0px)" : "blur(8px)",
      transition: [
        "opacity 780ms cubic-bezier(0.22, 1, 0.36, 1)",
        "transform 860ms cubic-bezier(0.22, 1, 0.36, 1)",
        "filter 860ms cubic-bezier(0.22, 1, 0.36, 1)",
        "visibility 0ms linear 0ms",
      ].join(", "),
      willChange: "opacity, transform, filter",
    }),
    [areHeroCardsVisible]
  );

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const hero = document.getElementById("hero");
    const arrows = document.querySelectorAll(".nav-arrow");
    const noteCard = document.getElementById("noteCard");
    const noteHeader = document.getElementById("noteHeader");
    const noteBody = document.getElementById("noteBody");
    const aboutCard = document.getElementById("aboutCard");
    const aboutHeader = document.getElementById("aboutHeader");
    const aboutBody = document.getElementById("aboutBody");
    const blogCard = document.getElementById("blogCard");
    const blogHeader = document.getElementById("blogHeader");
    const blogBody = document.getElementById("blogBody");
    const menuCard = document.getElementById("menuCard");
    const menuHeader = document.getElementById("menuHeader");
    const menuLinks = document.getElementById("menuLinks");
    const controlBar = document.getElementById("controlBar");
    const controlBarHeader = document.getElementById("controlBarHeader");
    const enterServices = document.getElementById("enterServices");
    const reorderCardsBtn = document.getElementById("reorderCardsBtn");
    const toggleCardsBtn = document.getElementById("toggleCardsBtn");
    const reorderIcon = reorderCardsBtn?.querySelector(".icon-lines");
    const reorderDots = reorderIcon?.querySelectorAll(".icon-dot") || [];

    if (
      !hero ||
      !noteCard ||
      !noteHeader ||
      !noteBody ||
      !aboutCard ||
      !aboutHeader ||
      !aboutBody ||
      !blogCard ||
      !blogHeader ||
      !blogBody ||
      !menuCard ||
      !menuHeader ||
      !menuLinks ||
      !controlBar ||
      !controlBarHeader ||
      !enterServices ||
      !reorderCardsBtn ||
      !toggleCardsBtn ||
      !reorderIcon
    ) {
      return () => controller.abort();
    }

    const shouldUseMobileThemeSet = window.matchMedia("(max-width: 768px)").matches;
    const themes = shuffleArray(
      shouldUseMobileThemeSet
        ? ["theme-0", "theme-1", "theme-2", "theme-3", "theme-4", "theme-5", "theme-6"]
        : ["theme-0", "theme-1", "theme-2", "theme-3", "theme-4", "theme-5", "theme-6"]
    );
    let currentTheme = 0;
    let isDraggingCard = false;
    let isTouchInsideCardBody = false;
    let isTouchInsideOverlay = false;
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    let cardsVisible = true;
    let cardOrderState = 0;
    let reorderIconPressCount = 0;
    const baseCardStack = [noteCard, menuCard, blogCard, aboutCard, controlBar];
    let cardStackOrder = [...baseCardStack];

    function applyCardStackOrder() {
      cardStackOrder.forEach((card, index) => {
        card.style.zIndex = `${21 + index}`;
      });
    }

    function bringCardToFront(card) {
      if (!card) return;

      cardStackOrder = cardStackOrder.filter((stackedCard) => stackedCard !== card);
      cardStackOrder.push(card);
      applyCardStackOrder();
    }

    function updateTheme() {
      hero.className = `hero ${themes[currentTheme]} is-arabic`;
    }

    function nextTheme() {
      currentTheme = (currentTheme + 1) % themes.length;
      updateTheme();
    }

    function prevTheme() {
      currentTheme = (currentTheme - 1 + themes.length) % themes.length;
      updateTheme();
    }

    arrows.forEach((arrow) => {
      arrow.addEventListener(
        "click",
        () => {
          const directionValue = arrow.dataset.direction;

          if (directionValue === "right" || directionValue === "bottom") {
            nextTheme();
          } else {
            prevTheme();
          }
        },
        { signal }
      );
    });

    hero.addEventListener(
      "touchstart",
      (event) => {
        isTouchInsideOverlay = isOverlayTarget(event.target);

        if (isDraggingCard || isTouchInsideCardBody || isTouchInsideOverlay) return;

        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
      },
      { signal, passive: true }
    );

    hero.addEventListener(
      "touchend",
      (event) => {
        if (isOverlayTarget(event.target)) {
          isTouchInsideOverlay = false;
          isTouchInsideCardBody = false;
          return;
        }

        if (isDraggingCard || isTouchInsideCardBody || isTouchInsideOverlay) {
          isTouchInsideCardBody = false;
          isTouchInsideOverlay = false;
          return;
        }

        endX = event.changedTouches[0].clientX;
        endY = event.changedTouches[0].clientY;

        const diffX = endX - startX;
        const diffY = endY - startY;
        const minSwipeDistance = 50;

        if (Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX > minSwipeDistance) prevTheme();
          else if (diffX < -minSwipeDistance) nextTheme();
        } else {
          if (diffY > minSwipeDistance) prevTheme();
          else if (diffY < -minSwipeDistance) nextTheme();
        }

        isTouchInsideOverlay = false;
      },
      { signal, passive: true }
    );

    hero.addEventListener(
      "touchcancel",
      () => {
        isTouchInsideCardBody = false;
        isTouchInsideOverlay = false;
      },
      { signal }
    );

    updateTheme();

    function enableDrag(card, header) {
      const dragThreshold = 6;
      let isPointerDown = false;
      let hasDragged = false;
      let suppressClick = false;
      let offsetX = 0;
      let offsetY = 0;
      let startPointerX = 0;
      let startPointerY = 0;

      function beginPointerDrag(clientX, clientY) {
        bringCardToFront(card);
        isPointerDown = true;
        hasDragged = false;
        startPointerX = clientX;
        startPointerY = clientY;
        offsetX = clientX - card.offsetLeft;
        offsetY = clientY - card.offsetTop;
      }

      function moveCard(clientX, clientY) {
        if (!isPointerDown) return;

        const movedX = clientX - startPointerX;
        const movedY = clientY - startPointerY;

        if (!hasDragged) {
          const pointerDistance = Math.hypot(movedX, movedY);

          if (pointerDistance < dragThreshold) return;

          hasDragged = true;
          isDraggingCard = true;
          card.style.transition = "none";
        }

        setCardPosition(hero, card, clientX - offsetX, clientY - offsetY);
      }

      function endPointerDrag() {
        if (!isPointerDown) return;

        suppressClick = hasDragged;
        isPointerDown = false;
        hasDragged = false;
        isDraggingCard = false;
      }

      header.addEventListener(
        "mousedown",
        (event) => {
          event.stopPropagation();
          beginPointerDrag(event.clientX, event.clientY);
        },
        { signal }
      );

      document.addEventListener(
        "mousemove",
        (event) => {
          moveCard(event.clientX, event.clientY);
        },
        { signal }
      );

      document.addEventListener("mouseup", endPointerDrag, { signal });

      header.addEventListener(
        "touchstart",
        (event) => {
          event.stopPropagation();
          const touch = event.touches[0];
          beginPointerDrag(touch.clientX, touch.clientY);
        },
        { signal, passive: true }
      );

      document.addEventListener(
        "touchmove",
        (event) => {
          const touch = event.touches[0];
          if (!touch) return;

          moveCard(touch.clientX, touch.clientY);
        },
        { signal, passive: true }
      );

      document.addEventListener("touchend", endPointerDrag, { signal });

      header.addEventListener(
        "click",
        (event) => {
          if (!suppressClick) return;

          event.preventDefault();
          event.stopPropagation();
          suppressClick = false;
        },
        { capture: true, signal }
      );
    }

    function enableCardActivation(card) {
      function activateCard() {
        bringCardToFront(card);
      }

      card.addEventListener("mousedown", activateCard, { capture: true, signal });
      card.addEventListener("touchstart", activateCard, { capture: true, passive: true, signal });
    }

    [noteCard, aboutCard, blogCard, menuCard, controlBar].forEach(enableCardActivation);

    enableDrag(noteCard, noteHeader);
    enableDrag(aboutCard, aboutHeader);
    enableDrag(blogCard, blogHeader);
    enableDrag(menuCard, menuHeader);
    enableDrag(controlBar, controlBarHeader);

    [noteBody, aboutBody, blogBody, menuLinks].forEach((area) => {
      area.addEventListener(
        "touchstart",
        (event) => {
          isTouchInsideCardBody = true;
          event.stopPropagation();
        },
        { signal, passive: true }
      );

      area.addEventListener(
        "touchmove",
        (event) => {
          isTouchInsideCardBody = true;
          event.stopPropagation();
        },
        { signal, passive: true }
      );

      area.addEventListener(
        "touchend",
        (event) => {
          event.stopPropagation();
          setTimeout(() => {
            isTouchInsideCardBody = false;
          }, 0);
        },
        { signal }
      );

      area.addEventListener(
        "touchcancel",
        () => {
          isTouchInsideCardBody = false;
        },
        { signal }
      );
    });

    function isMobileViewport() {
      return window.innerWidth <= 768;
    }

    function applyCardOrderLayout() {
      if (isMobileViewport()) {
        const heroRect = hero.getBoundingClientRect();
        const topRowTop = heroRect.height * 0.1;
        const middleTop = heroRect.height * 0.18;
        const lowerTop = heroRect.height * 0.46;
        const sideMargin = Math.max(12, heroRect.width * 0.04);
        const cardRects = new Map(
          [noteCard, aboutCard, blogCard, menuCard].map((card) => [
            card,
            card.getBoundingClientRect(),
          ])
        );
        const mobileSlots = [
          { left: sideMargin, top: topRowTop + 8 },
          {
            left: Math.max(0, (heroRect.width - cardRects.get(aboutCard).width) / 2) - 10,
            top: middleTop,
          },
          {
            left: Math.max(0, (heroRect.width - cardRects.get(blogCard).width) / 2) + 12,
            top: lowerTop + 10,
          },
          {
            left: Math.max(0, heroRect.width - cardRects.get(menuCard).width - sideMargin),
            top: topRowTop - 4,
          },
        ];
        const mobileCardOrders = [
          [noteCard, aboutCard, blogCard, menuCard],
          [menuCard, noteCard, aboutCard, blogCard],
          [blogCard, menuCard, noteCard, aboutCard],
          [aboutCard, blogCard, menuCard, noteCard],
        ];

        mobileCardOrders[cardOrderState].forEach((card, index) => {
          const { left, top } = mobileSlots[index];
          setCardPosition(hero, card, left, top);
        });

        applyCardStackOrder();
        keepCardInBounds(hero, controlBar);
        return;
      }

      const desktopSlots = [
        { left: 56, top: 108 },
        { left: 304, top: 86 },
        { left: 348, top: 306 },
        { left: 608, top: 136 },
      ];
      const desktopCardOrders = [
        [noteCard, aboutCard, blogCard, menuCard],
        [menuCard, noteCard, aboutCard, blogCard],
        [blogCard, menuCard, noteCard, aboutCard],
        [aboutCard, blogCard, menuCard, noteCard],
      ];

      desktopCardOrders[cardOrderState].forEach((card, index) => {
        const { left, top } = desktopSlots[index];
        setCardPosition(hero, card, left, top);
      });

      applyCardStackOrder();
      keepCardInBounds(hero, controlBar);
    }

    function keepAllCardsInBounds() {
      applyCardStackOrder();
      [noteCard, aboutCard, blogCard, menuCard, controlBar].forEach((card) => {
        keepCardInBounds(hero, card);
      });
    }

    function isOverlayTarget(target) {
      return Boolean(target?.closest(".note-card, .menu-card, .control-bar, .premium-intro"));
    }

    enterServices.addEventListener(
      "click",
      (event) => {
        event.stopPropagation();
        window.location.href = "/services";
      },
      { signal }
    );

    toggleCardsBtn.addEventListener(
      "click",
      (event) => {
        event.stopPropagation();
        cardsVisible = !cardsVisible;

        const displayValue = cardsVisible ? "" : "none";

        noteCard.style.display = displayValue;
        aboutCard.style.display = displayValue;
        blogCard.style.display = displayValue;
        menuCard.style.display = displayValue;

        if (cardsVisible) {
          keepAllCardsInBounds();
        }
      },
      { signal }
    );

    function randomBetween(min, max) {
      return Math.random() * (max - min) + min;
    }

    function shuffleArray(values) {
      const shuffled = [...values];

      for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
      }

      return shuffled;
    }

    function resetReorderIcon() {
      reorderIcon.classList.remove("is-dots");
      reorderDots.forEach((dot) => {
        dot.style.removeProperty("--dot-origin-y");
        dot.style.removeProperty("--dot-x");
        dot.style.removeProperty("--dot-y");
      });
    }

    function scatterReorderDots() {
      const iconRect = reorderIcon.getBoundingClientRect();
      const referenceDotRect = reorderDots[0].getBoundingClientRect();
      const maxY = Math.max(0, (iconRect.height - referenceDotRect.height) / 2 - 0.5);
      const laneSpread = maxY * 0.8;
      const laneOffsets = [-laneSpread, 0, laneSpread];
      const slotReach = Math.max(0, (iconRect.width - referenceDotRect.width) / 2 - 0.5);
      const horizontalSlots = shuffleArray([-slotReach, 0, slotReach]);

      reorderDots.forEach((dot, index) => {
        const laneCenterY = laneOffsets[index] ?? 0;
        const laneTravel = Math.max(0.45, maxY * 0.08);
        const x = horizontalSlots[index] ?? 0;
        const y = randomBetween(laneCenterY - laneTravel, laneCenterY + laneTravel);

        dot.style.setProperty("--dot-origin-y", `${laneCenterY}px`);
        dot.style.setProperty("--dot-x", `${x}px`);
        dot.style.setProperty("--dot-y", `${y}px`);
      });

      reorderIcon.classList.add("is-dots");
    }

    reorderCardsBtn.addEventListener(
      "click",
      (event) => {
        event.stopPropagation();
        reorderIconPressCount = (reorderIconPressCount + 1) % 3;

        if (reorderIconPressCount === 0) {
          resetReorderIcon();
        } else {
          scatterReorderDots();
        }

        cardOrderState = (cardOrderState + 1) % 4;
        applyCardOrderLayout();
      },
      { signal }
    );

    window.addEventListener(
      "load",
      () => {
        keepAllCardsInBounds();
      },
      { signal }
    );

    window.addEventListener(
      "resize",
      () => {
        keepAllCardsInBounds();
      },
      { signal }
    );

    keepAllCardsInBounds();

    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => {
      setAreHeroCardsVisible(true);
    }, HERO_CARDS_REVEAL_DELAY_MS);

    return () => {
      window.clearTimeout(revealTimer);
    };
  }, []);

  useEffect(() => {
    const hero = document.getElementById("hero");

    if (!hero) return;

    window.requestAnimationFrame(() => {
      ["noteCard", "aboutCard", "blogCard", "menuCard", "controlBar"].forEach((id) => {
        keepCardInBounds(hero, document.getElementById(id));
      });
    });
  }, [
    contactLanguage.language,
    aboutLanguage.language,
    menuLanguage.language,
    blogLanguage.language,
    isAboutExpanded,
  ]);

  return (
    <section className="hero theme-0 is-arabic" id="hero" lang="ar" dir="rtl">
      <PremiumIntroCta morphDelayMs={HERO_CARDS_REVEAL_DELAY_MS} />

      <SiteLogo />
      <button
        className="nav-arrow arrow-top"
        data-direction="top"
        aria-label={defaultContent.arrows.previous}
      ></button>
      <button
        className="nav-arrow arrow-right"
        data-direction="right"
        aria-label={defaultContent.arrows.next}
      ></button>
      <button
        className="nav-arrow arrow-bottom"
        data-direction="bottom"
        aria-label={defaultContent.arrows.next}
      ></button>
      <button
        className="nav-arrow arrow-left"
        data-direction="left"
        aria-label={defaultContent.arrows.previous}
      ></button>

      <div className="note-card" id="noteCard" style={heroCardsRevealStyle}>
        <div className="note-header" id="noteHeader">
          <div className="note-header-left">
            <span className="note-dot"></span>
            <span className="note-title" id="noteTitle" lang={contactLanguage.language}>
              {contactContent.title}
            </span>
          </div>

          <button
            className="lang-toggle"
            id="langToggle"
            lang="en"
            type="button"
            onClick={contactLanguage.toggleLanguage}
          >
            {contactLanguage.isArabic ? "EN" : "AR"}
          </button>
        </div>

        <div
          className={`note-body${contactLanguage.isArabic ? " rtl" : ""}`}
          id="noteBody"
          lang={contactLanguage.language}
          dir={contactLanguage.direction}
        >
          <p>
            <a
              className="note-link"
              href="https://wa.me/966555364848"
              target="_blank"
              lang={contactLanguage.language}
              dir={contactLanguage.direction}
            >
              {contactContent.phone}
            </a>
          </p>

          <p>
            <a
              className="note-link"
              href="mailto:info@craftksa.com"
              lang={contactLanguage.language}
              dir={contactLanguage.direction}
            >
              {contactContent.email}
            </a>
          </p>

          <br />

          <p>
            <a
              className="note-link"
              href="https://craftksa.com"
              target="_blank"
              lang={contactLanguage.language}
              dir={contactLanguage.direction}
            >
              {contactContent.website}
            </a>
          </p>

          <br />

          <div className="note-socials">
            <a href="https://www.linkedin.com/company/craftksa/" target="_blank" lang="en">
              in
            </a>
            <a href="https://www.instagram.com/craftksa_/" target="_blank" lang="en">
              ig
            </a>
          </div>
        </div>
      </div>

      <div
        className={`note-card about-card${isAboutExpanded ? " is-expanded" : ""}`}
        id="aboutCard"
        style={heroCardsRevealStyle}
      >
        <div className="note-header" id="aboutHeader">
          <div className="note-header-left">
            <span className="note-dot"></span>
            <span className="note-title" id="aboutTitle" lang={aboutLanguage.language}>
              {aboutContent.title}
            </span>
          </div>

          <button
            className="lang-toggle"
            id="aboutLangToggle"
            lang="en"
            type="button"
            onClick={aboutLanguage.toggleLanguage}
          >
            {aboutLanguage.isArabic ? "EN" : "AR"}
          </button>
        </div>

        <div className="about-inner">
          <div
            className={`note-body ${isAboutExpanded ? "expanded" : "collapsed"}${
              aboutLanguage.isArabic ? " rtl" : ""
            }`}
            id="aboutBody"
            lang={aboutLanguage.language}
            dir={aboutLanguage.direction}
          >
            <p id="aboutHeading" lang={aboutLanguage.language} dir={aboutLanguage.direction}>
              {aboutContent.heading}
            </p>

            <br />

            <p id="aboutText" lang={aboutLanguage.language} dir={aboutLanguage.direction}>
              {aboutContent.body}
            </p>
          </div>

          <a
            href="#"
            className="note-link about-more"
            id="aboutMore"
            lang={aboutLanguage.language}
            onClick={(event) => {
              event.preventDefault();
              setIsAboutExpanded((current) => !current);
            }}
          >
            {isAboutExpanded ? aboutContent.less : aboutContent.more}
          </a>
        </div>
      </div>

      <div className="menu-card" id="menuCard" style={heroCardsRevealStyle}>
        <div className="menu-header" id="menuHeader">
          <div className="menu-header-left">
            <span className="menu-dot"></span>
            <span className="menu-title" lang={menuLanguage.language}>
              {menuContent.title}
            </span>
          </div>

          <button
            className="lang-toggle"
            id="menuLangToggle"
            lang="en"
            type="button"
            onClick={menuLanguage.toggleLanguage}
          >
            {menuLanguage.isArabic ? "EN" : "AR"}
          </button>
        </div>

        <div
          className={`menu-links${menuLanguage.isArabic ? " rtl" : ""}`}
          id="menuLinks"
          lang={menuLanguage.language}
          dir={menuLanguage.direction}
        >
          {menuLinks.map((link) => (
            <a href={link.href} key={`${link.href}-${link.label}`}>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="note-card blog-card" id="blogCard" style={heroCardsRevealStyle}>
        <div className="note-header" id="blogHeader">
          <div className="note-header-left">
            <span className="note-dot"></span>
            <span className="note-title" id="blogTitle" lang={blogLanguage.language}>
              {blogContent.title}
            </span>
          </div>

          <button
            className="lang-toggle"
            id="blogLangToggle"
            lang="en"
            type="button"
            onClick={blogLanguage.toggleLanguage}
          >
            {blogLanguage.isArabic ? "EN" : "AR"}
          </button>
        </div>

        <div className="blog-inner">
          <div
            className={`note-body blog-body collapsed${blogPreview.direction === "rtl" ? " rtl" : ""}`}
            id="blogBody"
            lang={blogPreview.language}
            dir={blogPreview.direction}
          >
            <Link
              href={blogPreview.href}
              className="blog-post-link note-link"
              id="blogPostLink"
              lang={blogPreview.language}
              dir={blogPreview.direction}
            >
              {blogPreview.date ? (
                <span className="blog-post-date" id="blogPostDate" lang="en">
                  {blogPreview.date}
                </span>
              ) : null}
              <span className="blog-post-title" id="blogPostTitle" lang={blogPreview.language}>
                {blogPreview.title}
              </span>
              <p
                className="blog-post-excerpt"
                id="blogPostExcerpt"
                lang={blogPreview.language}
                dir={blogPreview.direction}
              >
                {blogPreview.excerpt}
              </p>
            </Link>
          </div>
        </div>
      </div>

      <div className="control-bar" id="controlBar" style={heroCardsRevealStyle}>
        <div className="control-bar-header" id="controlBarHeader">
          <button className="control-enter" id="enterServices" lang="ar">
            {defaultContent.controls.enter}
          </button>

          <div className="control-actions">
            <button
              className="control-icon-btn"
              id="reorderCardsBtn"
              aria-label={defaultContent.controls.reorderCards}
            >
              <span className="icon-lines" aria-hidden="true">
                <span className="icon-line"></span>
                <span className="icon-line"></span>
                <span className="icon-line"></span>
                <span className="icon-dot"></span>
                <span className="icon-dot"></span>
                <span className="icon-dot"></span>
              </span>
            </button>

            <button
              className="control-icon-btn"
              id="toggleCardsBtn"
              aria-label={defaultContent.controls.toggleCards}
            >
              <span className="icon-expand" aria-hidden="true">
                <span className="expand-corner top-left"></span>
                <span className="expand-corner top-right"></span>
                <span className="expand-corner bottom-left"></span>
                <span className="expand-corner bottom-right"></span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


