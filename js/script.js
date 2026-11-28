const selectionField = document.querySelector("[data-selection-field]");
let pointerPosition;

selectionField.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") {
    return;
  }

  pointerPosition = { x: event.clientX, y: event.clientY };
  positionSelectionRing();
});

function positionSelectionRing() {
  const bounds = selectionField.getBoundingClientRect();
  selectionField.style.setProperty("--pointer-x", `${pointerPosition.x - bounds.left}px`);
  selectionField.style.setProperty("--pointer-y", `${pointerPosition.y - bounds.top}px`);
  selectionField.classList.add("is-tracking");
}

function clearSelectionRing() {
  pointerPosition = undefined;
  selectionField.classList.remove("is-tracking");
}

selectionField.addEventListener("pointerleave", clearSelectionRing);
selectionField.addEventListener("pointercancel", clearSelectionRing);
window.addEventListener("blur", clearSelectionRing);

const navigationLinks = [...document.querySelectorAll(".nav-list a")];
const sections = navigationLinks.map((link) => document.querySelector(link.hash));
let currentSection = "home";

function updateCurrentSection() {
  const center = window.innerHeight / 2;
  const visibleSection = sections.find((section) => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= center && center < bounds.bottom;
  });

  if (!visibleSection || visibleSection.id === currentSection) {
    return;
  }

  currentSection = visibleSection.id;
  navigationLinks.forEach((link) => {
    if (link.hash === `#${currentSection}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", () => {
  if (pointerPosition) {
    const elementUnderPointer = document.elementFromPoint(pointerPosition.x, pointerPosition.y);
    if (selectionField.contains(elementUnderPointer)) {
      positionSelectionRing();
    } else {
      clearSelectionRing();
    }
  }
  updateCurrentSection();
}, { passive: true });
window.addEventListener("resize", updateCurrentSection);
updateCurrentSection();
