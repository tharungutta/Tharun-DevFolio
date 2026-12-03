/**
 * Cursor Spotlight Aperture (Adapted from Aceternity Spotlight & Motion Primitives)
 * Updates CSS variables --spot-x and --spot-y without touching DOM layout.
 */
import { prefersReducedMotion } from "./motionEngine.js";

export function bindSpotlight(container) {
  if (
    !container ||
    prefersReducedMotion() ||
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return () => {};
  }

  const onMove = (event) => {
    const rect = container.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    container.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
    container.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
    container.classList.add("has-spotlight");
  };

  const onLeave = () => {
    container.classList.remove("has-spotlight");
  };

  container.addEventListener("pointermove", onMove);
  container.addEventListener("pointerleave", onLeave);

  return () => {
    container.removeEventListener("pointermove", onMove);
    container.removeEventListener("pointerleave", onLeave);
  };
}
