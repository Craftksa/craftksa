"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ProjectCaseStudyOverlay from "./ProjectCaseStudyOverlay";
import SiteLogo from "./SiteLogo";
import { projects } from "./projectsData";

export default function ProjectsPageClient() {
  const language = "ar";
  const direction = "rtl";
  const projectsUi = {
    galleryLabel: "معرض المشاريع",
    previousProject: "المشروع السابق",
    nextProject: "المشروع التالي",
    openDetails: "عرض تفاصيل",
  };
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(null);
  const selectedProjectSlugRef = useRef(null);
  const activeProjectIndexRef = useRef(0);
  const wasDraggingRef = useRef(false);
  const animateToProjectRef = useRef(() => {});

  function openProject(index) {
    const project = projects[index];

    if (!project?.detail) {
      return;
    }

    selectedProjectSlugRef.current = project.slug;
    setSelectedProjectSlug(project.slug);
  }

  function closeProject() {
    selectedProjectSlugRef.current = null;
    setSelectedProjectSlug(null);
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const projectsViewport = document.getElementById("projectsViewport");
    const projectsPrevBtn = document.getElementById("projectsPrevBtn");
    const projectsNextBtn = document.getElementById("projectsNextBtn");
    const supportsPointerEvents = "PointerEvent" in window;

    if (!projectsViewport || !projectsPrevBtn || !projectsNextBtn) {
      return () => controller.abort();
    }
    let activeProjectIndex = 0;
    let currentProjectPosition = 0;
    let isGalleryDragging = false;
    let dragStartX = 0;
    let dragStartPosition = 0;
    let wasDragging = false;
    let animationFrameId = 0;
    let dragFrameId = 0;
    let resizeFrameId = 0;
    let pendingDragClientX = 0;
    let pressedCardIndex = null;
    let isMobileViewport = window.innerWidth <= 900;
    let galleryStep = 0;
    let dragUnit = 1;

    const projectCards = Array.from(projectsViewport.querySelectorAll(".project-card"));

    function refreshGalleryMetrics() {
      const viewportWidth = projectsViewport.clientWidth;
      isMobileViewport = window.innerWidth <= 900;
      galleryStep = isMobileViewport
        ? Math.min(viewportWidth * 0.29, 96)
        : Math.min(viewportWidth * 0.26, 268);
      dragUnit = Math.max(
        1,
        isMobileViewport
          ? Math.min(viewportWidth * 0.34, 118)
          : Math.min(viewportWidth * 0.26, 268)
      );
    }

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
        translateX = offset * galleryStep;
        translateY = clampedDistance * (isMobileViewport ? 8 : 18);
        scale = 1 - clampedDistance * (isMobileViewport ? 0.11 : 0.1);
        opacity = 1 - clampedDistance * (isMobileViewport ? 0.74 : 0.62);
        brightness = 1 - clampedDistance * 0.26;
        saturation = 1 - clampedDistance * 0.18;
        zIndex = Math.round(30 - clampedDistance * 10);

        if (!isVisible) {
          translateX = offset > 0 ? galleryStep * 1.55 : galleryStep * -1.55;
          translateY = isMobileViewport ? 10 : 24;
          scale = isMobileViewport ? 0.84 : 0.82;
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
      activeProjectIndexRef.current = nearestIndex;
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
        currentProjectPosition = startPosition + (endPosition - startPosition) * eased;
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

    animateToProjectRef.current = animateToProject;

    function showPreviousProject() {
      const targetIndex = (activeProjectIndex + 1) % projects.length;

      animateToProject(targetIndex);
    }

    function showNextProject() {
      const targetIndex = (activeProjectIndex - 1 + projects.length) % projects.length;

      animateToProject(targetIndex);
    }

    projectsPrevBtn.addEventListener(
      "click",
      () => {
        if (selectedProjectSlugRef.current) {
          return;
        }

        showPreviousProject();
      },
      { signal }
    );

    projectsNextBtn.addEventListener(
      "click",
      () => {
        if (selectedProjectSlugRef.current) {
          return;
        }

        showNextProject();
      },
      { signal }
    );

    document.addEventListener(
      "keydown",
      (event) => {
        if (selectedProjectSlugRef.current) {
          return;
        }

        if (event.key === "ArrowLeft") {
          showPreviousProject();
        } else if (event.key === "ArrowRight") {
          showNextProject();
        }
      },
      { signal }
    );

    function onGalleryPointerDown(event) {
      if (selectedProjectSlugRef.current) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const pointerPressedIndex =
        event.target instanceof Element
          ? event.target.closest(".project-card")?.getAttribute("data-index") ?? null
          : null;
      startGalleryDrag(event.clientX, pointerPressedIndex);
      projectsViewport.setPointerCapture(event.pointerId);
    }

    function startGalleryDrag(clientX, pressedIndex = null) {
      cancelAnimationFrame(animationFrameId);
      isGalleryDragging = true;
      wasDragging = false;
      wasDraggingRef.current = false;
      pressedCardIndex = pressedIndex;
      dragStartX = clientX;
      dragStartPosition = currentProjectPosition;
      projectsViewport.classList.add("is-dragging");
    }

    function updateGalleryDrag(clientX) {
      pendingDragClientX = clientX;

      if (dragFrameId) {
        return;
      }

      dragFrameId = requestAnimationFrame(() => {
        dragFrameId = 0;
        const deltaX = pendingDragClientX - dragStartX;
        if (Math.abs(deltaX) > 6) {
          wasDragging = true;
          wasDraggingRef.current = true;
        }

        currentProjectPosition = dragStartPosition + (deltaX / dragUnit);
        updateGallery();
      });
    }

    function finishGalleryDrag() {
      if (dragFrameId) {
        cancelAnimationFrame(dragFrameId);
        dragFrameId = 0;
        const deltaX = pendingDragClientX - dragStartX;
        if (Math.abs(deltaX) > 6) {
          wasDragging = true;
          wasDraggingRef.current = true;
        }
        currentProjectPosition = dragStartPosition + (deltaX / dragUnit);
        updateGallery();
      }

      isGalleryDragging = false;
      projectsViewport.classList.remove("is-dragging");

      const snappedIndex = getNearestProjectIndex(currentProjectPosition);
      const clickedIndex =
        !wasDragging && pressedCardIndex !== null ? Number(pressedCardIndex) : null;

      if (clickedIndex !== null) {
        if (clickedIndex === activeProjectIndex && projects[clickedIndex]?.detail) {
          animateToProject(clickedIndex);
          openProject(clickedIndex);
          pressedCardIndex = null;

          window.setTimeout(() => {
            wasDragging = false;
            wasDraggingRef.current = false;
          }, 40);
          return;
        }

        animateToProject(clickedIndex);
        pressedCardIndex = null;

        window.setTimeout(() => {
          wasDragging = false;
          wasDraggingRef.current = false;
        }, 40);
        return;
      }

      animateToProject(snappedIndex);
      pressedCardIndex = null;

      window.setTimeout(() => {
        wasDragging = false;
        wasDraggingRef.current = false;
      }, 40);
    }

    function onGalleryPointerMove(event) {
      if (!isGalleryDragging) return;
      updateGalleryDrag(event.clientX);
    }

    function onGalleryPointerUp(event) {
      if (!isGalleryDragging) return;
      if (projectsViewport.hasPointerCapture(event.pointerId)) {
        projectsViewport.releasePointerCapture(event.pointerId);
      }
      finishGalleryDrag();
    }

    function onGalleryTouchStart(event) {
      if (selectedProjectSlugRef.current) return;

      const touch = event.touches[0];
      if (!touch) return;

      const pressedIndex =
        event.target instanceof Element
          ? event.target.closest(".project-card")?.getAttribute("data-index") ?? null
          : null;

      startGalleryDrag(touch.clientX, pressedIndex);
    }

    function onGalleryTouchMove(event) {
      if (!isGalleryDragging) return;

      const touch = event.touches[0];
      if (!touch) return;

      event.preventDefault();
      updateGalleryDrag(touch.clientX);
    }

    function onGalleryTouchEnd() {
      if (!isGalleryDragging) return;
      finishGalleryDrag();
    }

    projectsViewport.addEventListener("pointerdown", onGalleryPointerDown, { signal });
    projectsViewport.addEventListener("pointermove", onGalleryPointerMove, { signal });
    projectsViewport.addEventListener("pointerup", onGalleryPointerUp, { signal });
    projectsViewport.addEventListener("pointercancel", onGalleryPointerUp, { signal });
    if (!supportsPointerEvents) {
      projectsViewport.addEventListener("touchstart", onGalleryTouchStart, {
        signal,
        passive: true,
      });
      projectsViewport.addEventListener("touchmove", onGalleryTouchMove, {
        signal,
        passive: false,
      });
      projectsViewport.addEventListener("touchend", onGalleryTouchEnd, { signal });
      projectsViewport.addEventListener("touchcancel", onGalleryTouchEnd, { signal });
    }

    function resetProjectsGallery() {
      activeProjectIndex = 0;
      currentProjectPosition = 0;
      refreshGalleryMetrics();
      updateGallery();
    }

    window.addEventListener(
      "resize",
      () => {
        if (resizeFrameId) {
          return;
        }

        resizeFrameId = requestAnimationFrame(() => {
          resizeFrameId = 0;
          refreshGalleryMetrics();
          updateGallery();
        });
      },
      { signal }
    );
    window.addEventListener("pageshow", resetProjectsGallery, { signal });
    refreshGalleryMetrics();
    resetProjectsGallery();

    return () => {
      cancelAnimationFrame(animationFrameId);
      cancelAnimationFrame(dragFrameId);
      cancelAnimationFrame(resizeFrameId);
      controller.abort();
    };
  }, [language]);

  useEffect(() => {
    function handleProjectDialogKeydown(event) {
      if (event.key === "Escape") {
        closeProject();
      }
    }

    if (!selectedProjectSlug) {
      return undefined;
    }

    document.addEventListener("keydown", handleProjectDialogKeydown);

    return () => {
      document.removeEventListener("keydown", handleProjectDialogKeydown);
    };
  }, [selectedProjectSlug]);

  const selectedProject =
    projects.find((project) => project.slug === selectedProjectSlug) ?? null;

  function handleProjectCardClick(index) {
    if (wasDraggingRef.current) {
      return;
    }

    if (index !== activeProjectIndexRef.current) {
      return;
    }

    if (projects[index]?.detail) {
      openProject(index);
    }
  }

  return (
    <>
      <SiteLogo />

      <main className="projects-hero" lang={language} dir={direction}>
        <div className="projects-shell" lang={language}>
          <section className="projects-stage" aria-label={projectsUi.galleryLabel} lang={language}>
            <button
              className="nav-arrow arrow-left"
              id="projectsPrevBtn"
              aria-label={projectsUi.previousProject}
            ></button>
            <div className="projects-viewport" id="projectsViewport" lang={language}>
              {projects.map((project, index) => {
                const localizedTitle = project.title[language];
                const projectCardCaption =
                  project.slug === "project-01"
                    ? {
                        title: "AL Aarid Private Palace",
                        subtitle: "",
                      }
                    : project.slug === "project-02"
                    ? {
                        title: project.detail?.heroOverlay?.title?.en || "Al Malqa Private Estate",
                        subtitle:
                          project.detail?.heroOverlay?.subtitle?.en || "Riyadh, Saudi Arabia",
                      }
                    : project.slug === "project-03"
                      ? {
                          title: "The Guest Residence",
                          subtitle: "",
                        }
                    : project.slug === "project-04"
                      ? {
                          title: "Hittin Residence",
                          subtitle: "",
                        }
                    : project.slug === "project-05"
                      ? {
                          title: "Private villa",
                          subtitle: "",
                        }
                    : project.slug === "project-06"
                      ? {
                          title: "Qassim Private Residence",
                          subtitle: "",
                        }
                    : project.slug === "project-07"
                      ? {
                          title: "Qassim palace",
                          subtitle: "",
                        }
                    : project.slug === "project-08"
                      ? {
                          title: "Private villa",
                          subtitle: "",
                        }
                    : project.slug === "project-09"
                      ? {
                          title: "Private villa",
                          subtitle: "",
                        }
                    : null;

                return (
                  <article
                    key={project.slug}
                    className={`project-card ${
                      project.slug === "project-02" ? "project-card-project-02" : ""
                    }`}
                    lang={language}
                    data-index={index}
                    tabIndex={0}
                    role="button"
                    aria-label={
                      project.detail
                        ? `${projectsUi.openDetails} ${localizedTitle}`
                        : localizedTitle
                    }
                    onClick={() => {
                      handleProjectCardClick(index);
                    }}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" && event.key !== " ") {
                        return;
                      }

                      event.preventDefault();

                      if (index !== activeProjectIndexRef.current) {
                        animateToProjectRef.current(index);
                        return;
                      }

                      if (project.detail) {
                        openProject(index);
                      }
                    }}
                  >
                    {project.image?.src ? (
                      <Image
                        className="project-card-image"
                        src={project.image}
                        alt={localizedTitle}
                        width={project.image.width}
                        height={project.image.height}
                        sizes="(max-width: 900px) 60vw, 452px"
                        quality={75}
                        priority={index === 0}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                    ) : null}
                    {projectCardCaption ? (
                      <span className="project-card-caption" lang="en" dir="ltr">
                        <span className="project-card-caption-title">{projectCardCaption.title}</span>
                        {projectCardCaption.subtitle ? (
                          <span className="project-card-caption-subtitle">
                            {projectCardCaption.subtitle}
                          </span>
                        ) : null}
                      </span>
                    ) : null}
                  </article>
                );
              })}
            </div>
            <button
              className="nav-arrow arrow-right"
              id="projectsNextBtn"
              aria-label={projectsUi.nextProject}
            ></button>
          </section>
        </div>
      </main>

      {selectedProject ? (
        <ProjectCaseStudyOverlay
          project={selectedProject}
          onClose={closeProject}
        />
      ) : null}
    </>
  );
}
