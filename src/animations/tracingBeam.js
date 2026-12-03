/**
 * Scroll-Linked Tracing Beam (Adapted from Aceternity UI Tracing Beam)
 * Updates an SVG vertical progress path & beacon smoothly on scroll.
 */
import { prefersReducedMotion } from "./motionEngine.js";

export function bindTracingBeam(container, progressPath, beaconNode) {
  if (!container || !progressPath) return () => {};

  const syncGeometry = () => {
    const height = Math.max(240, container.offsetHeight);
    const d = `M 14 0 L 14 ${height}`;
    const track = container.querySelector(".tracing-track");
    if (track) track.setAttribute("d", d);
    progressPath.setAttribute("d", d);

    const svg = progressPath.closest("svg");
    if (svg) {
      svg.setAttribute("viewBox", `0 0 28 ${height}`);
      svg.style.height = `${height}px`;
    }

    const total = progressPath.getTotalLength();
    progressPath.style.strokeDasharray = `${total}`;
    return total;
  };

  let totalLength = syncGeometry();

  if (prefersReducedMotion()) {
    progressPath.style.strokeDashoffset = "0";
    if (beaconNode) beaconNode.style.transform = `translate3d(0, 0, 0)`;
    return () => {};
  }

  let rafPending = false;
  const update = () => {
    rafPending = false;
    const rect = container.getBoundingClientRect();
    const viewportMid = window.innerHeight * 0.58;
    const raw = (viewportMid - rect.top) / Math.max(1, rect.height);
    const progress = Math.max(0, Math.min(1, raw));

    progressPath.style.strokeDashoffset = `${totalLength * (1 - progress)}`;
    if (beaconNode) {
      const y = progress * Math.max(0, container.offsetHeight - 16);
      beaconNode.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    }
  };

  const onScroll = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(update);
    }
  };

  const onResize = () => {
    totalLength = syncGeometry();
    update();
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
  };
}
