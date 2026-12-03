/**
 * Per-Section Architectural Background Animations
 * Hero combines Magic UI Interactive Grid Pattern + Aceternity Background Beams + React Bits Threads.
 * All animations pause off-screen via IntersectionObserver and honor prefers-reduced-motion.
 */
import { animate as animeAnimate, stagger as animeStagger } from "animejs";
import { prefersReducedMotion } from "./motionEngine.js";

/**
 * Hero Dual-Layer Background:
 * 1) Interactive Architectural Square Grid Canvas (lights up geometric cells on pointer trail + ambient pulses)
 * 2) Sweeping SVG Background Beams (Aceternity Background Beams + React Bits Threads) driven by Anime.js
 * @param {HTMLElement} heroSection
 */
export function initHeroCanvas(heroSection) {
  if (!heroSection) return () => {};

  const reduced = prefersReducedMotion();

  // Layer A: Flowing Architectural SVG Beams & Threads
  const beamSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  beamSvg.setAttribute("class", "hero-beams-svg");
  beamSvg.setAttribute("viewBox", "0 0 1440 900");
  beamSvg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  beamSvg.setAttribute("aria-hidden", "true");
  beamSvg.innerHTML = `
    <g fill="none">
      <path class="hero-beam-track" d="M -80 180 C 320 60, 740 310, 1520 120" stroke="rgba(24,22,19,0.07)" stroke-width="1"/>
      <path class="hero-beam-track" d="M -100 560 C 360 720, 920 340, 1540 520" stroke="rgba(24,22,19,0.07)" stroke-width="1"/>
      <path class="hero-beam-track" d="M 240 -40 C 520 260, 820 560, 1280 940" stroke="rgba(184,62,37,0.08)" stroke-width="1"/>

      <path class="hero-beam-pulse" d="M -80 180 C 320 60, 740 310, 1520 120" stroke="#B83E25" stroke-width="1.6" stroke-linecap="round"/>
      <path class="hero-beam-pulse" d="M -100 560 C 360 720, 920 340, 1540 520" stroke="#181613" stroke-width="1.4" stroke-linecap="round"/>
      <path class="hero-beam-pulse" d="M 240 -40 C 520 260, 820 560, 1280 940" stroke="#B83E25" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  `;
  heroSection.prepend(beamSvg);

  // Layer B: Interactive Architectural Grid Canvas
  const canvas = document.createElement("canvas");
  canvas.className = "bg-canvas-layer";
  canvas.setAttribute("aria-hidden", "true");
  heroSection.prepend(canvas);

  if (reduced) {
    return () => {
      beamSvg.remove();
      canvas.remove();
    };
  }

  // Animate SVG Beams via Anime.js
  const pulsePaths = Array.from(beamSvg.querySelectorAll(".hero-beam-pulse"));
  pulsePaths.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `140 ${len}`;
    p.style.strokeDashoffset = "140";
    p.style.opacity = "0.65";
  });

  const beamAnim = animeAnimate(pulsePaths, {
    strokeDashoffset: [140, (el) => -(el.getTotalLength() + 140)],
    duration: 5400,
    delay: animeStagger(1200),
    loop: true,
    ease: "inOutSine",
  });

  // Interactive Square Grid + Ambient Shimmer Tiles
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => beamAnim.pause?.();

  const CELL = 52;
  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let dpr = 1;
  let rafId = 0;
  let visible = true;
  let lastDraw = 0;
  const activeCells = new Map(); // key "c,r" -> { alpha, accent }

  const resize = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = heroSection.clientWidth;
    height = heroSection.clientHeight;
    cols = Math.ceil(width / CELL) + 1;
    rows = Math.ceil(height / CELL) + 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  let ambientTimer = 0;
  const seedAmbientCell = () => {
    if (!visible || document.hidden || !cols || !rows) return;
    const c = Math.floor(Math.random() * cols);
    const r = Math.floor(Math.random() * rows);
    activeCells.set(`${c},${r}`, { alpha: 0.22, accent: Math.random() > 0.55 });
  };

  const render = (now) => {
    rafId = requestAnimationFrame(render);
    if (!visible || now - lastDraw < 33) return;
    lastDraw = now;

    ctx.clearRect(0, 0, width, height);

    // Subtle Architectural Grid Lines
    ctx.strokeStyle = "rgba(24, 22, 19, 0.045)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += CELL) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = 0; y <= height; y += CELL) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();

    // Glowing & Decaying Interactive Cells
    for (const [key, cell] of activeCells.entries()) {
      const [c, r] = key.split(",").map(Number);
      const x = c * CELL + 1;
      const y = r * CELL + 1;
      ctx.fillStyle = cell.accent
        ? `rgba(184, 62, 37, ${cell.alpha.toFixed(3)})`
        : `rgba(24, 22, 19, ${(cell.alpha * 0.55).toFixed(3)})`;
      ctx.fillRect(x, y, CELL - 1, CELL - 1);

      cell.alpha *= 0.935;
      if (cell.alpha < 0.012) {
        activeCells.delete(key);
      }
    }
  };

  const onMove = (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const c = Math.floor(x / CELL);
    const r = Math.floor(y / CELL);
    activeCells.set(`${c},${r}`, { alpha: 0.28, accent: true });
    // Soft neighbors
    if (c + 1 < cols) activeCells.set(`${c + 1},${r}`, { alpha: 0.14, accent: false });
    if (r + 1 < rows) activeCells.set(`${c},${r + 1}`, { alpha: 0.14, accent: false });
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
    },
    { threshold: 0.05 }
  );

  resize();
  io.observe(heroSection);
  ambientTimer = window.setInterval(seedAmbientCell, 420);
  window.addEventListener("resize", resize, { passive: true });
  heroSection.addEventListener("pointermove", onMove);
  rafId = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(rafId);
    clearInterval(ambientTimer);
    beamAnim.pause?.();
    io.disconnect();
    window.removeEventListener("resize", resize);
    heroSection.removeEventListener("pointermove", onMove);
  };
}

