/**
 * Architectural Nib + GPU Corner-Snap Magnetic Bracket Cursor
 * Hovers smoothly frame the exact bounding box of any interactive control
 * using pure translate3d without blocking text inside cards or buttons.
 */
import { prefersReducedMotion } from "./motionEngine.js";

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], [role="switch"], .cert-showcase-btn, .bento-tile';

export function initCustomCursor() {
  if (
    prefersReducedMotion() ||
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return () => {};
  }

  const layer = document.createElement("div");
  layer.className = "cursor-layer";
  layer.setAttribute("aria-hidden", "true");

  const nib = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  nib.setAttribute("class", "cursor-nib");
  nib.setAttribute("viewBox", "0 0 24 24");
  nib.innerHTML = `
    <path class="cursor-nib-fill" d="M4 3L19 10.5L12.2 12.6L10.1 19.5L4 3Z"/>
    <circle class="cursor-nib-tip" cx="4.5" cy="3.5" r="2"/>
  `;

  const tl = document.createElement("span");
  tl.className = "cursor-bracket cursor-bracket--tl";
  const tr = document.createElement("span");
  tr.className = "cursor-bracket cursor-bracket--tr";
  const bl = document.createElement("span");
  bl.className = "cursor-bracket cursor-bracket--bl";
  const br = document.createElement("span");
  br.className = "cursor-bracket cursor-bracket--br";

  layer.append(tl, tr, bl, br, nib);
  document.body.appendChild(layer);
  document.body.classList.add("has-custom-cursor");

  let mouseX = -100;
  let mouseY = -100;
  let pressed = false;
  let snappedTarget = null;
  let rafId = 0;

  // Current interpolated bounding box for the 4 corner brackets
  const box = { l: -100, t: -100, r: -80, b: -80 };
  const targetBox = { l: -100, t: -100, r: -80, b: -80 };

  const tick = () => {
    if (snappedTarget && document.contains(snappedTarget)) {
      const rect = snappedTarget.getBoundingClientRect();
      const pad = pressed ? 1 : 5;
      targetBox.l = rect.left - pad;
      targetBox.t = rect.top - pad;
      targetBox.r = rect.right + pad;
      targetBox.b = rect.bottom + pad;
    } else {
      targetBox.l = mouseX - 10;
      targetBox.t = mouseY - 10;
      targetBox.r = mouseX + 10;
      targetBox.b = mouseY + 10;
    }

    const ease = 0.28;
    box.l += (targetBox.l - box.l) * ease;
    box.t += (targetBox.t - box.t) * ease;
    box.r += (targetBox.r - box.r) * ease;
    box.b += (targetBox.b - box.b) * ease;

    const nibScale = pressed ? 0.86 : 1;
    nib.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${nibScale})`;

    tl.style.transform = `translate3d(${box.l.toFixed(1)}px, ${box.t.toFixed(1)}px, 0)`;
    tr.style.transform = `translate3d(${(box.r - 11).toFixed(1)}px, ${box.t.toFixed(1)}px, 0)`;
    bl.style.transform = `translate3d(${box.l.toFixed(1)}px, ${(box.b - 11).toFixed(1)}px, 0)`;
    br.style.transform = `translate3d(${(box.r - 11).toFixed(1)}px, ${(box.b - 11).toFixed(1)}px, 0)`;

    const delta =
      Math.abs(targetBox.l - box.l) +
      Math.abs(targetBox.t - box.t) +
      Math.abs(targetBox.r - box.r) +
      Math.abs(targetBox.b - box.b);

    if (delta > 0.35 || snappedTarget) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  };

  const startTick = () => {
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  const onMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    layer.classList.add("is-visible");

    const target = e.target;
    if (target instanceof Element) {
      const themeDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      const darkSurface =
        themeDark ||
        Boolean(
          target.closest(
            ".section-dark, .project-plate, .bento-tile--dark, .dial-stage, .calling-card, .mobile-drawer"
          )
        );
      layer.classList.toggle("is-dark", darkSurface);

      const nativeControl = Boolean(target.closest(".resume-fire, .pullcord-widget"));
      layer.classList.toggle("is-native-control", nativeControl);
      const excluded = nativeControl || Boolean(target.closest(".nav-root"));
      layer.classList.toggle("is-bracket-excluded", excluded);
      const match = excluded ? null : target.closest(INTERACTIVE_SELECTOR);
      if (match !== snappedTarget) {
        snappedTarget = match;
        layer.classList.toggle("is-snapped", Boolean(snappedTarget));
      }
    }

    startTick();
  };

  const onDown = () => {
    pressed = true;
    startTick();
  };

  const onUp = () => {
    pressed = false;
    startTick();
  };

  const onLeave = () => {
    snappedTarget = null;
    layer.classList.remove("is-visible", "is-snapped", "is-bracket-excluded", "is-native-control");
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  document.addEventListener("mouseleave", onLeave);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    document.removeEventListener("mouseleave", onLeave);
    document.body.classList.remove("has-custom-cursor");
    layer.remove();
  };
}
