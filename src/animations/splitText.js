/**
 * Split Text Reveal (Adapted from React Bits SplitText & Motion Primitives TextEffect)
 * Splits text by word into overflow-clipped spans and animates upward via Motion.
 */
import { animate, stagger } from "motion";
import { EDITORIAL_EASE, prefersReducedMotion } from "./motionEngine.js";

/**
 * Splits and animates an element's words on entrance.
 * @param {HTMLElement|null} element
 * @param {Object} [options]
 */
export function animateSplitWords(element, { delay = 0, staggerStep = 0.045 } = {}) {
  if (!element) return;
  const text = element.textContent.trim();
  if (!text) return;

  if (prefersReducedMotion()) return;

  const words = text.split(/\s+/);
  element.textContent = "";

  const inners = words.map((word, index) => {
    const outer = document.createElement("span");
    outer.className = "split-word";

    const inner = document.createElement("span");
    inner.className = "split-inner";
    inner.textContent = word;
    inner.style.opacity = "0";
    inner.style.transform = "translateY(105%)";

    outer.appendChild(inner);
    element.appendChild(outer);
    if (index < words.length - 1) {
      element.appendChild(document.createTextNode(" "));
    }
    return inner;
  });

  animate(
    inners,
    { opacity: [0, 1], transform: ["translateY(105%)", "translateY(0%)"] },
    {
      duration: 0.58,
      delay: stagger(staggerStep, { startDelay: delay }),
      ease: EDITORIAL_EASE,
    }
  );
}
