"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { guestResidenceTitleAr } from "./projectsData";
import { useComponentLanguage } from "./useComponentLanguage";

const PROJECT02_OVERVIEW_ROWS = 3;
const PROJECT02_CARD_WIDTH = 220;
const PROJECT02_CARD_HEIGHT = 186;
const project01MosaicImages = [
  {
    src: "/assets/images/al arid01.webp",
    alt: { en: "AL Aarid project image 01", ar: "صورة من مشروع العارض 01" },
  },
  {
    src: "/assets/images/al arid02.webp",
    alt: { en: "AL Aarid project image 02", ar: "صورة من مشروع العارض 02" },
  },
  {
    src: "/assets/images/al arid03.webp",
    alt: { en: "AL Aarid project image 03", ar: "صورة من مشروع العارض 03" },
  },
  {
    src: "/assets/images/al arid04.webp",
    alt: { en: "AL Aarid project image 04", ar: "صورة من مشروع العارض 04" },
  },
  {
    src: "/assets/images/al arid05.webp",
    alt: { en: "AL Aarid project image 05", ar: "صورة من مشروع العارض 05" },
  },
  {
    src: "/assets/images/al arid06.webp",
    alt: { en: "AL Aarid project image 06", ar: "صورة من مشروع العارض 06" },
  },
  {
    src: "/assets/images/al arid07.webp",
    alt: { en: "AL Aarid project image 07", ar: "صورة من مشروع العارض 07" },
  },
  {
    src: "/assets/images/al arid08.webp",
    alt: { en: "AL Aarid project image 08", ar: "صورة من مشروع العارض 08" },
  },
];
const project02MosaicImages = [
  {
    src: "/assets/images/malqa01.webp",
    alt: { en: "Al Malqa project image 01", ar: "صورة من مشروع الملقا 01" },
  },
  {
    src: "/assets/images/malqa02.webp",
    alt: { en: "Al Malqa project image 02", ar: "صورة من مشروع الملقا 02" },
  },
  {
    src: "/assets/images/malqa03.webp",
    alt: { en: "Al Malqa project image 03", ar: "صورة من مشروع الملقا 03" },
  },
  {
    src: "/assets/images/malqa04.webp",
    alt: { en: "Al Malqa project image 04", ar: "صورة من مشروع الملقا 04" },
  },
  {
    src: "/assets/images/malqa05.webp",
    alt: { en: "Al Malqa project image 05", ar: "صورة من مشروع الملقا 05" },
  },
  {
    src: "/assets/images/malqa06.webp",
    alt: { en: "Al Malqa project image 06", ar: "صورة من مشروع الملقا 06" },
  },
  {
    src: "/assets/images/malqa07.webp",
    alt: { en: "Al Malqa project image 07", ar: "صورة من مشروع الملقا 07" },
  },
  {
    src: "/assets/images/malqa08.webp",
    alt: { en: "Al Malqa project image 08", ar: "صورة من مشروع الملقا 08" },
  },
  {
    src: "/assets/images/malqa09.webp",
    alt: { en: "Al Malqa project image 09", ar: "صورة من مشروع الملقا 09" },
  },
  {
    src: "/assets/images/malqa010.webp",
    alt: { en: "Al Malqa project image 010", ar: "صورة من مشروع الملقا 010" },
  },
  {
    src: "/assets/images/malqa011.webp",
    alt: { en: "Al Malqa project image 011", ar: "صورة من مشروع الملقا 011" },
  },
  {
    src: "/assets/images/malqa012.webp",
    alt: { en: "Al Malqa project image 012", ar: "صورة من مشروع الملقا 012" },
  },
  {
    src: "/assets/images/malqa013.webp",
    alt: { en: "Al Malqa project image 013", ar: "صورة من مشروع الملقا 013" },
  },
  {
    src: "/assets/images/malqa014.webp",
    alt: { en: "Al Malqa project image 014", ar: "صورة من مشروع الملقا 014" },
  },
  {
    src: "/assets/images/malqa017.webp",
    alt: { en: "Al Malqa project image 017", ar: "صورة من مشروع الملقا 017" },
  },
  {
    src: "/assets/images/malqa015.webp",
    alt: { en: "Al Malqa project image 015", ar: "صورة من مشروع الملقا 015" },
  },
  {
    src: "/assets/images/malqa016.webp",
    alt: { en: "Al Malqa project image 016", ar: "صورة من مشروع الملقا 016" },
  },
  {
    src: "/assets/images/malqa018.webp",
    alt: { en: "Al Malqa project image 018", ar: "صورة من مشروع الملقا 018" },
  },
  {
    src: "/assets/images/malqa019.webp",
    alt: { en: "Al Malqa project image 019", ar: "صورة من مشروع الملقا 019" },
  },
  {
    src: "/assets/images/malqa020.webp",
    alt: { en: "Al Malqa project image 020", ar: "صورة من مشروع الملقا 020" },
  },
];
const project03MosaicImages = [
  {
    src: "/assets/images/Guest01.webp",
    alt: { en: "The Guest Residence image 01", ar: `صورة من ${guestResidenceTitleAr} 01` },
  },
  {
    src: "/assets/images/Guest02.webp",
    alt: { en: "The Guest Residence image 02", ar: `صورة من ${guestResidenceTitleAr} 02` },
  },
  {
    src: "/assets/images/Guest03.webp",
    alt: { en: "The Guest Residence image 03", ar: `صورة من ${guestResidenceTitleAr} 03` },
  },
  {
    src: "/assets/images/Guest04.webp",
    alt: { en: "The Guest Residence image 04", ar: `صورة من ${guestResidenceTitleAr} 04` },
  },
  {
    src: "/assets/images/Guest05.webp",
    alt: { en: "The Guest Residence image 05", ar: `صورة من ${guestResidenceTitleAr} 05` },
  },
  {
    src: "/assets/images/Guest06.webp",
    alt: { en: "The Guest Residence image 06", ar: `صورة من ${guestResidenceTitleAr} 06` },
  },
  {
    src: "/assets/images/Guest07.webp",
    alt: { en: "The Guest Residence image 07", ar: `صورة من ${guestResidenceTitleAr} 07` },
  },
  {
    src: "/assets/images/Guest08.webp",
    alt: { en: "The Guest Residence image 08", ar: `صورة من ${guestResidenceTitleAr} 08` },
  },
  {
    src: "/assets/images/Guest09.webp",
    alt: { en: "The Guest Residence image 09", ar: `صورة من ${guestResidenceTitleAr} 09` },
  },
  {
    src: "/assets/images/Guest010.webp",
    alt: { en: "The Guest Residence image 010", ar: `صورة من ${guestResidenceTitleAr} 010` },
  },
];
const project04MosaicImages = [
  {
    src: "/assets/images/hitten01.webp",
    alt: { en: "Hittin project image 01", ar: "صورة من مشروع حطين 01" },
  },
  {
    src: "/assets/images/hitten02.webp",
    alt: { en: "Hittin project image 02", ar: "صورة من مشروع حطين 02" },
  },
  {
    src: "/assets/images/hitten04.webp",
    alt: { en: "Hittin project image 04", ar: "صورة من مشروع حطين 04" },
  },
  {
    src: "/assets/images/hitten05.webp",
    alt: { en: "Hittin project image 05", ar: "صورة من مشروع حطين 05" },
  },
  {
    src: "/assets/images/hitten06.webp",
    alt: { en: "Hittin project image 06", ar: "صورة من مشروع حطين 06" },
  },
  {
    src: "/assets/images/hitten07.webp",
    alt: { en: "Hittin project image 07", ar: "صورة من مشروع حطين 07" },
  },
  {
    src: "/assets/images/hitten08.webp",
    alt: { en: "Hittin project image 08", ar: "صورة من مشروع حطين 08" },
  },
  {
    src: "/assets/images/hitten09.webp",
    alt: { en: "Hittin project image 09", ar: "صورة من مشروع حطين 09" },
  },
  {
    src: "/assets/images/hitten010.webp",
    alt: { en: "Hittin project image 010", ar: "صورة من مشروع حطين 010" },
  },
  {
    src: "/assets/images/hitten011.webp",
    alt: { en: "Hittin project image 011", ar: "صورة من مشروع حطين 011" },
  },
  {
    src: "/assets/images/hitten012.webp",
    alt: { en: "Hittin project image 012", ar: "صورة من مشروع حطين 012" },
  },
  {
    src: "/assets/images/hitten013.webp",
    alt: { en: "Hittin project image 013", ar: "صورة من مشروع حطين 013" },
  },
  {
    src: "/assets/images/hitten014.webp",
    alt: { en: "Hittin project image 014", ar: "صورة من مشروع حطين 014" },
  },
];
const project05MosaicImages = [
  {
    src: "/assets/images/VP01.webp",
    alt: { en: "Private villa image 01", ar: "صورة من مشروع الفيلا الخاصة 01" },
  },
  {
    src: "/assets/images/VP02.webp",
    alt: { en: "Private villa image 02", ar: "صورة من مشروع الفيلا الخاصة 02" },
  },
  {
    src: "/assets/images/PV03.webp",
    alt: { en: "Private villa image 03", ar: "صورة من مشروع الفيلا الخاصة 03" },
  },
  {
    src: "/assets/images/PV04.webp",
    alt: { en: "Private villa image 04", ar: "صورة من مشروع الفيلا الخاصة 04" },
  },
  {
    src: "/assets/images/PV05.webp",
    alt: { en: "Private villa image 05", ar: "صورة من مشروع الفيلا الخاصة 05" },
  },
  {
    src: "/assets/images/PV06.webp",
    alt: { en: "Private villa image 06", ar: "صورة من مشروع الفيلا الخاصة 06" },
  },
  {
    src: "/assets/images/PV07.webp",
    alt: { en: "Private villa image 07", ar: "صورة من مشروع الفيلا الخاصة 07" },
  },
  {
    src: "/assets/images/PV8.webp",
    alt: { en: "Private villa image 08", ar: "صورة من مشروع الفيلا الخاصة 08" },
  },
  {
    src: "/assets/images/PV09.webp",
    alt: { en: "Private villa image 09", ar: "صورة من مشروع الفيلا الخاصة 09" },
  },
  {
    src: "/assets/images/PV010.webp",
    alt: { en: "Private villa image 010", ar: "صورة من مشروع الفيلا الخاصة 010" },
  },
];
const project06MosaicImages = [
  {
    src: "/assets/images/p0601.webp",
    alt: { en: "Qassim Private Residence image 01", ar: "صورة من مشروع سكن القصيم الخاص 01" },
  },
  {
    src: "/assets/images/p0602.webp",
    alt: { en: "Qassim Private Residence image 02", ar: "صورة من مشروع سكن القصيم الخاص 02" },
  },
  {
    src: "/assets/images/p0603.webp",
    alt: { en: "Qassim Private Residence image 03", ar: "صورة من مشروع سكن القصيم الخاص 03" },
  },
  {
    src: "/assets/images/p0604.webp",
    alt: { en: "Qassim Private Residence image 04", ar: "صورة من مشروع سكن القصيم الخاص 04" },
  },
  {
    src: "/assets/images/p0606.webp",
    alt: { en: "Qassim Private Residence image 06", ar: "صورة من مشروع سكن القصيم الخاص 06" },
  },
];
const project07MosaicImages = [
  {
    src: "/assets/images/p0701.webp",
    alt: { en: "Qassim palace image 01", ar: "صورة من مشروع قصر القصيم 01" },
  },
  {
    src: "/assets/images/P0702.webp",
    alt: { en: "Qassim palace image 02", ar: "صورة من مشروع قصر القصيم 02" },
  },
  {
    src: "/assets/images/P0703.webp",
    alt: { en: "Qassim palace image 03", ar: "صورة من مشروع قصر القصيم 03" },
  },
  {
    src: "/assets/images/P0704.webp",
    alt: { en: "Qassim palace image 04", ar: "صورة من مشروع قصر القصيم 04" },
  },
  {
    src: "/assets/images/P0705.webp",
    alt: { en: "Qassim palace image 05", ar: "صورة من مشروع قصر القصيم 05" },
  },
  {
    src: "/assets/images/P0706.webp",
    alt: { en: "Qassim palace image 06", ar: "صورة من مشروع قصر القصيم 06" },
  },
  {
    src: "/assets/images/P0707.webp",
    alt: { en: "Qassim palace image 07", ar: "صورة من مشروع قصر القصيم 07" },
  },
  {
    src: "/assets/images/P0708.webp",
    alt: { en: "Qassim palace image 08", ar: "صورة من مشروع قصر القصيم 08" },
  },
  {
    src: "/assets/images/P0709.webp",
    alt: { en: "Qassim palace image 09", ar: "صورة من مشروع قصر القصيم 09" },
  },
  {
    src: "/assets/images/P0710.webp",
    alt: { en: "Qassim palace image 10", ar: "صورة من مشروع قصر القصيم 10" },
  },
  {
    src: "/assets/images/P0711.webp",
    alt: { en: "Qassim palace image 11", ar: "صورة من مشروع قصر القصيم 11" },
  },
];
const project08MosaicImages = [
  {
    src: "/assets/images/p0801.webp",
    alt: { en: "Private villa image 01", ar: "صورة من مشروع الفيلا الخاصة 01" },
  },
  {
    src: "/assets/images/p0802.webp",
    alt: { en: "Private villa image 02", ar: "صورة من مشروع الفيلا الخاصة 02" },
  },
  {
    src: "/assets/images/p0803.webp",
    alt: { en: "Private villa image 03", ar: "صورة من مشروع الفيلا الخاصة 03" },
  },
  {
    src: "/assets/images/p0804.webp",
    alt: { en: "Private villa image 04", ar: "صورة من مشروع الفيلا الخاصة 04" },
  },
  {
    src: "/assets/images/p0807.webp",
    alt: { en: "Private villa image 07", ar: "صورة من مشروع الفيلا الخاصة 07" },
  },
  {
    src: "/assets/images/p0808.webp",
    alt: { en: "Private villa image 08", ar: "صورة من مشروع الفيلا الخاصة 08" },
  },
];
function DetailIcon({ icon }) {
  if (icon === "schedule") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="6" width="16" height="14" rx="2" />
        <path d="M8 4v4" />
        <path d="M16 4v4" />
        <path d="M4 10h16" />
      </svg>
    );
  }

  if (icon === "quality") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.4-2.4 7.7-7 10-4.6-2.3-7-5.6-7-10V6l7-3z" />
        <path d="M9.2 12.2l2 2 4-4" />
      </svg>
    );
  }

  if (icon === "target") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
        <path d="M19 5l-4.5 4.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 8V5h3" />
      <path d="M18 8V5h-3" />
      <path d="M6 16v3h3" />
      <path d="M18 16v3h-3" />
      <path d="M9 12h6" />
      <path d="M12 9v6" />
    </svg>
  );
}