/**
 * Adds declarative architectural background layers to About, Skills, Projects, Journey & Contact.
 */
export function attachSectionBackdrops() {
  const about = document.getElementById("about");
  if (about && !about.querySelector(".about-bg-marquee")) {
    const bg = document.createElement("div");
    bg.className = "about-bg-marquee";
    bg.setAttribute("aria-hidden", "true");
    bg.innerHTML = `
      <div class="bg-band bg-band--a">ENGINEER BY EDUCATION · DEVELOPER BY PASSION · JAVA FULL STACK ·</div>
      <div class="bg-band bg-band--b">CREATIVE THINKER · PROBLEM SOLVER · DETAIL-ORIENTED · SRM 2026 ·</div>
    `;
    about.prepend(bg);
  }

  const skills = document.getElementById("skills");
  if (skills && !skills.querySelector(".skills-bg-radar")) {
    const bg = document.createElement("div");
    bg.className = "skills-bg-radar";
    bg.setAttribute("aria-hidden", "true");
    bg.innerHTML = `<div class="radar-sweep"></div><div class="radar-grid"></div>`;
    skills.prepend(bg);
  }

  const projects = document.getElementById("projects");
  if (projects && !projects.querySelector(".projects-bg-draft")) {
    const bg = document.createElement("div");
    bg.className = "projects-bg-draft";
    bg.setAttribute("aria-hidden", "true");
    projects.prepend(bg);
  }

  const journey = document.getElementById("journey");
  if (journey && !journey.querySelector(".journey-bg-dots")) {
    const bg = document.createElement("div");
    bg.className = "journey-bg-dots";
    bg.setAttribute("aria-hidden", "true");
    journey.prepend(bg);
  }

  const contact = document.getElementById("contact");
  if (contact && !contact.querySelector(".contact-bg-horizon")) {
    const bg = document.createElement("div");
    bg.className = "contact-bg-horizon";
    bg.setAttribute("aria-hidden", "true");
    bg.innerHTML = `
      <svg class="contact-orbit-svg" viewBox="0 0 600 600" fill="none">
        <circle cx="300" cy="300" r="180" stroke="rgba(244,240,232,0.06)" stroke-dasharray="4 8"/>
        <circle cx="300" cy="300" r="260" stroke="rgba(224,93,65,0.09)" stroke-dasharray="2 10"/>
      </svg>
      <span class="contact-watermark">TG</span>
    `;
    contact.prepend(bg);
  }
}
