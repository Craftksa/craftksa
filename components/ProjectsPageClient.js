"use client";

import { useEffect } from "react";
import Image from "next/image";
import PageMenuCard from "./PageMenuCard";
import SiteLogo from "./SiteLogo";
import { setupFloatingPageMenu } from "./pageMenuBehavior";

const projects = [
  {
    title: "ÙÙŠÙ„Ø§ ÙØ§Ø®Ø±Ø©",
    image: {
      src: "/assets/images/project01.jpg",
      width: 7680,
      height: 4785,
    },
  },
  {
    title: "ÙÙŠÙ„Ø§ Ø³ÙƒÙ†ÙŠØ© ÙØ§Ø®Ø±Ø© Ø¨ØªØµÙ…ÙŠÙ… Ø¹ØµØ±ÙŠ",
    image: {
      src: "/assets/images/project02.jpg",
      width: 7680,
      height: 5114,
    },
  },
  {
    title: "Ù‚ØµØ± ÙØ§Ø®Ø± Ø¨ØªØµÙ…ÙŠÙ… Ø¹ØµØ±ÙŠ",
    image: {
      src: "/assets/images/project03.jpg",
      width: 7680,
      height: 5120,
    },
  },
  {
    title: "Ù‚ØµØ± Ø³ÙƒÙ†ÙŠ ÙØ§Ø®Ø± Ø¨ØªØµÙ…ÙŠÙ… Ø¹ØµØ±ÙŠ",
    image: {
      src: "/assets/images/project04.jpg",
      width: 7680,
      height: 5090,
    },
  },
];

