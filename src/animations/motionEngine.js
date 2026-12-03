/**
 * Centralized Motion Engine (motion.dev)
 * Handles reduced-motion checks, scroll-triggered reveals, and staggered lists.
 */
import { animate, inView, stagger } from "motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Observes all [data-reveal] elements and animates them smoothly into place.
 * Supports grouped staggers via [data-stagger-group].
 * @param {HTMLElement|Document} root
 * @returns {Function} cleanup
 */
export function initScrollReveals(root = document) {
  const cleanups = [];
  const reduced = prefersReducedMotion();

  if (reduced) {
    root.querySelectorAll("[data-reveal]").forEach((node) => {
      node.classList.add("is-revealed");
    });
    return () => {};
  }

  // Grouped staggered items
  const groups = root.querySelectorAll("[data-stagger-group]");
  groups.forEach((group) => {
    const items = Array.from(group.querySelectorAll("[data-reveal]"));
    if (!items.length) return;

    const stop = inView(
      group,
      () => {
        animate(
          items,
          { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] },
          {
            duration: 0.48,
            delay: stagger(0.055),
            ease: EDITORIAL_EASE,
          }
        );
        items.forEach((el) => el.classList.add("is-revealed"));
      },
      { amount: 0.12 }
    );
    cleanups.push(stop);
  });

  // Standalone [data-reveal] elements not inside a stagger group
  const standalone = Array.from(root.querySelectorAll("[data-reveal]")).filter(
    (node) => !node.closest("[data-stagger-group]")
  );

  standalone.forEach((node) => {
    const stop = inView(
      node,
      () => {
        animate(
          node,
          { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] },
          { duration: 0.5, ease: EDITORIAL_EASE }
        );
        node.classList.add("is-revealed");
      },
      { amount: 0.14 }
    );
    cleanups.push(stop);
  });

  return () => {
    cleanups.forEach((fn) => {
      if (typeof fn === "function") fn();
    });
  };
}
