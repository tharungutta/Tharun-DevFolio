/**
 * Anime.js v4 SVG Stroke & Signal Pulse Choreography
 */
import { animate as animeAnimate, stagger as animeStagger } from "animejs";
import { inView } from "motion";
import { prefersReducedMotion } from "./motionEngine.js";

/**
 * Draws the custom TG monogram SVG strokes on initial load.
 * @param {SVGElement|null} svgRoot
 */
export function animateMonogramDraw(svgRoot) {
  if (!svgRoot || prefersReducedMotion()) return;
  const strokes = Array.from(svgRoot.querySelectorAll(".tg-stroke"));
  if (!strokes.length) return;

  strokes.forEach((path) => {
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
  });

  animeAnimate(strokes, {
    strokeDashoffset: [
      (el) => el.getTotalLength(),
      0,
    ],
    duration: 750,
    delay: animeStagger(120, { start: 120 }),
    ease: "outCubic",
  });
}

/**
 * Animates editorial SVG architectural line drawings when scrolled into view.
 * @param {SVGElement|null} svgRoot
 */
export function bindSvgLineDraw(svgRoot) {
  if (!svgRoot || prefersReducedMotion()) return () => {};

  const paths = Array.from(svgRoot.querySelectorAll("[data-draw-path]"));
  if (!paths.length) return () => {};

  paths.forEach((path) => {
    const len = typeof path.getTotalLength === "function" ? path.getTotalLength() : 120;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
  });

  const stop = inView(
    svgRoot,
    () => {
      animeAnimate(paths, {
        strokeDashoffset: [
          (el) => (typeof el.getTotalLength === "function" ? el.getTotalLength() : 120),
          0,
        ],
        duration: 950,
        delay: animeStagger(45),
        ease: "outQuart",
      });
    },
    { amount: 0.2 }
  );

  return stop;
}

/**
 * Triggers a directional light signal pulse along a specific Bezier SVG path
 * in the Frontend Skills Observatory.
 * @param {SVGPathElement|null} pulsePath
 */
export function pulseSkillBeam(pulsePath) {
  if (!pulsePath || prefersReducedMotion()) return;
  const len = pulsePath.getTotalLength();
  if (!len) return;

  const dash = Math.min(48, Math.max(24, len * 0.28));
  pulsePath.style.strokeDasharray = `${dash} ${len}`;
  pulsePath.style.strokeDashoffset = `${dash}`;
  pulsePath.style.opacity = "1";

  animeAnimate(pulsePath, {
    strokeDashoffset: [dash, -(len + dash)],
    duration: 720,
    ease: "inOutQuad",
    onComplete: () => {
      pulsePath.style.opacity = "0";
    },
  });
}
