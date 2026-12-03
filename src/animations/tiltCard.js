/**
 * 3D Perspective Tilt + Specular Sheen (Aceternity 3D Card / 21st.dev adaptation)
 * Pure GPU transform + CSS custom properties, disabled on touch or reduced motion.
 */
import { prefersReducedMotion } from "./motionEngine.js";

export function bindCardTilt(element, maxDeg = 5.5) {
  if (
    !element ||
    prefersReducedMotion() ||
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return () => {};
  }

  let raf = 0;
  let targetRx = 0;
  let targetRy = 0;
  let currentRx = 0;
  let currentRy = 0;

  const tick = () => {
    currentRx += (targetRx - currentRx) * 0.16;
    currentRy += (targetRy - currentRy) * 0.16;

    element.style.transform = `perspective(1000px) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;

    if (
      Math.abs(targetRx - currentRx) > 0.03 ||
      Math.abs(targetRy - currentRy) > 0.03
    ) {
      raf = requestAnimationFrame(tick);
    } else {
      if (targetRx === 0 && targetRy === 0) element.style.transform = "";
      raf = 0;
    }
  };

  const onMove = (e) => {
    const rect = element.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    targetRy = px * maxDeg * 2;
    targetRx = -py * maxDeg * 2;
    element.style.setProperty("--glare-x", `${((px + 0.5) * 100).toFixed(1)}%`);
    element.style.setProperty("--glare-y", `${((py + 0.5) * 100).toFixed(1)}%`);
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const onLeave = () => {
    targetRx = 0;
    targetRy = 0;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  element.addEventListener("pointermove", onMove);
  element.addEventListener("pointerleave", onLeave);

  return () => {
    if (raf) cancelAnimationFrame(raf);
    element.removeEventListener("pointermove", onMove);
    element.removeEventListener("pointerleave", onLeave);
    element.style.transform = "";
  };
}
