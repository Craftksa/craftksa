export function setupFloatingPageMenu({ signal } = {}) {
  const pageMenuCard = document.getElementById("pageMenuCard");

  enableMenuDrag(pageMenuCard, pageMenuCard?.querySelector(".menu-header"), signal);
}

let nextFloatingCardZIndex = 30;

function bringCardToFront(card) {
  if (!card) return;

  nextFloatingCardZIndex += 1;
  card.style.zIndex = String(nextFloatingCardZIndex);
}

function enableMenuDrag(card, handle, signal) {
  if (!card || !handle) return;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let startLeft = 0;
  let startTop = 0;

  function clampPosition(left, top) {
    const maxLeft = Math.max(0, window.innerWidth - card.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - card.offsetHeight);

    return {
      left: Math.min(Math.max(left, 0), maxLeft),
      top: Math.min(Math.max(top, 0), maxTop),
    };
  }

  function onPointerMove(event) {
    if (!isDragging) return;

    const clamped = clampPosition(
      startLeft + (event.clientX - startX),
      startTop + (event.clientY - startY)
    );

    card.style.left = `${clamped.left}px`;
    card.style.top = `${clamped.top}px`;
    card.style.right = "auto";
  }

  function onPointerUp() {
    isDragging = false;
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerup", onPointerUp);
  }

  handle.addEventListener(
    "pointerdown",
    (event) => {
      if (event.button !== 0) return;

      bringCardToFront(card);

      const rect = card.getBoundingClientRect();
      isDragging = true;
      startX = event.clientX;
      startY = event.clientY;
      startLeft = rect.left;
      startTop = rect.top;

      card.style.left = `${rect.left}px`;
      card.style.top = `${rect.top}px`;
      card.style.right = "auto";

      document.addEventListener("pointermove", onPointerMove);
      document.addEventListener("pointerup", onPointerUp);
    },
    { signal }
  );

  card.addEventListener(
    "pointerdown",
    () => {
      bringCardToFront(card);
    },
    { capture: true, signal }
  );

  window.addEventListener(
    "resize",
    () => {
      const rect = card.getBoundingClientRect();
      const clamped = clampPosition(rect.left, rect.top);
      card.style.left = `${clamped.left}px`;
      card.style.top = `${clamped.top}px`;
      card.style.right = "auto";
    },
    { signal }
  );
}
