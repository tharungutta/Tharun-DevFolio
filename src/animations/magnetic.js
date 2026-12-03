/**
 * Magnetic Cursor Pull (Adapted from React Bits Magnet & Motion Primitives)
 * Keeps motion disciplined (±7px max displacement) and disables on touch/reduced motion.
 */
import { prefersReducedMotion } from "./motionEngine.js";

/**
 * Attaches smooth magnetic pull to elements matching [data-magnetic].
 * @param {HTMLElement|Document} root
 * @returns {Function} cleanup
 */
export function initMagneticElements(root = document) {
  if (
    prefersReducedMotion() ||
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return () => {};
  }

  const elements = Array.from(root.querySelectorAll("[data-magnetic]"));
  const cleanups = [];

  elements.forEach((el) => {
    const strength = Number(el.dataset.magneticStrength || 0.24);
    const maxOffset = Number(el.dataset.magneticMax || 7);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

      if (
        Math.abs(targetX - currentX) > 0.05 ||
        Math.abs(targetY - currentY) > 0.05
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        el.style.transform =
          targetX === 0 && targetY === 0
            ? ""
            : `translate3d(${targetX}px, ${targetY}px, 0)`;
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      targetX = Math.max(-maxOffset, Math.min(maxOffset, dx * strength));
      targetY = Math.max(-maxOffset, Math.min(maxOffset, dy * strength));
      startLoop();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      startLoop();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    cleanups.push(() => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = "";
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