export default function ProjectCaseStudyOverlay({ project, onClose, locale, onLanguageChange }) {
  const closeButtonRef = useRef(null);
  const scrollRef = useRef(null);
  const local = useComponentLanguage();
  const language = locale ?? local.language;
  const isArabic = language === "ar";
  const [activeImageId, setActiveImageId] = useState(null);
  const arabicTitle = project?.detail?.title?.ar;
  const location = project?.detail?.location;
  const arabicLocation = location?.preview?.ar ?? location?.value?.ar;

  useEffect(() => {
    if (!isArabic || !arabicTitle) return;

    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    const title = `${arabicTitle} | كرافت`;
    const summary = [arabicTitle, arabicLocation].filter(Boolean).join("، ");

    document.title = title;
    if (description) description.content = summary;

    return () => {
      if (document.title === title) document.title = previousTitle;
      if (description?.content === summary) description.content = previousDescription;
    };
  }, [isArabic, arabicTitle, arabicLocation]);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const scrollElement = scrollRef.current;

    if (!scrollElement) {
      return undefined;
    }

    let pointerId = null;
    let startX = 0;
    let startScrollLeft = 0;
    let isDragging = false;
    let hasDragged = false;
    let suppressClick = false;
    let scrollFrameId = 0;
    let pendingScrollLeft = scrollElement.scrollLeft;

    function flushQueuedScroll() {
      if (!scrollFrameId) {
        return;
      }

      cancelAnimationFrame(scrollFrameId);
      scrollFrameId = 0;
      scrollElement.scrollLeft = pendingScrollLeft;
    }

    function queueScroll(left) {
      pendingScrollLeft = left;

      if (scrollFrameId) {
        return;
      }

      scrollFrameId = requestAnimationFrame(() => {
        scrollFrameId = 0;
        scrollElement.scrollLeft = pendingScrollLeft;
      });
    }

    function endDrag() {
      flushQueuedScroll();

      if (pointerId !== null && scrollElement.hasPointerCapture(pointerId)) {
        scrollElement.releasePointerCapture(pointerId);
      }

      pointerId = null;
      isDragging = false;
      scrollElement.classList.remove("is-dragging");
    }

    function onPointerDown(event) {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      if (
        event.target instanceof Element &&
        event.target.closest(
          ".case-study-project02-card, .case-study-project02-viewer, .case-study-project02-viewer-close, .case-study-project02-viewer-arrow"
        )
      ) {
        return;
      }

      if (scrollElement.scrollWidth <= scrollElement.clientWidth) {
        return;
      }

      pointerId = event.pointerId;
      startX = event.clientX;
      startScrollLeft = scrollElement.scrollLeft;
      isDragging = true;
      hasDragged = false;
      scrollElement.classList.add("is-dragging");
      scrollElement.setPointerCapture(pointerId);
    }

    function onPointerMove(event) {
      if (!isDragging || event.pointerId !== pointerId) {
        return;
      }

      const deltaX = event.clientX - startX;

      if (Math.abs(deltaX) > 6) {
        hasDragged = true;
        suppressClick = true;
      }

      queueScroll(startScrollLeft - deltaX);

      if (hasDragged) {
        event.preventDefault();
      }
    }

    function onPointerUp(event) {
      if (event.pointerId !== pointerId) {
        return;
      }

      endDrag();

      if (hasDragged) {
        window.setTimeout(() => {
          suppressClick = false;
        }, 0);
      }
    }

    function onWheel(event) {
      if (scrollElement.scrollWidth <= scrollElement.clientWidth) {
        return;
      }

      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
        return;
      }

      event.preventDefault();
      queueScroll(pendingScrollLeft + event.deltaY);
    }

    function onClickCapture(event) {
      if (!suppressClick) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }

    scrollElement.addEventListener("pointerdown", onPointerDown);
    scrollElement.addEventListener("pointermove", onPointerMove);
    scrollElement.addEventListener("pointerup", onPointerUp);
    scrollElement.addEventListener("pointercancel", onPointerUp);
    scrollElement.addEventListener("wheel", onWheel, { passive: false });
    scrollElement.addEventListener("click", onClickCapture, true);

    return () => {
      endDrag();
      if (scrollFrameId) {
        cancelAnimationFrame(scrollFrameId);
      }
      scrollElement.removeEventListener("pointerdown", onPointerDown);
      scrollElement.removeEventListener("pointermove", onPointerMove);
      scrollElement.removeEventListener("pointerup", onPointerUp);
      scrollElement.removeEventListener("pointercancel", onPointerUp);
      scrollElement.removeEventListener("wheel", onWheel);
      scrollElement.removeEventListener("click", onClickCapture, true);
    };
  }, []);

  if (!project?.detail) {
    return null;
  }

  const { detail } = project;
  const [inspirationSection, conceptSection] = detail.sections || [];
  const conceptSecondaryImage = conceptSection?.images?.[1];
  const conceptSecondaryImageAlt =
    conceptSecondaryImage?.alt?.[language] ||
    conceptSecondaryImage?.alt?.en ||
    "";
  const isProject02 = project.slug === "project-02";
  const isProject01 = project.slug === "project-01";
  const isProject03 = project.slug === "project-03";
  const isProject04 = project.slug === "project-04";
  const isProject05 = project.slug === "project-05";
  const isProject06 = project.slug === "project-06";
  const isProject07 = project.slug === "project-07";
  const isProject08 = project.slug === "project-08";
  const isProject09 = project.slug === "project-09";
  const hasEditorialSections = Boolean(
    inspirationSection?.images?.[0] &&
      inspirationSection?.images?.[1] &&
      conceptSection?.images?.[0]
  );
  const locationLabel = detail.location?.label?.[language] || detail.location?.label?.en || "";
  const locationValue = (isArabic ? arabicLocation : detail.location?.value?.[language])
    || detail.location?.value?.en || "";
  const workScopeLabel = detail.workScope?.label?.[language] || detail.workScope?.label?.en || "";
  const workScopeValue = detail.workScope?.value?.[language] || detail.workScope?.value?.en || "";
  const infoHeading = detail.infoHeading?.[language] || detail.infoHeading?.en || "";
  const designersLabel = detail.designers?.label?.[language] || detail.designers?.label?.en || "";
  const projectGridImages = Array.from(
    new Map(
      [
        detail.heroImage,
        ...(inspirationSection?.images || []),
        ...(conceptSection?.images || []),
      ]
        .filter((image) => Boolean(image?.src))
        .map((image) => [image.src, image])
    ).values()
  );
  const projectMosaicSource = isProject01
    ? project01MosaicImages
    : isProject02
      ? project02MosaicImages
      : isProject03
        ? project03MosaicImages
        : isProject04
          ? project04MosaicImages
          : isProject05
            ? project05MosaicImages
            : isProject06
              ? project06MosaicImages
              : isProject07
                ? project07MosaicImages
                : isProject08
                  ? project08MosaicImages
                : isProject09
                  ? projectGridImages
                : projectGridImages;
  const project02GalleryImages = projectMosaicSource.map((image, index) => ({
    ...image,
    key: `${index}-${image.src}`,
  }));
  const activeProject02ImageIndex = project02GalleryImages.findIndex(
    (image) => image.key === activeImageId
  );
  const activeProject02Image =
    activeProject02ImageIndex >= 0 ? project02GalleryImages[activeProject02ImageIndex] : null;

  function showPreviousProject02Image() {
    if (!project02GalleryImages.length || activeProject02ImageIndex < 0) {
      return;
    }

    const nextIndex =
      (activeProject02ImageIndex - 1 + project02GalleryImages.length) % project02GalleryImages.length;
    setActiveImageId(project02GalleryImages[nextIndex].key);
  }

  function showNextProject02Image() {
    if (!project02GalleryImages.length || activeProject02ImageIndex < 0) {
      return;
    }

    const nextIndex = (activeProject02ImageIndex + 1) % project02GalleryImages.length;
    setActiveImageId(project02GalleryImages[nextIndex].key);
  }

  const handleProject02ArrowLeft = isArabic
    ? showNextProject02Image
    : showPreviousProject02Image;
  const handleProject02ArrowRight = isArabic
    ? showPreviousProject02Image
    : showNextProject02Image;
  const project02LeftArrowLabel = isArabic ? "الصورة التالية" : "Previous image";
  const project02RightArrowLabel = isArabic ? "الصورة السابقة" : "Next image";
  const heroPanelClassName = `case-study-panel case-study-hero-panel case-study-hero-panel-project-02${
    isProject04 ? " case-study-hero-panel-project-04" : ""
  }`;
  const introClassName = "case-study-intro case-study-intro-primary case-study-intro-project-02";
  const introSpacerClassName = `${introClassName} case-study-intro-spacer`;

  useEffect(() => {
    if (!activeImageId) {
      return undefined;
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setActiveImageId(null);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handleProject02ArrowLeft();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        handleProject02ArrowRight();
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeImageId, handleProject02ArrowLeft, handleProject02ArrowRight]);

  function renderProject02Gallery() {
    return (
      <div
        className={`case-study-project02-gallery${activeImageId ? " has-active-image" : ""}`}
        style={{
          "--project02-overview-rows": PROJECT02_OVERVIEW_ROWS,
          "--project02-card-width-ratio": PROJECT02_CARD_WIDTH,
          "--project02-card-height-ratio": PROJECT02_CARD_HEIGHT,
          "--project02-card-width": `${PROJECT02_CARD_WIDTH}px`,
          "--project02-card-height": `${PROJECT02_CARD_HEIGHT}px`,
        }}
      >
        <div className="case-study-project02-surface" dir={isArabic ? "ltr" : "rtl"}>
          <div className="case-study-project02-matrix">
            {project02GalleryImages.map((image) => {
              return (
                <div key={image.key} className="case-study-project02-card-shell">
                  <figure
                    className="case-study-project-grid-tile case-study-project02-card"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={() => setActiveImageId(image.key)}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt?.[language] || image.alt?.en || ""}
                      fill
                      sizes={`${PROJECT02_CARD_WIDTH}px`}
                      className="case-study-project-grid-image"
                      quality={88}
                      loading="lazy"
                      draggable={false}
                    />
                  </figure>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`case-study-overlay ${isArabic ? "is-arabic" : "is-english"}`}
      lang={language}
      role="dialog"
      aria-modal="true"
      aria-labelledby="caseStudyTitle"
    >
      <button
        ref={closeButtonRef}
        type="button"
        className="case-study-close"
        onClick={onClose}
        aria-label={isArabic ? "إغلاق تفاصيل المشروع" : "Close project details"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={isArabic ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
        </svg>
      </button>

      <button
        type="button"
        className="lang-toggle case-study-lang-toggle"
        onClick={onLanguageChange ?? local.toggleLanguage}
        lang="en"
        aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
      >
        {isArabic ? "EN" : "AR"}
      </button>

      <div
        className={`case-study-project02-viewer${activeProject02Image ? " is-visible" : ""}`}
        aria-hidden={activeProject02Image ? "false" : "true"}
        onClick={() => setActiveImageId(null)}
      >
        <button
          type="button"
          className="case-study-project02-viewer-close"
          aria-label={isArabic ? "إغلاق الصورة" : "Close image"}
          onClick={(event) => {
            event.stopPropagation();
            setActiveImageId(null);
          }}
        >
          ×
        </button>

        <button
          type="button"
          className="case-study-project02-viewer-arrow is-prev"
          aria-label={project02LeftArrowLabel}
          onClick={(event) => {
            event.stopPropagation();
            handleProject02ArrowLeft();
          }}
        >
          ›
        </button>

        {activeProject02Image ? (
          <figure
            className="case-study-project-grid-tile case-study-project02-card case-study-project02-viewer-card"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={activeProject02Image.src}
              alt={activeProject02Image.alt?.[language] || activeProject02Image.alt?.en || ""}
              width={1320}
              height={1116}
              sizes="90vw"
              className="case-study-project-grid-image"
              quality={92}
              priority
              draggable={false}
            />
          </figure>
        ) : null}

        <button
          type="button"
          className="case-study-project02-viewer-arrow is-next"
          aria-label={project02RightArrowLabel}
          onClick={(event) => {
            event.stopPropagation();
            handleProject02ArrowRight();
          }}
        >
          ‹
        </button>
      </div>

      <div
        ref={scrollRef}
        className="case-study-scroll"
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
      >
        <div className="case-study-track" lang={language}>
          <section className={heroPanelClassName} lang={language}>
            <div className="case-study-meta" dir={isArabic ? "rtl" : "ltr"} lang={language}>
              <h1 className="case-study-title" id="caseStudyTitle">
                {isArabic && arabicTitle === detail.title.en
                  ? <bdi lang="en">{arabicTitle}</bdi>
                  : detail.title[language]}
              </h1>
              {detail.intro?.[language] ? (
                <p className={introClassName}>
                  {detail.intro[language]}
                </p>
              ) : detail.preserveIntroSpace ? (
                <div className={introSpacerClassName} aria-hidden="true" />
              ) : null}
              {locationLabel ? (
                <span className="case-study-section-label case-study-block-label">{locationLabel}</span>
              ) : null}
              {locationValue ? (
                <p className="case-study-intro case-study-block-copy">{locationValue}</p>
              ) : null}

              {workScopeLabel ? (
                <span className="case-study-section-label case-study-block-label">{workScopeLabel}</span>
              ) : null}
              {workScopeValue ? (
                <p className="case-study-intro case-study-block-copy">{workScopeValue}</p>
              ) : null}

              {infoHeading ? (
                <span className="case-study-section-label case-study-block-label">{infoHeading}</span>
              ) : null}
              <div className="case-study-info-grid">
                {detail.infoItems.map((item) => (
                  <article
                    className="case-study-info-item"
                    key={`${item.icon}-${item.label.en}-${item.value.en}`}
                  >
                    <div className="case-study-info-icon">
                      <DetailIcon icon={item.icon} />
                    </div>
                    <div className="case-study-info-copy">
                      <h2>{item.label[language]}</h2>
                      <p>{item.value[language]}</p>
                    </div>
                  </article>
                ))}
              </div>

              {detail.designers ? (
                <div
                  className="case-study-copy-flow case-study-copy-flow-designers"
                  dir={isArabic ? "rtl" : "ltr"}
                  lang={language}
                >
                  <span className="case-study-section-label case-study-block-label">
                    {designersLabel}
                  </span>
                  {detail.designers.logos?.length ? (
                    <div
                      className="case-study-designers-row"
                      style={{
                        display: "flex",
                        flexWrap: "nowrap",
                        alignItems: "center",
                        gap: "16px",
                      }}
                    >
                      {detail.designers.logos.map((logo) => (
                        <span
                          key={logo.src}
                          style={{
                            position: "relative",
                            width: "92px",
                            height: "92px",
                            flex: "0 0 92px",
                          }}
                        >
                          <Image
                            src={logo.src}
                            alt={logo.alt[language] || logo.alt.en}
                            fill
                            sizes="92px"
                            style={{ objectFit: "contain" }}
                            quality={90}
                            loading="lazy"
                          />
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="case-study-hero-media">
              {renderProject02Gallery()}
            </div>
          </section>

          {hasEditorialSections && !isProject02 ? (
            <>
            <section className="case-study-panel case-study-editorial-panel" lang={language}>
              <div className="case-study-copy-flow" dir={isArabic ? "rtl" : "ltr"} lang={language}>
                <span className="case-study-section-label">
                  {inspirationSection.label[language]}
                </span>
                <p>{inspirationSection.text[language]}</p>
              </div>

              <div className="case-study-media-card case-study-media-card-tall">
                <Image
                  src={inspirationSection.images[0].src}
                  alt={inspirationSection.images[0].alt[language]}
                  fill
                  sizes="(max-width: 900px) 100vw, 24vw"
                  className="case-study-image"
                  quality={86}
                  loading="lazy"
                />
              </div>

              <div className="case-study-media-card case-study-media-card-wide">
                <Image
                  src={inspirationSection.images[1].src}
                  alt={inspirationSection.images[1].alt[language]}
                  fill
                  sizes="(max-width: 900px) 100vw, 38vw"
                  className="case-study-image"
                  quality={86}
                  loading="lazy"
                />
              </div>
            </section>

            <section className="case-study-panel case-study-gallery-panel" lang={language}>
              <div className="case-study-media-card case-study-media-card-large">
                <Image
                  src={conceptSection.images[0].src}
                  alt={conceptSection.images[0].alt[language]}
                  fill
                  sizes="(max-width: 900px) 100vw, 42vw"
                  className="case-study-image"
                  quality={86}
                  loading="lazy"
                />
              </div>

              <div className="case-study-gallery-stack">
                <div
                  className="case-study-copy-flow case-study-copy-flow-strong"
                  dir={isArabic ? "rtl" : "ltr"}
                  lang={language}
                >
                  <span className="case-study-section-label">
                    {conceptSection.label[language]}
                  </span>
                  <p>{conceptSection.text[language]}</p>
                </div>

                {conceptSecondaryImage?.src ? (
                  <div className="case-study-media-card case-study-media-card-compact">
                    <Image
                      src={conceptSecondaryImage.src}
                      alt={conceptSecondaryImageAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 28vw"
                      className="case-study-image"
                      quality={86}
                      loading="lazy"
                    />
                  </div>
                ) : null}
              </div>
            </section>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

