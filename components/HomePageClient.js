"use client";

import { useEffect, useState } from "react";
import PremiumIntroCta from "./PremiumIntroCta";
import SiteLogo from "./SiteLogo";

const HERO_CARDS_REVEAL_DELAY_MS = 3000;

export default function HomePageClient() {
  const [areHeroCardsVisible, setAreHeroCardsVisible] = useState(false);

  const heroCardsRevealStyle = {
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
  };

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const hero = document.getElementById("hero");
    const arrows = document.querySelectorAll(".nav-arrow");
    const noteCard = document.getElementById("noteCard");
    const noteHeader = document.getElementById("noteHeader");
    const aboutCard = document.getElementById("aboutCard");
    const aboutHeader = document.getElementById("aboutHeader");
    const blogCard = document.getElementById("blogCard");
    const blogHeader = document.getElementById("blogHeader");
    const menuCard = document.getElementById("menuCard");
    const menuHeader = document.getElementById("menuHeader");
    const controlBar = document.getElementById("controlBar");
    const controlBarHeader = document.getElementById("controlBarHeader");
    const noteTitle = document.getElementById("noteTitle");
    const noteBody = document.getElementById("noteBody");
    const langToggle = document.getElementById("langToggle");
    const aboutTitle = document.getElementById("aboutTitle");
    const aboutBody = document.getElementById("aboutBody");
    const aboutHeading = document.getElementById("aboutHeading");
    const aboutText = document.getElementById("aboutText");
    const aboutLangToggle = document.getElementById("aboutLangToggle");
    const aboutMoreBtn = document.getElementById("aboutMore");
    const blogTitle = document.getElementById("blogTitle");
    const blogLangToggle = document.getElementById("blogLangToggle");
    const blogBody = document.getElementById("blogBody");
    const blogPostTitle = document.getElementById("blogPostTitle");
    const blogPostExcerpt = document.getElementById("blogPostExcerpt");
    const menuLinks = document.getElementById("menuLinks");
    const menuLangToggle = document.getElementById("menuLangToggle");
    const enterServices = document.getElementById("enterServices");
    const reorderCardsBtn = document.getElementById("reorderCardsBtn");
    const toggleCardsBtn = document.getElementById("toggleCardsBtn");
    const reorderIcon = reorderCardsBtn?.querySelector(".icon-lines");
    const reorderDots = reorderIcon?.querySelectorAll(".icon-dot") || [];

    if (
      !hero ||
      !noteCard ||
      !noteHeader ||
      !aboutCard ||
      !aboutHeader ||
      !blogCard ||
      !blogHeader ||
      !menuCard ||
      !menuHeader ||
      !controlBar ||
      !controlBarHeader ||
      !noteTitle ||
      !noteBody ||
      !langToggle ||
      !aboutTitle ||
      !aboutBody ||
      !aboutHeading ||
      !aboutText ||
      !aboutLangToggle ||
      !aboutMoreBtn ||
      !blogTitle ||
      !blogLangToggle ||
      !blogBody ||
      !blogPostTitle ||
      !blogPostExcerpt ||
      !menuLinks ||
      !menuLangToggle ||
      !enterServices ||
      !reorderCardsBtn ||
      !toggleCardsBtn ||
      !reorderIcon
    ) {
      return () => controller.abort();
    }

    const themes = ["theme-0", "theme-1", "theme-2", "theme-3", "theme-4", "theme-5"];
    let currentTheme = 0;
    let isDraggingCard = false;
    let isTouchInsideCardBody = false;
    let isTouchInsideOverlay = false;
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    let isArabic = false;
    let isAboutArabic = false;
    let isAboutExpanded = false;
    let isBlogArabic = false;
    let isMenuArabic = false;
    let cardsVisible = true;
    let cardOrderState = 0;
    let reorderIconPressCount = 0;

    function updateTheme() {
      hero.className = `hero ${themes[currentTheme]}`;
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
          const direction = arrow.dataset.direction;

          if (direction === "right" || direction === "bottom") {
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

    function getHeroBounds() {
      return hero.getBoundingClientRect();
    }

    function setCardPosition(card, left, top) {
      if (!card || card.offsetParent === null) return;

      const heroRect = getHeroBounds();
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

    function keepCardInBounds(card) {
      if (!card || card.offsetParent === null) return;

      const heroRect = getHeroBounds();
      const cardRect = card.getBoundingClientRect();
      const currentLeft = cardRect.left - heroRect.left;
      const currentTop = cardRect.top - heroRect.top;

      setCardPosition(card, currentLeft, currentTop);
    }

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

        setCardPosition(card, clientX - offsetX, clientY - offsetY);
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

    enableDrag(noteCard, noteHeader);
    enableDrag(aboutCard, aboutHeader);
    enableDrag(blogCard, blogHeader);

    const scrollableCardAreas = [noteBody, aboutBody, blogBody, menuLinks];

    scrollableCardAreas.forEach((area) => {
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

    langToggle.addEventListener(
      "click",
      () => {
        isArabic = !isArabic;

        const phoneLink = noteBody.querySelector('a[href^="https://wa.me/"]');
        const emailLink = noteBody.querySelector('a[href^="mailto:"]');
        const websiteLink = noteBody.querySelector('a[href^="https://craftksa.com"]');

        if (!phoneLink || !emailLink || !websiteLink) return;

        if (isArabic) {
          noteTitle.textContent = "تواصل";
          phoneLink.textContent = "راسلنا واتساب";
          emailLink.textContent = "راسلنا بالبريد";
          websiteLink.textContent = "زوروا موقعنا";
          langToggle.textContent = "EN";
          noteBody.classList.add("rtl");
        } else {
          noteTitle.textContent = "Contact";
          phoneLink.textContent = "+966 55 536 4848";
          emailLink.textContent = "info@craftksa.com";
          websiteLink.textContent = "craftksa.com";
          langToggle.textContent = "AR";
          noteBody.classList.remove("rtl");
        }

        requestAnimationFrame(() => {
          keepCardInBounds(noteCard);
        });
      },
      { signal }
    );

    function updateAboutToggleLabel() {
      aboutMoreBtn.textContent = isAboutArabic
        ? isAboutExpanded
          ? "أقل"
          : "المزيد"
        : isAboutExpanded
          ? "Less"
          : "More";
    }

    function syncAboutExpansion() {
      aboutBody.classList.toggle("expanded", isAboutExpanded);
      aboutBody.classList.toggle("collapsed", !isAboutExpanded);
      updateAboutToggleLabel();

      requestAnimationFrame(() => {
        keepCardInBounds(aboutCard);
      });
    }

    syncAboutExpansion();

    aboutLangToggle.addEventListener(
      "click",
      () => {
        isAboutArabic = !isAboutArabic;

        if (isAboutArabic) {
          aboutTitle.textContent = "من نحن";
          aboutHeading.textContent = "نقود كل مشروع بإشراف منظم ورؤية واضحة وهادفة";
          aboutText.textContent =
            "تأسست كرافت لتقديم قيادة منضبطة للمشاريع ترتكز على النزاهة والوضوح ودقة التنسيق. نركز على فهم أهداف العميل وضمان إدارة كل متطلب ومواصفة وقرار بدقة واحترافية.";
          aboutLangToggle.textContent = "EN";
          aboutBody.classList.add("rtl");
        } else {
          aboutTitle.textContent = "About Us";
          aboutHeading.textContent =
            "Guiding every project with structured oversight and a clear, purposeful vision";
          aboutText.textContent =
            "Craft was established to provide owners with disciplined project leadership grounded in integrity, clarity, and precise coordination. We focus on understanding the client’s goals and ensuring that every requirement, specification, and decision is managed with accuracy and professionalism.";
          aboutLangToggle.textContent = "AR";
          aboutBody.classList.remove("rtl");
        }

        updateAboutToggleLabel();
      },
      { signal }
    );

    aboutMoreBtn.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        isAboutExpanded = !isAboutExpanded;
        syncAboutExpansion();
      },
      { signal }
    );

    blogLangToggle.addEventListener(
      "click",
      () => {
        isBlogArabic = !isBlogArabic;

        if (isBlogArabic) {
          blogTitle.textContent = "المدونة";
          blogPostTitle.textContent = "عنوان مقال تجريبي";
          blogPostExcerpt.textContent =
            "سيظهر هنا لاحقًا وصف قصير لمقال من سطرين داخل كارد المدونة.";
          blogLangToggle.textContent = "EN";
          blogBody.classList.add("rtl");
        } else {
          blogTitle.textContent = "Blog";
          blogPostTitle.textContent = "Sample article title";
          blogPostExcerpt.textContent =
            "Sample excerpt text for a future blog article will appear here.";
          blogLangToggle.textContent = "AR";
          blogBody.classList.remove("rtl");
        }

        requestAnimationFrame(() => {
          keepCardInBounds(blogCard);
        });
      },
      { signal }
    );

    function pruneMenuLinks() {
      const links = menuLinks.querySelectorAll("a");

      if (links.length >= 5) {
        links[2].remove();
        links[links.length - 1].remove();
      }
    }

    function syncBlogMenuLink() {
      const links = menuLinks.querySelectorAll("a");
      const blogLabel = isMenuArabic ? "المدونة" : "Blog";
      const existingBlogLink = Array.from(links).find(
        (link) => link.textContent.trim() === blogLabel
      );

      if (existingBlogLink) return;

      const blogLink = document.createElement("a");
      blogLink.href = "#";
      blogLink.textContent = blogLabel;

      if (links.length > 1) {
        menuLinks.insertBefore(blogLink, links[1]);
        return;
      }

      menuLinks.appendChild(blogLink);
    }

    function applyMenuNavigationLinks() {
      const links = menuLinks.querySelectorAll("a");
      const orderedHrefs = [
        "/",
        "#",
        "/services",
        "/projects",
      ];

      orderedHrefs.forEach((href, index) => {
        if (!links[index]) return;
        links[index].href = href;
      });
    }

    function normalizeMenuLabels() {
      const links = menuLinks.querySelectorAll("a");

      if (isMenuArabic) {
        const arabicLabels = [
          "الرئيسية",
          "المدونة",
          "الخدمات",
          "المشاريع",
        ];

        arabicLabels.forEach((label, index) => {
          if (!links[index]) return;
          links[index].textContent = label;
        });

        return;
      }

      const englishLabels = [
        "Home",
        "Blog",
        "Services",
        "Projects",
      ];

      englishLabels.forEach((label, index) => {
        if (!links[index]) return;
        links[index].textContent = label;
      });
    }

    function ensurePrimaryMenuCount() {
      const links = menuLinks.querySelectorAll("a");

      if (links.length >= 4) return;

      const missingCount = 4 - links.length;
      for (let index = 0; index < missingCount; index += 1) {
        const extraLink = document.createElement("a");
        extraLink.href = "#";
        extraLink.textContent = "";
        menuLinks.appendChild(extraLink);
      }
    }

    pruneMenuLinks();
    ensurePrimaryMenuCount();
    applyMenuNavigationLinks();
    normalizeMenuLabels();

    menuLangToggle.addEventListener(
      "click",
      () => {
        isMenuArabic = !isMenuArabic;

        if (isMenuArabic) {
          menuLinks.innerHTML = `
            <a href="#">الرئيسية</a>
            <a href="#">من نحن</a>
            <a href="#">الخدمات</a>
            <a href="#">المشاريع</a>
            <a href="#">تواصل</a>
          `;
          menuLangToggle.textContent = "EN";
          menuLinks.classList.add("rtl");
        } else {
          menuLinks.innerHTML = `
            <a href="/">Home</a>
            <a href="#">About</a>
            <a href="/services">Services</a>
            <a href="/projects">Projects</a>
            <a href="#">Contact Us</a>
          `;
          menuLangToggle.textContent = "AR";
          menuLinks.classList.remove("rtl");
        }

        syncBlogMenuLink();
        pruneMenuLinks();
        ensurePrimaryMenuCount();
        applyMenuNavigationLinks();
        normalizeMenuLabels();

        requestAnimationFrame(() => {
          keepCardInBounds(menuCard);
        });
      },
      { signal }
    );

    enableDrag(menuCard, menuHeader);

    const draggableCards = [noteCard, aboutCard, blogCard, menuCard, controlBar];

    enableDrag(controlBar, controlBarHeader);

    function isMobileViewport() {
      return window.innerWidth <= 768;
    }

    function applyCardOrderLayout() {
      if (isMobileViewport()) {
        const heroRect = getHeroBounds();
        const topRowTop = heroRect.height * 0.1;
        const middleTop = heroRect.height * 0.2;
        const lowerTop = heroRect.height * 0.48;
        const sideMargin = Math.max(12, heroRect.width * 0.04);
        const cardRects = new Map(
          [noteCard, aboutCard, blogCard, menuCard].map((card) => [
            card,
            card.getBoundingClientRect(),
          ])
        );
        const mobileSlots = [
          { left: sideMargin, top: topRowTop },
          {
            left: Math.max(0, (heroRect.width - cardRects.get(aboutCard).width) / 2),
            top: middleTop,
          },
          {
            left: Math.max(0, (heroRect.width - cardRects.get(blogCard).width) / 2),
            top: lowerTop,
          },
          {
            left: Math.max(0, heroRect.width - cardRects.get(menuCard).width - sideMargin),
            top: topRowTop,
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
          setCardPosition(card, left, top);
        });

        keepCardInBounds(controlBar);
        return;
      }

      const desktopSlots = [
        { left: 56, top: 94 },
        { left: 324, top: 110 },
        { left: 324, top: 318 },
        { left: 592, top: 128 },
      ];
      const desktopCardOrders = [
        [noteCard, aboutCard, blogCard, menuCard],
        [menuCard, noteCard, aboutCard, blogCard],
        [blogCard, menuCard, noteCard, aboutCard],
        [aboutCard, blogCard, menuCard, noteCard],
      ];

      desktopCardOrders[cardOrderState].forEach((card, index) => {
        const { left, top } = desktopSlots[index];
        setCardPosition(card, left, top);
      });

      keepCardInBounds(controlBar);
    }

    function keepAllCardsInBounds() {
      draggableCards.forEach((card) => {
        keepCardInBounds(card);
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

  return (
    <section className="hero theme-0" id="hero">
      <PremiumIntroCta morphDelayMs={HERO_CARDS_REVEAL_DELAY_MS} />

      <SiteLogo />
      <button
        className="nav-arrow arrow-top"
        data-direction="top"
        aria-label="Previous section"
      ></button>
      <button
        className="nav-arrow arrow-right"
        data-direction="right"
        aria-label="Next section"
      ></button>
      <button
        className="nav-arrow arrow-bottom"
        data-direction="bottom"
        aria-label="Next section"
      ></button>
      <button
        className="nav-arrow arrow-left"
        data-direction="left"
        aria-label="Previous section"
      ></button>

      <div className="note-card" id="noteCard" style={heroCardsRevealStyle}>
        <div className="note-header" id="noteHeader">
          <div className="note-header-left">
            <span className="note-dot"></span>
            <span className="note-title" id="noteTitle">
              Contact
            </span>
          </div>

          <button className="lang-toggle" id="langToggle">
            AR
          </button>
        </div>

        <div className="note-body" id="noteBody">
          <p>
            <a className="note-link" href="https://wa.me/966555364848" target="_blank">
              +966 55 536 4848
            </a>
          </p>

          <p>
            <a className="note-link" href="mailto:info@craftksa.com">
              info@craftksa.com
            </a>
          </p>

          <br />

          <p>
            <a className="note-link" href="https://craftksa.com" target="_blank">
              craftksa.com
            </a>
          </p>

          <br />

          <div className="note-socials">
            <a href="https://www.linkedin.com/company/craftksa/" target="_blank">
              in
            </a>
            <a href="https://www.instagram.com/craftksa_/" target="_blank">
              ig
            </a>
          </div>
        </div>
      </div>

      <div className="note-card about-card" id="aboutCard" style={heroCardsRevealStyle}>
        <div className="note-header" id="aboutHeader">
          <div className="note-header-left">
            <span className="note-dot"></span>
            <span className="note-title" id="aboutTitle">
              About Us
            </span>
          </div>

          <button className="lang-toggle" id="aboutLangToggle">
            AR
          </button>
        </div>

        <div className="about-inner">
          <div className="note-body collapsed" id="aboutBody">
            <p id="aboutHeading">
              Guiding every project with structured oversight and a clear, purposeful
              vision
            </p>

            <br />

            <p id="aboutText">
              Craft was established to provide owners with disciplined project
              leadership grounded in integrity, clarity, and precise coordination. We
              focus on understanding the client&apos;s goals and ensuring that every
              requirement, specification, and decision is managed with accuracy and
              professionalism.
            </p>
          </div>

          <a href="#" className="note-link about-more" id="aboutMore">
            More
          </a>
        </div>
      </div>

      <div className="menu-card" id="menuCard" style={heroCardsRevealStyle}>
        <div className="menu-header" id="menuHeader">
          <div className="menu-header-left">
            <span className="menu-dot"></span>
            <span className="menu-title">Explore</span>
          </div>

          <button className="lang-toggle" id="menuLangToggle">
            AR
          </button>
        </div>

        <div className="menu-links" id="menuLinks">
          <a href="/">Home</a>
          <a href="#">Blog</a>
          <a href="/services">Services</a>
          <a href="/projects">Projects</a>
        </div>
      </div>

      <div
        className="note-card blog-card is-empty"
        id="blogCard"
        style={heroCardsRevealStyle}
      >
        <div className="note-header" id="blogHeader">
          <div className="note-header-left">
            <span className="note-dot"></span>
            <span className="note-title" id="blogTitle">
              Blog
            </span>
          </div>

          <button className="lang-toggle" id="blogLangToggle">
            AR
          </button>
        </div>

        <div className="blog-inner">
          <div className="note-body blog-body collapsed" id="blogBody">
            <a href="#" className="note-link blog-post-title" id="blogPostTitle">
              Sample article title
            </a>
            <p className="blog-post-excerpt" id="blogPostExcerpt">
              Sample excerpt text for a future blog article will appear here.
            </p>
          </div>
        </div>
      </div>

      <div className="control-bar" id="controlBar" style={heroCardsRevealStyle}>
        <div className="control-bar-header" id="controlBarHeader">
          <button className="control-enter" id="enterServices">
            Enter
          </button>

          <div className="control-actions">
            <button
              className="control-icon-btn"
              id="reorderCardsBtn"
              aria-label="Reorder cards"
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
              aria-label="Hide or show cards"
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
