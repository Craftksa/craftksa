"use client";

import { useEffect } from "react";
import { useComponentLanguage } from "./useComponentLanguage";
import PageMenuCard from "./PageMenuCard";
import SiteLogo from "./SiteLogo";
import { setupFloatingPageMenu } from "./pageMenuBehavior";

const initialServicesContent = {
  en: {
    title: "Comprehensive Construction Management",
    description:
      "We oversee the full construction process on behalf of the owner, from initial planning to final handover.",
  },
  ar: {
    title: "الإدارة الشاملة للمشاريع الإنشائية",
    description: "نشرف على كامل عملية التنفيذ نيابة عن المالك، من التخطيط الأولي وحتى التسليم النهائي.",
  },
};

export default function ServicesPageClient() {
  const { language, isArabic, toggleLanguage, direction } = useComponentLanguage();
  const initialContent = initialServicesContent[language];
  const servicesUi = isArabic
    ? {
        previousService: "الخدمة السابقة",
        nextService: "الخدمة التالية",
        previousItem: "العنصر السابق",
        nextItem: "العنصر التالي",
        mediaPanel: "مرئيات إدارة التنفيذ",
        toggleMosaic: "تبديل توزيع شرائح الصور",
      }
    : {
        previousService: "Previous service",
        nextService: "Next service",
        previousItem: "Previous item",
        nextItem: "Next item",
        mediaPanel: "Construction management visuals",
        toggleMosaic: "Toggle image tiles layout",
      };

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const mosaic = document.getElementById("servicesMosaic");
    const servicesStage = document.querySelector(".services-stage");
    const prevServiceBtn = document.getElementById("prevServiceBtn");
    const nextServiceBtn = document.getElementById("nextServiceBtn");
    const servicesLangToggle = document.getElementById("servicesLangToggle");
    const servicesCopy = document.querySelector(".services-copy");
    const serviceTitle = document.getElementById("serviceTitle");
    const serviceContent = document.getElementById("serviceContent");

    if (
      !mosaic ||
      !servicesStage ||
      !prevServiceBtn ||
      !nextServiceBtn ||
      !servicesLangToggle ||
      !servicesCopy ||
      !serviceTitle ||
      !serviceContent
    ) {
      return () => controller.abort();
    }

    setupFloatingPageMenu({ signal });

    const columns = 2;
    const rows = 4;
    const fragment = document.createDocumentFragment();
    const servicePagesByLanguage = {
      en: [
        {
          image: "/assets/images/services01.jpg",
          title: "Comprehensive Construction Management",
          bodyType: "paragraph",
          description:
            "We oversee the full construction process on behalf of the owner, from initial planning to final handover.",
        },
        {
          image: "/assets/images/services02.jpg",
          title: "Construction Management",
          bodyType: "list",
          hideTitle: true,
          listColumns: 2,
          mobileColumns: 2,
          items: [
            {
              index: "01",
              title: "Pre-Construction Management",
              description:
                "Review documents, align budgets, support contractor selection, and set a controlled project start.",
            },
            {
              index: "02",
              title: "Construction Management",
              description:
                "Lead site coordination, quality control, cost tracking, and clear reporting.",
            },
            {
              index: "03",
              title: "Post-Construction Oversight",
              description:
                "Supervise inspections, testing, commissioning, and final documentation.",
            },
            {
              index: "04",
              title: "Project Close-Out & Owner Handover",
              description:
                "Finalize close-out items, complete the package, and deliver a smooth handover.",
            },
          ],
        },
        {
          image: "/assets/images/services03.jpg",
          title: "Construction Management",
          bodyType: "list",
          hideTitle: true,
          listColumns: 3,
          mobileColumns: 2,
          items: [
            {
              index: "01",
              title: "Understanding the Client's Vision",
              description:
                "We begin by understanding the owner's goals, priorities, and desired project outcome.",
            },
            {
              index: "02",
              title: "Preparing the Project for Execution",
              description:
                "We review technical documents, identify gaps, and prepare schedules, scopes, and quality standards.",
            },
            {
              index: "03",
              title: "Coordinating All Project Parties",
              description:
                "We manage communication between designers, contractors, and suppliers to keep everyone aligned.",
            },
            {
              index: "04",
              title: "Daily Site Management & Quality Control",
              description:
                "We monitor site progress, solve issues quickly, and ensure the work matches approved standards.",
            },
            {
              index: "05",
              title: "Reporting & Transparency",
              description:
                "We provide progress reports, updates, and documentation that keep the owner informed at every stage.",
            },
            {
              index: "06",
              title: "Finalizing, Closing, and Handover",
              description:
                "We oversee final inspections, complete the close-out file, and guide a smooth handover.",
            },
          ],
        },
      ],
      ar: [
        {
          image: "/assets/images/services01.jpg",
          title: "الإدارة الشاملة للمشاريع الإنشائية",
          bodyType: "paragraph",
          description:
            "نشرف على كامل عملية التنفيذ نيابة عن المالك، من التخطيط الأولي وحتى التسليم النهائي.",
        },
        {
          image: "/assets/images/services02.jpg",
          title: "إدارة التنفيذ",
          bodyType: "list",
          hideTitle: true,
          listColumns: 2,
          mobileColumns: 2,
          items: [
            {
              index: "01",
              title: "إدارة ما قبل التنفيذ",
              description:
                "نراجع المستندات، ونضبط الميزانيات، وندعم اختيار المقاولين، ونضع بداية منظمة للمشروع.",
            },
            {
              index: "02",
              title: "إدارة التنفيذ",
              description:
                "نقود تنسيق الموقع، وضبط الجودة، ومتابعة التكلفة، والتقارير الواضحة.",
            },
            {
              index: "03",
              title: "الإشراف بعد التنفيذ",
              description:
                "نتابع الفحوصات، والاختبارات، والتشغيل، والتوثيق النهائي.",
            },
            {
              index: "04",
              title: "إقفال المشروع وتسليم المالك",
              description:
                "ننهي الملاحظات، ونستكمل ملف الإقفال، ونضمن تسليمًا سلسًا.",
            },
          ],
        },
        {
          image: "/assets/images/services03.jpg",
          title: "إدارة التنفيذ",
          bodyType: "list",
          hideTitle: true,
          listColumns: 3,
          mobileColumns: 2,
          items: [
            {
              index: "01",
              title: "فهم رؤية العميل",
              description:
                "نبدأ بفهم أهداف المالك وأولوياته والنتيجة المطلوبة للمشروع.",
            },
            {
              index: "02",
              title: "تهيئة المشروع للتنفيذ",
              description:
                "نراجع المستندات الفنية، ونحدد الفجوات، ونجهز الجداول والنطاق ومعايير الجودة.",
            },
            {
              index: "03",
              title: "تنسيق جميع أطراف المشروع",
              description:
                "ندير التواصل بين المصممين والمقاولين والموردين لضمان توافق الجميع.",
            },
            {
              index: "04",
              title: "إدارة الموقع وضبط الجودة",
              description:
                "نراقب تقدم الموقع، ونعالج التحديات سريعًا، ونتأكد من جودة التنفيذ.",
            },
            {
              index: "05",
              title: "التقارير والشفافية",
              description:
                "نقدم تقارير وتحديثات وتوثيقًا يُبقي المالك على اطلاع في كل مرحلة.",
            },
            {
              index: "06",
              title: "الإقفال والتسليم",
              description:
                "نشرف على الفحوصات النهائية، ونستكمل ملف الإقفال، ونقود تسليمًا سلسًا.",
            },
          ],
        },
      ],
    };
    let isScattered = false;
    let currentService = 0;
    let currentContentLanguage = language;
    let activeStoryCleanup = null;
    let suppressMosaicToggleUntil = 0;
    let serviceSwipeStartX = 0;
    let serviceSwipeStartY = 0;
    let isTrackingServiceSwipe = false;
    let shouldHandleServiceSwipe = false;
    const storyIndices = {};

    function randomBetween(min, max) {
      return Math.random() * (max - min) + min;
    }

    function applyScatterLayout() {
      const tiles = mosaic.querySelectorAll(".service-tile");

      tiles.forEach((tile, index) => {
        const offsetX = randomBetween(-52, 52);
        const offsetY = randomBetween(-34, 34);
        const zIndex = Math.floor(randomBetween(15, 120));
        const duration = Math.floor(randomBetween(320, 620));
        const delay = Math.floor(randomBetween(0, 110));

        tile.style.setProperty("--scatter-x", `${offsetX}px`);
        tile.style.setProperty("--scatter-y", `${offsetY}px`);
        tile.style.setProperty("--scatter-z", `${zIndex + index}`);
        tile.style.setProperty("--scatter-duration", `${duration}ms`);
        tile.style.setProperty("--scatter-delay", `${delay}ms`);
      });
    }

    function clearScatterLayout() {
      const tiles = mosaic.querySelectorAll(".service-tile");

      tiles.forEach((tile) => {
        tile.style.setProperty("--scatter-x", "0px");
        tile.style.setProperty("--scatter-y", "0px");
        tile.style.setProperty("--scatter-z", "1");
        tile.style.setProperty("--scatter-duration", "420ms");
        tile.style.setProperty("--scatter-delay", "0ms");
      });
    }

    function toggleMosaic() {
      if (Date.now() < suppressMosaicToggleUntil) {
        return;
      }

      isScattered = !isScattered;
      mosaic.classList.toggle("is-scattered", isScattered);
      mosaic.setAttribute("aria-pressed", String(isScattered));

      if (isScattered) {
        applyScatterLayout();
        return;
      }

      clearScatterLayout();
    }

    function renderService() {
      if (activeStoryCleanup) {
        activeStoryCleanup();
        activeStoryCleanup = null;
      }

      const servicePages = servicePagesByLanguage[currentContentLanguage];
      const currentItem = servicePages[currentService];
      const tileImages = mosaic.querySelectorAll(".tile-slice");

      servicesCopy.setAttribute("lang", currentContentLanguage);
      serviceTitle.setAttribute("lang", currentContentLanguage);
      serviceContent.setAttribute("lang", currentContentLanguage);
      serviceTitle.textContent = currentItem.title;
      servicesLangToggle.textContent = currentContentLanguage === "en" ? "AR" : "EN";
      servicesCopy.classList.toggle("is-arabic", currentContentLanguage === "ar");
      servicesCopy.classList.toggle("is-overview", Boolean(currentItem.hideTitle));
      servicesStage.classList.toggle("is-overview", Boolean(currentItem.hideTitle));
      if (currentItem.bodyType === "list") {
        serviceContent.innerHTML = `
          <div class="services-story-shell">
            <button class="services-story-preview is-prev is-hidden" type="button" data-story-preview="prev" aria-label="${servicesUi.previousItem}"></button>
            <div class="services-story-viewport">
              <div class="services-story-track" data-story-track>
                ${currentItem.items
                  .map(
                    (item) => `
                      <article class="services-story-slide">
                        <div class="services-story-head">
                          <span class="services-story-number">${item.index}</span>
                          <h2 class="services-story-title">${item.title}</h2>
                        </div>
                        <p class="services-story-text">${item.description}</p>
                      </article>
                    `
                  )
                  .join("")}
              </div>
            </div>
            <button class="services-story-preview is-next is-hidden" type="button" data-story-preview="next" aria-label="${servicesUi.nextItem}"></button>
          </div>
        `;
        const storyTrack = serviceContent.querySelector("[data-story-track]");
        if (storyTrack) {
          activeStoryCleanup = setupStoryTrack(storyTrack, currentService);
        }
      } else {
        serviceContent.innerHTML = `<p id="serviceDescription">${currentItem.description}</p>`;
      }

      tileImages.forEach((image) => {
        image.src = currentItem.image;
      });

      if (isScattered) {
        clearScatterLayout();
        mosaic.classList.remove("is-scattered");
        mosaic.setAttribute("aria-pressed", "false");
        isScattered = false;
      }
    }

    function showNextService() {
      const servicePages = servicePagesByLanguage[currentContentLanguage];
      currentService = (currentService + 1) % servicePages.length;
      renderService();
    }

    function showPreviousService() {
      const servicePages = servicePagesByLanguage[currentContentLanguage];
      currentService = (currentService - 1 + servicePages.length) % servicePages.length;
      renderService();
    }

    function isArabicContent() {
      return currentContentLanguage === "ar";
    }

    function isMobileViewport() {
      return window.matchMedia("(max-width: 900px)").matches;
    }

    function shouldIgnoreServiceSwipeTarget(target) {
      if (!(target instanceof Element)) {
        return true;
      }

      return Boolean(
        target.closest(
          ".services-story-viewport, .services-story-preview, .services-lang-toggle, .page-menu, .logo-frame, .nav-arrow"
        )
      );
    }

    function onServiceTouchStart(event) {
      if (!isMobileViewport()) return;

      const touch = event.touches[0];
      if (!touch) return;

      isTrackingServiceSwipe = true;
      shouldHandleServiceSwipe = !shouldIgnoreServiceSwipeTarget(event.target);
      serviceSwipeStartX = touch.clientX;
      serviceSwipeStartY = touch.clientY;
    }

    function onServiceTouchMove(event) {
      if (!isTrackingServiceSwipe || !shouldHandleServiceSwipe) return;

      const touch = event.touches[0];
      if (!touch) return;

      const deltaX = touch.clientX - serviceSwipeStartX;
      const deltaY = touch.clientY - serviceSwipeStartY;

      if (Math.abs(deltaY) > Math.abs(deltaX) || Math.abs(deltaX) < 14) {
        return;
      }

      event.preventDefault();
    }

    function onServiceTouchEnd(event) {
      if (!isTrackingServiceSwipe || !shouldHandleServiceSwipe) {
        isTrackingServiceSwipe = false;
        shouldHandleServiceSwipe = false;
        return;
      }

      const touch = event.changedTouches[0];
      if (!touch) {
        isTrackingServiceSwipe = false;
        shouldHandleServiceSwipe = false;
        return;
      }

      const deltaX = touch.clientX - serviceSwipeStartX;
      const deltaY = touch.clientY - serviceSwipeStartY;
      const threshold = Math.max(40, window.innerWidth * 0.1);

      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) >= threshold) {
        suppressMosaicToggleUntil = Date.now() + 420;

        if (isArabicContent() ? deltaX > 0 : deltaX < 0) {
          showNextService();
        } else {
          showPreviousService();
        }
      }

      isTrackingServiceSwipe = false;
      shouldHandleServiceSwipe = false;
    }

    function onServiceTouchCancel() {
      isTrackingServiceSwipe = false;
      shouldHandleServiceSwipe = false;
    }

    function updateStoryFocus(track, activeIndex) {
      const slides = Array.from(track.querySelectorAll(".services-story-slide"));
      if (!slides.length) return;

      slides.forEach((slide, index) => {
        slide.classList.toggle("is-active", index === activeIndex);
        slide.classList.toggle("is-neighbor", Math.abs(index - activeIndex) === 1);
        slide.classList.toggle("is-prev", index === activeIndex - 1);
        slide.classList.toggle("is-next", index === activeIndex + 1);
      });
    }

    function setupStoryTrack(track, serviceIndex) {
      const storyController = new AbortController();
      const storySignal = storyController.signal;
      const shell = track.closest(".services-story-shell");
      const viewport = track.closest(".services-story-viewport");
      const slides = Array.from(track.querySelectorAll(".services-story-slide"));
      const prevPreview = shell ? shell.querySelector('[data-story-preview="prev"]') : null;
      const nextPreview = shell ? shell.querySelector('[data-story-preview="next"]') : null;
      if (!viewport || !slides.length) return () => storyController.abort();

      let pointerId = null;
      let startX = 0;
      let startTranslate = 0;
      let currentTranslate = 0;
      let isDraggingStory = false;
      let isDesktopAnimating = false;
      let activeIndex = Math.min(storyIndices[serviceIndex] || 0, slides.length - 1);
      const isRtl = isArabicContent();

      viewport.setAttribute("dir", isRtl ? "rtl" : "ltr");

      function isMobileStory() {
        return window.matchMedia("(max-width: 900px)").matches;
      }

      function getTargets() {
        const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);
        const peek =
          parseFloat(getComputedStyle(viewport).getPropertyValue("--story-side-peek")) || 0;
        const gap =
          parseFloat(getComputedStyle(viewport).getPropertyValue("--story-gap")) || 0;
        const desktopOffset = isMobileStory() ? 0 : peek + gap;

        return slides.map((slide) => {
          const target = Math.max(0, slide.offsetLeft - desktopOffset);
          return Math.min(target, maxTranslate);
        });
      }

      function getNearestIndex(translate) {
        const targets = getTargets();
        let nearestIndex = 0;
        let smallestDistance = Infinity;

        targets.forEach((target, index) => {
          const distance = Math.abs(target - translate);
          if (distance < smallestDistance) {
            smallestDistance = distance;
            nearestIndex = index;
          }
        });

        return nearestIndex;
      }

      function clampTranslate(value) {
        const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);
        return Math.min(Math.max(value, 0), maxTranslate);
      }

      function setPreviewContent(preview, slide) {
        if (!preview) return;

        const activeSlide = slides[activeIndex];
        const activeWidth = activeSlide
          ? Math.ceil(activeSlide.getBoundingClientRect().width || activeSlide.scrollWidth || 0)
          : 0;
        const activeHeight = activeSlide
          ? Math.ceil(activeSlide.getBoundingClientRect().height || activeSlide.scrollHeight || 0)
          : 0;

        if (!slide || isMobileStory()) {
          preview.innerHTML = "";
          preview.classList.add("is-hidden");
          preview.style.removeProperty("--preview-slide-width");
          preview.style.removeProperty("height");
          return;
        }

        if (activeWidth) {
          preview.style.setProperty("--preview-slide-width", `${activeWidth}px`);
        }
        if (activeHeight) {
          preview.style.height = `${activeHeight}px`;
        }

        preview.innerHTML = `<div class="services-story-preview-inner">${slide.innerHTML}</div>`;
        preview.classList.remove("is-hidden");
      }

      function syncDesktopPreviews() {
        if (isMobileStory()) {
          setPreviewContent(prevPreview, null);
          setPreviewContent(nextPreview, null);
          return;
        }

        setPreviewContent(prevPreview, slides[activeIndex - 1] || null);
        setPreviewContent(nextPreview, slides[activeIndex + 1] || null);
      }

      function animateDesktopTo(nextIndex) {
        if (isMobileStory()) {
          syncToIndex(nextIndex, true);
          return;
        }

        if (
          isDesktopAnimating ||
          nextIndex === activeIndex ||
          nextIndex < 0 ||
          nextIndex >= slides.length ||
          !shell
        ) {
          return;
        }

        const direction = nextIndex > activeIndex ? 1 : -1;
        const currentSlide = slides[activeIndex];
        const targetSlide = slides[nextIndex];
        if (!currentSlide || !targetSlide) return;

        isDesktopAnimating = true;
        shell.classList.add("is-animating");

        const transitionLayer = document.createElement("div");
        transitionLayer.className = "services-story-transition";

        const currentPane = document.createElement("div");
        currentPane.className = "services-story-transition-pane is-current";
        currentPane.innerHTML = currentSlide.innerHTML;

        const targetPane = document.createElement("div");
        targetPane.className = "services-story-transition-pane is-target";
        targetPane.innerHTML = targetSlide.innerHTML;
        targetPane.style.transform = `translateX(${direction * 100}%)`;
        targetPane.style.opacity = "0.22";

        transitionLayer.appendChild(currentPane);
        transitionLayer.appendChild(targetPane);
        viewport.appendChild(transitionLayer);

        let hasFinalized = false;
        let fallbackTimer = 0;

        const finalizeAnimation = () => {
          if (hasFinalized) return;
          hasFinalized = true;
          window.clearTimeout(fallbackTimer);
          syncToIndex(nextIndex, false);
          requestAnimationFrame(() => {
            transitionLayer.remove();
            shell.classList.remove("is-animating");
            isDesktopAnimating = false;
          });
        };

        targetPane.addEventListener(
          "transitionend",
          (event) => {
            if (event.propertyName !== "transform") return;
            finalizeAnimation();
          },
          { once: true, signal: storySignal }
        );

        fallbackTimer = window.setTimeout(finalizeAnimation, 520);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            currentPane.style.transform = `translateX(${-direction * 100}%)`;
            currentPane.style.opacity = "0.08";
            targetPane.style.transform = "translateX(0)";
            targetPane.style.opacity = "1";
          });
        });
      }

      function syncToIndex(index, animate = true) {
        activeIndex = Math.min(Math.max(index, 0), slides.length - 1);
        storyIndices[serviceIndex] = activeIndex;

        if (!isMobileStory()) {
          track.classList.remove("is-dragging");
          track.style.removeProperty("transition");
          track.style.transform = "translateX(0)";
          updateStoryFocus(track, activeIndex);
          syncDesktopPreviews();
          return;
        }

        const targets = getTargets();
        currentTranslate = targets[activeIndex] || 0;
        track.classList.toggle("is-dragging", !animate);
        if (animate) {
          track.style.removeProperty("transition");
        } else {
          track.style.transition = "none";
        }
        track.style.transform = `translateX(${-currentTranslate}px)`;
        updateStoryFocus(track, activeIndex);
        syncDesktopPreviews();
      }

      function onPointerDown(event) {
        if (!isMobileStory()) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;

        isDraggingStory = true;
        pointerId = event.pointerId;
        startX = event.clientX;
        startTranslate = currentTranslate;
        track.classList.add("is-dragging");
        track.style.transition = "none";
        viewport.setPointerCapture(pointerId);
      }

      function onPointerMove(event) {
        if (!isMobileStory()) return;
        if (!isDraggingStory || event.pointerId !== pointerId) return;

        const deltaX = event.clientX - startX;
        currentTranslate = clampTranslate(startTranslate - deltaX);
        track.style.transform = `translateX(${-currentTranslate}px)`;
        updateStoryFocus(track, getNearestIndex(currentTranslate));
      }

      function onPointerEnd(event) {
        if (!isMobileStory()) return;
        if (!isDraggingStory || event.pointerId !== pointerId) return;

        isDraggingStory = false;
        track.classList.remove("is-dragging");
        const deltaX = event.clientX - startX;
        const threshold = Math.max(26, viewport.clientWidth * 0.08);
        let nextIndex = getNearestIndex(currentTranslate);

        if (isRtl ? deltaX >= threshold : deltaX <= -threshold) {
          nextIndex = Math.min(activeIndex + 1, slides.length - 1);
        } else if (isRtl ? deltaX <= -threshold : deltaX >= threshold) {
          nextIndex = Math.max(activeIndex - 1, 0);
        }

        syncToIndex(nextIndex, true);
        if (viewport.hasPointerCapture(pointerId)) {
          viewport.releasePointerCapture(pointerId);
        }
        pointerId = null;
      }

      viewport.addEventListener("pointerdown", onPointerDown, { signal: storySignal });
      viewport.addEventListener("pointermove", onPointerMove, { signal: storySignal });
      viewport.addEventListener("pointerup", onPointerEnd, { signal: storySignal });
      viewport.addEventListener("pointercancel", onPointerEnd, { signal: storySignal });

      slides.forEach((slide, index) => {
        slide.addEventListener(
          "click",
          () => {
            if (isMobileStory()) return;
            if (index === activeIndex) return;
            animateDesktopTo(index);
          },
          { signal: storySignal }
        );
      });

      if (prevPreview) {
        prevPreview.addEventListener(
          "click",
          () => {
            if (isMobileStory()) return;
            animateDesktopTo(activeIndex - 1);
          },
          { signal: storySignal }
        );
      }

      if (nextPreview) {
        nextPreview.addEventListener(
          "click",
          () => {
            if (isMobileStory()) return;
            animateDesktopTo(activeIndex + 1);
          },
          { signal: storySignal }
        );
      }

      syncToIndex(activeIndex, true);
      window.addEventListener("resize", () => syncToIndex(activeIndex, false), {
        passive: true,
        signal: storySignal,
      });

      return () => {
        storyController.abort();
      };
    }

    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < columns; x += 1) {
        const tile = document.createElement("figure");
        tile.className = "service-tile";
        tile.style.setProperty("--x", x);
        tile.style.setProperty("--y", y);

        const image = document.createElement("img");
        image.className = "tile-slice";
        image.src = servicePagesByLanguage[currentContentLanguage][0].image;
        image.alt = "";
        image.decoding = "async";

        tile.appendChild(image);
        fragment.appendChild(tile);
      }
    }

    mosaic.innerHTML = "";
    mosaic.appendChild(fragment);
    clearScatterLayout();
    renderService();
    mosaic.addEventListener("click", toggleMosaic, { signal });
    mosaic.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;

        event.preventDefault();
        toggleMosaic();
      },
      { signal }
    );
    prevServiceBtn.addEventListener("click", showPreviousService, { signal });
    nextServiceBtn.addEventListener("click", showNextService, { signal });
    servicesStage.addEventListener("touchstart", onServiceTouchStart, {
      signal,
      passive: true,
    });
    servicesStage.addEventListener("touchmove", onServiceTouchMove, {
      signal,
      passive: false,
    });
    servicesStage.addEventListener("touchend", onServiceTouchEnd, { signal });
    servicesStage.addEventListener("touchcancel", onServiceTouchCancel, { signal });

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "ArrowLeft") {
          showPreviousService();
        } else if (event.key === "ArrowRight") {
          showNextService();
        }
      },
      { signal }
    );

    return () => {
      if (activeStoryCleanup) {
        activeStoryCleanup();
      }
      controller.abort();
      mosaic.innerHTML = "";
    };
  }, [language]);

  return (
    <section className="hero services-hero" id="hero" lang={language} dir={direction}>
      <SiteLogo />
      <PageMenuCard />

      <button
        className="nav-arrow arrow-left"
        id="prevServiceBtn"
        aria-label={servicesUi.previousService}
      ></button>
      <button
        className="nav-arrow arrow-right"
        id="nextServiceBtn"
        aria-label={servicesUi.nextService}
      ></button>

      <div className="services-stage" lang={language}>
        <article className="services-copy-panel" lang={language}>
          <div className={`services-copy${isArabic ? " is-arabic" : ""}`} lang={language}>
            <button
              className="services-lang-toggle"
              id="servicesLangToggle"
              type="button"
              lang="en"
              onClick={toggleLanguage}
            >
              {isArabic ? "EN" : "AR"}
            </button>
            <h1 id="serviceTitle">{initialContent.title}</h1>
            <div className="services-copy-body" id="serviceContent" lang={language}>
              <p id="serviceDescription">
                {initialContent.description}
              </p>
            </div>
          </div>
        </article>

        <section className="services-media-panel" aria-label={servicesUi.mediaPanel}>
          <div
            className="services-mosaic"
            id="servicesMosaic"
            role="button"
            tabIndex="0"
            aria-label={servicesUi.toggleMosaic}
            aria-pressed="false"
          ></div>
        </section>
      </div>
    </section>
  );
}
