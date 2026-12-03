/**
 * Smooth offset-aware scrolling that respects prefers-reduced-motion.
 */

export function scrollToTarget(selector) {
  if (!selector || !selector.startsWith("#")) return;
  const target = document.querySelector(selector);
  if (!target) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const navOffset = 32;
  const top =
    target.getBoundingClientRect().top + window.scrollY - (selector === "#home" ? 0 : navOffset);

  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReduced ? "auto" : "smooth",
  });
}

export function bindSmoothAnchors(root = document) {
  const handler = (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    scrollToTarget(href);
    if (history.replaceState) {
      history.replaceState(null, "", href);
    }
  };

  root.addEventListener("click", handler);
  return () => root.removeEventListener("click", handler);
}
