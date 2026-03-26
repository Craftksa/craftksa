const englishMenuMarkup = `
  <a href="/">Home</a>
  <a href="/services">Services</a>
  <a href="/projects">Projects</a>
  <a href="/join-our-team">Join Our Team</a>
  <a href="/our-clients">Our Clients</a>
`;

const arabicMenuMarkup = `
  <a href="/">&#1575;&#1604;&#1585;&#1574;&#1610;&#1587;&#1610;&#1577;</a>
  <a href="/services">&#1575;&#1604;&#1582;&#1583;&#1605;&#1575;&#1578;</a>
  <a href="/projects">&#1575;&#1604;&#1605;&#1588;&#1575;&#1585;&#1610;&#1593;</a>
  <a href="/join-our-team">&#1575;&#1606;&#1590;&#1605; &#1604;&#1606;&#1575;</a>
  <a href="/our-clients">&#1593;&#1605;&#1604;&#1575;&#1572;&#1606;&#1575;</a>
`;

export function setupFloatingPageMenu({ signal } = {}) {
  const pageMenuLangToggle = document.getElementById("pageMenuLangToggle");
  const pageMenuLinks = document.getElementById("pageMenuLinks");
  const pageMenuCard = document.getElementById("pageMenuCard");

  if (pageMenuLangToggle && pageMenuLinks) {
    let isArabic = false;

    pageMenuLangToggle.addEventListener(
      "click",
      () => {
        isArabic = !isArabic;

        if (isArabic) {
          pageMenuLinks.innerHTML = arabicMenuMarkup;
          pageMenuLangToggle.textContent = "EN";
          pageMenuLinks.classList.add("rtl");
          return;
        }

        pageMenuLinks.innerHTML = englishMenuMarkup;
        pageMenuLangToggle.textContent = "AR";
        pageMenuLinks.classList.remove("rtl");
      },
      { signal }
    );
  }

  enableMenuDrag(pageMenuCard, pageMenuCard?.querySelector(".menu-header"), signal);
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