export default function ProjectsPageClient() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const projectsViewport = document.getElementById("projectsViewport");
    const projectsPrevBtn = document.getElementById("projectsPrevBtn");
    const projectsNextBtn = document.getElementById("projectsNextBtn");

    if (!projectsViewport || !projectsPrevBtn || !projectsNextBtn) {
      return () => controller.abort();
    }

    setupFloatingPageMenu({ signal });

    let activeProjectIndex = 0;
    let currentProjectPosition = 0;
    let isGalleryDragging = false;
    let dragStartX = 0;
    let dragStartPosition = 0;
    let wasDragging = false;
    let animationFrameId = 0;
    let pressedCardIndex = null;

    const projectCards = Array.from(
      projectsViewport.querySelectorAll(".project-card")
    );

    projectCards.forEach((card, index) => {
      card.addEventListener(
        "click",
        () => {
          if (wasDragging) return;
          animateToProject(index);
        },
        { signal }
      );
    });

    function normalizePosition(value) {
      const total = projectCards.length;
      return ((value % total) + total) % total;
    }

    function getCircularOffset(index, position, total) {
      let offset = index - position;
      const half = total / 2;

      if (offset > half) {
        offset -= total;
      } else if (offset < -half) {
        offset += total;
      }

      return offset;
    }

    function getNearestProjectIndex(position) {
      return Math.round(normalizePosition(position)) % projectCards.length;
    }

    function getAnimationTarget(targetIndex) {
      const total = projectCards.length;
      let delta = targetIndex - currentProjectPosition;

      if (delta > total / 2) {
        delta -= total;
      } else if (delta < -total / 2) {
        delta += total;
      }

      return currentProjectPosition + delta;
    }

    function updateGallery(position = currentProjectPosition) {
      const viewportWidth = projectsViewport.clientWidth;
      const step =
        window.innerWidth <= 900
          ? Math.min(viewportWidth * 0.29, 96)
          : Math.min(viewportWidth * 0.26, 268);
      const nearestIndex = getNearestProjectIndex(position);

      projectCards.forEach((card, index) => {
        const offset = getCircularOffset(index, position, projectCards.length);
        const distance = Math.abs(offset);
        const isActive = nearestIndex === index;
        const isVisible = distance < 1.45;

        let translateX = 0;
        let translateY = 0;
        let scale = 1;
        let opacity = 1;
        let brightness = 1;
        let saturation = 1;
        let zIndex = 30;

        const clampedDistance = Math.min(distance, 1.4);
        translateX = offset * step;
        translateY = clampedDistance * (window.innerWidth <= 900 ? 8 : 18);
        scale = 1 - clampedDistance * (window.innerWidth <= 900 ? 0.11 : 0.1);
        opacity = 1 - clampedDistance * (window.innerWidth <= 900 ? 0.74 : 0.62);
        brightness = 1 - clampedDistance * 0.26;
        saturation = 1 - clampedDistance * 0.18;
        zIndex = Math.round(30 - clampedDistance * 10);

        if (!isVisible) {
          translateX = offset > 0 ? step * 1.55 : step * -1.55;
          translateY = window.innerWidth <= 900 ? 10 : 24;
          scale = window.innerWidth <= 900 ? 0.84 : 0.82;
          opacity = 0;
          brightness = 0.64;
          saturation = 0.74;
          zIndex = 10;
        }

        card.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`;
        card.style.opacity = opacity;
        card.style.zIndex = String(zIndex);
        card.style.filter = `brightness(${brightness}) saturate(${saturation})`;
        card.classList.toggle("is-active", isActive);
        card.classList.toggle("is-hidden", !isVisible);
        card.setAttribute("aria-hidden", isVisible ? "false" : "true");
      });

      activeProjectIndex = nearestIndex;
    }

    function animateToProject(targetIndex) {
      cancelAnimationFrame(animationFrameId);
      const startPosition = currentProjectPosition;
      const endPosition = getAnimationTarget(targetIndex);
      const startTime = performance.now();
      const duration = 520;

      function stepAnimation(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        currentProjectPosition =
          startPosition + (endPosition - startPosition) * eased;
        updateGallery();

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(stepAnimation);
          return;
        }

        currentProjectPosition = normalizePosition(targetIndex);
        updateGallery();
      }

      animationFrameId = requestAnimationFrame(stepAnimation);
    }

    projectsPrevBtn.addEventListener(
      "click",
      () => {
        animateToProject((activeProjectIndex - 1 + projects.length) % projects.length);
      },
      { signal }
    );

    projectsNextBtn.addEventListener(
      "click",
      () => {
        animateToProject((activeProjectIndex + 1) % projects.length);
      },
      { signal }
    );

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "ArrowLeft") {
          animateToProject((activeProjectIndex - 1 + projects.length) % projects.length);
        } else if (event.key === "ArrowRight") {
          animateToProject((activeProjectIndex + 1) % projects.length);
        }
      },
      { signal }
    );

    function getDragUnit() {
      const viewportWidth = projectsViewport.clientWidth;
      return window.innerWidth <= 900
        ? Math.min(viewportWidth * 0.34, 118)
        : Math.min(viewportWidth * 0.26, 268);
    }

    function onGalleryPointerDown(event) {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      cancelAnimationFrame(animationFrameId);
      isGalleryDragging = true;
      wasDragging = false;
      pressedCardIndex =
        event.target instanceof Element
          ? event.target.closest(".project-card")?.getAttribute("data-index") ?? null
          : null;
      dragStartX = event.clientX;
      dragStartPosition = currentProjectPosition;
      projectsViewport.classList.add("is-dragging");
      projectsViewport.setPointerCapture(event.pointerId);
    }

    function onGalleryPointerMove(event) {
      if (!isGalleryDragging) return;

      const deltaX = event.clientX - dragStartX;
      if (Math.abs(deltaX) > 6) {
        wasDragging = true;
      }

      currentProjectPosition = dragStartPosition - deltaX / getDragUnit();
      updateGallery();
    }

    function onGalleryPointerUp(event) {
      if (!isGalleryDragging) return;

      isGalleryDragging = false;
      projectsViewport.classList.remove("is-dragging");
      if (projectsViewport.hasPointerCapture(event.pointerId)) {
        projectsViewport.releasePointerCapture(event.pointerId);
      }

      const snappedIndex = getNearestProjectIndex(currentProjectPosition);
      const targetIndex =
        !wasDragging && pressedCardIndex !== null
          ? Number(pressedCardIndex)
          : snappedIndex;

      animateToProject(targetIndex);
      pressedCardIndex = null;

      window.setTimeout(() => {
        wasDragging = false;
      }, 40);
    }

    projectsViewport.addEventListener("pointerdown", onGalleryPointerDown, { signal });
    projectsViewport.addEventListener("pointermove", onGalleryPointerMove, { signal });
    projectsViewport.addEventListener("pointerup", onGalleryPointerUp, { signal });
    projectsViewport.addEventListener("pointercancel", onGalleryPointerUp, { signal });

    function resetProjectsGallery() {
      activeProjectIndex = 0;
      currentProjectPosition = 0;
      updateGallery();
    }

    window.addEventListener("resize", updateGallery, { signal });
    window.addEventListener("pageshow", resetProjectsGallery, { signal });
    resetProjectsGallery();

    return () => {
      cancelAnimationFrame(animationFrameId);
      controller.abort();
    };
  }, []);

  return (
    <>
      <SiteLogo />
      <PageMenuCard />

      <main className="projects-hero">
        <div className="projects-shell">
          <section className="projects-stage" aria-label="Projects gallery">
            <button
              className="nav-arrow arrow-left"
              id="projectsPrevBtn"
              aria-label="Previous project"
            ></button>
            <div className="projects-viewport" id="projectsViewport">
              {projects.map((project, index) => (
                <article
                  key={project.image.src}
                  className="project-card"
                  data-index={index}
                >
                  <Image
                    className="project-card-image"
                    src={project.image}
                    alt={project.title}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="(max-width: 900px) 258px, 452px"
                    quality={88}
                    priority={index === 0}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </article>
              ))}
            </div>
            <button
              className="nav-arrow arrow-right"
              id="projectsNextBtn"
              aria-label="Next project"
            ></button>
          </section>
        </div>
      </main>
    </>
  );
}
