"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getBlogEntries } from "../lib/blogEntries";
import { useComponentLanguage } from "./useComponentLanguage";
import PremiumIntroCta from "./PremiumIntroCta";
import SiteLogo from "./SiteLogo";
import { homeContent } from "../lib/siteTranslations";

const HERO_CARDS_REVEAL_DELAY_MS = 3000;

function CardToggleIcon() {
  return (
    <svg
      className="card-toggle-icon"
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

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

function clampValue(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getDistributedCardLayout(cards, heroRect, options = {}) {
  const {
    topPadding = 24,
    bottomPadding = 24,
    sidePaddingRatio = 0.18,
    maxSidePadding = 112,
    rowGapRatio = 0.2,
    minRowGap = 24,
    maxRowGap = 96,
  } = options;
  const cardRects = new Map(cards.map((card) => [card, card.getBoundingClientRect()]));
  const rows = [cards.slice(0, 2), cards.slice(2, 4)];
  const rowHeights = rows.map((row) =>
    row.reduce((largestHeight, card) => {
      const cardHeight = cardRects.get(card)?.height ?? 0;
      return Math.max(largestHeight, cardHeight);
    }, 0)
  );
  const totalCardsHeight = rowHeights.reduce((sum, height) => sum + height, 0);
  const availableVerticalSpace = Math.max(0, heroRect.height - totalCardsHeight);
  const rowGap = clampValue(
    availableVerticalSpace * rowGapRatio,
    minRowGap,
    Math.min(maxRowGap, availableVerticalSpace)
  );
  const preferredTop = (heroRect.height - totalCardsHeight - rowGap) / 2;
  const maxStartTop = Math.max(0, heroRect.height - totalCardsHeight - rowGap - bottomPadding);
  const startTop = clampValue(preferredTop, Math.min(topPadding, maxStartTop), maxStartTop);
  const positions = [];
  let currentTop = startTop;

  rows.forEach((row, rowIndex) => {
    const [leftCard, rightCard] = row;
    const leftRect = cardRects.get(leftCard);
    const rightRect = cardRects.get(rightCard);

    if (!leftRect || !rightRect) {
      return;
    }

    const freeHorizontalSpace = Math.max(0, heroRect.width - leftRect.width - rightRect.width);
    const sidePadding = clampValue(
      freeHorizontalSpace * sidePaddingRatio,
      0,
      Math.min(maxSidePadding, freeHorizontalSpace / 2)
    );

    positions.push({
      card: leftCard,
      left: sidePadding,
      top: currentTop + (rowHeights[rowIndex] - leftRect.height) / 2,
    });
    positions.push({
      card: rightCard,
      left: heroRect.width - rightRect.width - sidePadding,
      top: currentTop + (rowHeights[rowIndex] - rightRect.height) / 2,
    });

    currentTop += rowHeights[rowIndex] + rowGap;
  });

  return positions;
}

function getDesktopSpreadLayout(cards, heroRect, logoRect, topPadding, layoutVariant = 0) {
  const bottomPadding = 52;
  const cardRects = new Map(cards.map((card) => [card, card.getBoundingClientRect()]));
  const rows = [cards.slice(0, 2), cards.slice(2, 4)];
  const rowHeights = rows.map((row) =>
    row.reduce((largestHeight, card) => {
      const cardHeight = cardRects.get(card)?.height ?? 0;
      return Math.max(largestHeight, cardHeight);
    }, 0)
  );
  const totalCardsHeight = rowHeights.reduce((sum, height) => sum + height, 0);
  const logoRight =
    logoRect && logoRect.width > 0 ? Math.max(0, logoRect.right - heroRect.left) : 0;
  const logoBottom =
    logoRect && logoRect.height > 0 ? Math.max(0, logoRect.bottom - heroRect.top) : 0;
  const effectiveTopPadding = Math.max(topPadding, logoBottom + 24);
  const availableVerticalSpace = Math.max(
    0,
    heroRect.height - effectiveTopPadding - bottomPadding - totalCardsHeight
  );
  const rowGap = clampValue(availableVerticalSpace * 0.09, 20, Math.min(56, availableVerticalSpace));
  const horizontalGap = clampValue(heroRect.width * 0.08, 88, 164);
  const rightOuterMargin = 42;
  const layoutVariants = [
    { x: [-18, 24, 18, -14], rowY: [0, 8] },
    { x: [14, -16, -20, 18], rowY: [10, -6] },
    { x: [-10, 28, 12, -18], rowY: [14, 4] },
    { x: [20, -22, -8, 24], rowY: [6, 12] },
  ];
  const variant = layoutVariants[layoutVariant % layoutVariants.length] ?? layoutVariants[0];
  const positions = [];
  let currentTop = effectiveTopPadding;

  rows.forEach((row, rowIndex) => {
    const [leftCard, rightCard] = row;
    const leftRect = cardRects.get(leftCard);
    const rightRect = cardRects.get(rightCard);

    if (!leftRect || !rightRect) {
      return;
    }

    const leftBase = rowIndex === 0 ? heroRect.width * 0.17 : heroRect.width * 0.23;
    const rightBase = rowIndex === 0 ? heroRect.width * 0.59 : heroRect.width * 0.55;
    const leftMin = logoRight + 28;
    const leftMax = Math.max(
      leftMin,
      heroRect.width - leftRect.width - rightRect.width - horizontalGap - rightOuterMargin
    );
    const left = clampValue(leftBase + (variant.x[rowIndex * 2] ?? 0), leftMin, leftMax);
    const rightMin = left + leftRect.width + horizontalGap;
    const rightMax = Math.max(rightMin, heroRect.width - rightRect.width - rightOuterMargin);
    const right = clampValue(
      rightBase + (variant.x[rowIndex * 2 + 1] ?? 0),
      rightMin,
      rightMax
    );
    const rowTop = currentTop + (variant.rowY[rowIndex] ?? 0);

    positions.push({
      card: leftCard,
      left,
      top: rowTop + (rowHeights[rowIndex] - leftRect.height) / 2,
    });
    positions.push({
      card: rightCard,
      left: right,
      top: rowTop + (rowHeights[rowIndex] - rightRect.height) / 2,
    });

    currentTop += rowHeights[rowIndex] + rowGap;
  });

  return positions;
}

function getDockedControlBarPosition(heroRect, controlBarRect, isMobile) {
  const topMargin = isMobile ? 38 : 54;
  const sideMargin = isMobile ? 12 : clampValue(heroRect.width * 0.04, 20, 38);

  return {
    left: heroRect.width - controlBarRect.width - sideMargin,
    top: topMargin,
    topPadding: topMargin + controlBarRect.height + (isMobile ? 16 : 24),
  };
}

export default function HomePageClient() {
  const router = useRouter();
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
  const [openCards, setOpenCards] = useState({
    contact: false,
    about: false,
    menu: false,
    blog: false,
  });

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
    ["/blog", "/services", "/projects"].forEach((href) => {
      router.prefetch(href);
    });
  }, [router]);

  function toggleCard(cardKey) {
    setOpenCards((current) => ({
      ...current,
      [cardKey]: !current[cardKey],
    }));
  }

  function stopHeaderActionPropagation(event) {
    event.stopPropagation();
  }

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
    const logoFrame = document.querySelector(".logo-frame");
    const enterServices = document.getElementById("enterServices");
    const reorderCardsBtn = document.getElementById("reorderCardsBtn");
    const toggleCardsBtn = document.getElementById("toggleCardsBtn");
    const reorderIcon = reorderCardsBtn?.querySelector(".icon-lines");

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
    const mobileThemes = [
      "theme-0",
      "theme-1",
      "theme-2",
      "theme-3",
      "theme-4",
      "theme-5",
      "theme-6",
      "theme-7",
    ];
    const desktopThemes = [
      "theme-0",
      "theme-1",
      "theme-2",
      "theme-3",
      "theme-4",
      "theme-5",
      "theme-6",
      "theme-7",
      "theme-8",
    ];
    const availableThemes = shouldUseMobileThemeSet ? mobileThemes : desktopThemes;
    const themes = shuffleArray(availableThemes);
    let currentTheme = 0;
    let resizeFrameId = 0;
    let isDraggingCard = false;
    let isTouchInsideCardBody = false;
    let isTouchInsideOverlay = false;
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    let cardsVisible = true;
    let cardOrderState = 0;
    let hasSpreadCards = false;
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
      let dragFrameId = 0;
      let pendingClientX = 0;
      let pendingClientY = 0;
      let dragBounds = null;

      function createDragBounds() {
        const heroRect = hero.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();

        return {
          heroWidth: heroRect.width,
          heroHeight: heroRect.height,
          cardWidth: cardRect.width,
          cardHeight: cardRect.height,
        };
      }

      function clampDragPosition(left, top) {
        if (!dragBounds) {
          return { left, top };
        }

        return {
          left: clampValue(left, 0, Math.max(0, dragBounds.heroWidth - dragBounds.cardWidth)),
          top: clampValue(top, 0, Math.max(0, dragBounds.heroHeight - dragBounds.cardHeight)),
        };
      }

      function flushQueuedMove() {
        if (!dragFrameId) {
          return;
        }

        cancelAnimationFrame(dragFrameId);
        dragFrameId = 0;
        applyQueuedMove();
      }

      function applyQueuedMove() {
        dragFrameId = 0;

        if (!isPointerDown) {
          return;
        }

        const { left, top } = clampDragPosition(pendingClientX - offsetX, pendingClientY - offsetY);
        setCardPosition(hero, card, left, top);
      }

      function beginPointerDrag(clientX, clientY) {
        bringCardToFront(card);
        isPointerDown = true;
        hasDragged = false;
        startPointerX = clientX;
        startPointerY = clientY;
        offsetX = clientX - card.offsetLeft;
        offsetY = clientY - card.offsetTop;
        pendingClientX = clientX;
        pendingClientY = clientY;
        dragBounds = createDragBounds();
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

        pendingClientX = clientX;
        pendingClientY = clientY;

        if (dragFrameId) {
          return;
        }

        dragFrameId = requestAnimationFrame(applyQueuedMove);
      }

      function endPointerDrag() {
        if (!isPointerDown) return;

        flushQueuedMove();
        suppressClick = hasDragged;
        isPointerDown = false;
        hasDragged = false;
        isDraggingCard = false;
        dragBounds = null;
        card.style.removeProperty("transition");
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

    function dockControlBarForSpread() {
      const heroRect = hero.getBoundingClientRect();
      const controlBarRect = controlBar.getBoundingClientRect();
      const mobileViewport = isMobileViewport();
      const { left, top, topPadding } = getDockedControlBarPosition(
        heroRect,
        controlBarRect,
        mobileViewport
      );

      controlBar.style.transition = [
        "left 520ms cubic-bezier(0.22, 1, 0.36, 1)",
        "top 520ms cubic-bezier(0.22, 1, 0.36, 1)",
        "box-shadow 260ms ease",
      ].join(", ");
      controlBar.style.boxShadow = mobileViewport
        ? "0 10px 26px rgba(0, 0, 0, 0.18)"
        : "0 12px 28px rgba(0, 0, 0, 0.18)";
      setCardPosition(hero, controlBar, left, top);
      bringCardToFront(controlBar);

      return topPadding;
    }

    function applyCardOrderLayout() {
      const cardOrders = [
        [noteCard, aboutCard, blogCard, menuCard],
        [menuCard, noteCard, aboutCard, blogCard],
        [blogCard, menuCard, noteCard, aboutCard],
        [aboutCard, blogCard, menuCard, noteCard],
      ];
      const orderedCards = cardOrders[cardOrderState];

      if (isMobileViewport()) {
        const heroRect = hero.getBoundingClientRect();
        const topPadding = dockControlBarForSpread();
        const mobileLayout = getDistributedCardLayout(orderedCards, heroRect, {
          topPadding,
          bottomPadding: 28,
          sidePaddingRatio: 0.1,
          maxSidePadding: 24,
          rowGapRatio: 0.16,
          minRowGap: 24,
          maxRowGap: 58,
        });

        mobileLayout.forEach(({ card, left, top }) => {
          setCardPosition(hero, card, left, top);
        });

        applyCardStackOrder();
        return;
      }

      const heroRect = hero.getBoundingClientRect();
      const topPadding = dockControlBarForSpread();
      const desktopLayout = getDesktopSpreadLayout(
        orderedCards,
        heroRect,
        logoFrame?.getBoundingClientRect() ?? null,
        topPadding,
        cardOrderState
      );

      desktopLayout.forEach(({ card, left, top }) => {
        setCardPosition(hero, card, left, top);
      });

      applyCardStackOrder();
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
        router.push("/services");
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
          if (hasSpreadCards || isMobileViewport()) {
            applyCardOrderLayout();
            return;
          }

          keepAllCardsInBounds();
        }
      },
      { signal }
    );

    function shuffleArray(values) {
      const shuffled = [...values];

      for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
      }

      return shuffled;
    }

    reorderCardsBtn.addEventListener(
      "click",
      (event) => {
        event.stopPropagation();
        hasSpreadCards = true;
        cardOrderState = (cardOrderState + 1) % 4;
        applyCardOrderLayout();
      },
      { signal }
    );

    window.addEventListener(
      "load",
      () => {
        if (isMobileViewport()) {
          applyCardOrderLayout();
          return;
        }

        keepAllCardsInBounds();
      },
      { signal }
    );

    window.addEventListener(
      "resize",
      () => {
        if (resizeFrameId) {
          return;
        }

        resizeFrameId = window.requestAnimationFrame(() => {
          resizeFrameId = 0;

          if (hasSpreadCards || isMobileViewport()) {
            applyCardOrderLayout();
            return;
          }

          keepAllCardsInBounds();
        });
      },
      { signal }
    );

    if (isMobileViewport()) {
      applyCardOrderLayout();
    } else {
      keepAllCardsInBounds();
    }

    return () => {
      if (resizeFrameId) {
        window.cancelAnimationFrame(resizeFrameId);
      }
      controller.abort();
    };
  }, [router]);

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
    openCards.contact,
    openCards.about,
    openCards.menu,
    openCards.blog,
  ]);

  return (
    <section className="hero theme-0 is-arabic" id="hero" lang="ar" dir="rtl">
      <PremiumIntroCta morphDelayMs={HERO_CARDS_REVEAL_DELAY_MS} />

      <SiteLogo />
      <button
        className={`nav-arrow arrow-top${areHeroCardsVisible ? " is-attention" : ""}`}
        data-direction="top"
        aria-label={defaultContent.arrows.previous}
      ></button>
      <button
        className={`nav-arrow arrow-right${areHeroCardsVisible ? " is-attention" : ""}`}
        data-direction="right"
        aria-label={defaultContent.arrows.next}
      ></button>
      <button
        className={`nav-arrow arrow-bottom${areHeroCardsVisible ? " is-attention" : ""}`}
        data-direction="bottom"
        aria-label={defaultContent.arrows.next}
      ></button>
      <button
        className={`nav-arrow arrow-left${areHeroCardsVisible ? " is-attention" : ""}`}
        data-direction="left"
        aria-label={defaultContent.arrows.previous}
      ></button>

      <div
        className={`note-card${openCards.contact ? "" : " is-collapsed"}`}
        id="noteCard"
        style={heroCardsRevealStyle}
      >
        <div className="note-header" id="noteHeader">
          <div className="note-header-left">
            <span className="note-dot"></span>
            <span className="note-title" id="noteTitle" lang={contactLanguage.language}>
              {contactContent.title}
            </span>
          </div>

          <div className="card-header-actions">
            <button
              type="button"
              className="card-toggle-btn"
              aria-expanded={openCards.contact}
              aria-label={contactLanguage.isArabic ? "فتح البطاقة" : "Expand card"}
              onMouseDown={stopHeaderActionPropagation}
              onTouchStart={stopHeaderActionPropagation}
              onClick={(event) => {
                event.stopPropagation();
                toggleCard("contact");
              }}
            >
              <CardToggleIcon />
            </button>
            <button
              className="lang-toggle"
              id="langToggle"
              lang="en"
              type="button"
              onMouseDown={stopHeaderActionPropagation}
              onTouchStart={stopHeaderActionPropagation}
              onClick={contactLanguage.toggleLanguage}
            >
              {contactLanguage.isArabic ? "EN" : "AR"}
            </button>
          </div>
        </div>

        <div className="card-content-shell">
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
      </div>

      <div
        className={`note-card about-card${isAboutExpanded ? " is-expanded" : ""}${
          openCards.about ? "" : " is-collapsed"
        }`}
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

          <div className="card-header-actions">
            <button
              type="button"
              className="card-toggle-btn"
              aria-expanded={openCards.about}
              aria-label={aboutLanguage.isArabic ? "فتح البطاقة" : "Expand card"}
              onMouseDown={stopHeaderActionPropagation}
              onTouchStart={stopHeaderActionPropagation}
              onClick={(event) => {
                event.stopPropagation();
                toggleCard("about");
              }}
            >
              <CardToggleIcon />
            </button>
            <button
              className="lang-toggle"
              id="aboutLangToggle"
              lang="en"
              type="button"
              onMouseDown={stopHeaderActionPropagation}
              onTouchStart={stopHeaderActionPropagation}
              onClick={aboutLanguage.toggleLanguage}
            >
              {aboutLanguage.isArabic ? "EN" : "AR"}
            </button>
          </div>
        </div>

        <div className="card-content-shell">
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
      </div>

      <div
        className={`menu-card${openCards.menu ? "" : " is-collapsed"}`}
        id="menuCard"
        style={heroCardsRevealStyle}
      >
        <div className="menu-header" id="menuHeader">
          <div className="menu-header-left">
            <span className="menu-dot"></span>
            <span className="menu-title" lang={menuLanguage.language}>
              {menuContent.title}
            </span>
          </div>

          <div className="card-header-actions">
            <button
              type="button"
              className="card-toggle-btn"
              aria-expanded={openCards.menu}
              aria-label={menuLanguage.isArabic ? "فتح البطاقة" : "Expand card"}
              onMouseDown={stopHeaderActionPropagation}
              onTouchStart={stopHeaderActionPropagation}
              onClick={(event) => {
                event.stopPropagation();
                toggleCard("menu");
              }}
            >
              <CardToggleIcon />
            </button>
            <button
              className="lang-toggle"
              id="menuLangToggle"
              lang="en"
              type="button"
              onMouseDown={stopHeaderActionPropagation}
              onTouchStart={stopHeaderActionPropagation}
              onClick={menuLanguage.toggleLanguage}
            >
              {menuLanguage.isArabic ? "EN" : "AR"}
            </button>
          </div>
        </div>

        <div className="card-content-shell">
          <div
            className={`menu-links${menuLanguage.isArabic ? " rtl" : ""}`}
            id="menuLinks"
            lang={menuLanguage.language}
            dir={menuLanguage.direction}
          >
            {menuLinks.map((link) => (
              <Link href={link.href} prefetch key={`${link.href}-${link.label}`}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`note-card blog-card${openCards.blog ? "" : " is-collapsed"}`}
        id="blogCard"
        style={heroCardsRevealStyle}
      >
        <div className="note-header" id="blogHeader">
          <div className="note-header-left">
            <span className="note-dot"></span>
            <span className="note-title" id="blogTitle" lang={blogLanguage.language}>
              {blogContent.title}
            </span>
          </div>

          <div className="card-header-actions">
            <button
              type="button"
              className="card-toggle-btn"
              aria-expanded={openCards.blog}
              aria-label={blogLanguage.isArabic ? "فتح البطاقة" : "Expand card"}
              onMouseDown={stopHeaderActionPropagation}
              onTouchStart={stopHeaderActionPropagation}
              onClick={(event) => {
                event.stopPropagation();
                toggleCard("blog");
              }}
            >
              <CardToggleIcon />
            </button>
            <button
              className="lang-toggle"
              id="blogLangToggle"
              lang="en"
              type="button"
              onMouseDown={stopHeaderActionPropagation}
              onTouchStart={stopHeaderActionPropagation}
              onClick={blogLanguage.toggleLanguage}
            >
              {blogLanguage.isArabic ? "EN" : "AR"}
            </button>
          </div>
        </div>

        <div className="card-content-shell">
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
              <span
                className={`icon-lines${areHeroCardsVisible ? " is-attention" : ""}`}
                aria-hidden="true"
              >
                <span className="icon-line"></span>
                <span className="icon-line"></span>
                <span className="icon-line"></span>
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


