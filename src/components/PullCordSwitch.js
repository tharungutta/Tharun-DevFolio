/**
 * Physical Pull-Cord Light Switch Component
 * Drag down or click to pull the cord with spring physics and toggle Dark Mode.
 */
import { animate as animeAnimate, createSpring } from "animejs";
import { el, svgEl } from "../utils/dom.js";
import { showToast } from "./Modal.js";

function playSwitchClickSound(isDark) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(isDark ? 320 : 520, now);
    osc.frequency.exponentialRampToValueAtTime(isDark ? 160 : 760, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  } catch {
    // Ignore audio context block
  }
}

export function renderPullCordSwitch() {
  const restY = 66;
  const line = svgEl("path", {
    class: "pullcord-line",
    d: `M 22 0 Q 22 ${restY * 0.5} 22 ${restY}`,
  });

  const handleGroup = svgEl(
    "g",
    { transform: `translate(22, ${restY})` },
    [
      svgEl("rect", {
        class: "pullcord-handle",
        x: "-7",
        y: "0",
        width: "14",
        height: "22",
        rx: "7",
      }),
      svgEl("circle", {
        class: "pullcord-filament",
        cx: "0",
        cy: "14",
        r: "3",
      }),
    ]
  );

  const svg = svgEl(
    "svg",
    {
      class: "pullcord-svg",
      viewBox: "0 0 44 120",
      role: "switch",
      tabindex: "0",
      "aria-label": "Pull cord to toggle dark mode",
      "aria-checked": "false",
      "data-cursor-badge": "PULL",
    },
    [line, handleGroup]
  );

  const hint = el("span", { className: "pullcord-hint", text: "Pull · Light / Dark" });
  const widget = el("div", { className: "pullcord-widget" }, [
    el("div", { className: "pullcord-mount", attrs: { "aria-hidden": "true" } }),
    svg,
    hint,
  ]);

  let isDark = false;
  const setTheme = (dark, notify = true) => {
    isDark = dark;
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    svg.setAttribute("aria-checked", String(dark));
    try {
      localStorage.setItem("tharun-theme", dark ? "dark" : "light");
    } catch {
      // Ignore storage failures
    }
    if (notify) {
      playSwitchClickSound(dark);
      showToast(dark ? "Darkroom Mode Activated" : "Warm Ivory Day Mode Activated");
    }
  };

  // Restore saved theme if set
  try {
    const saved = localStorage.getItem("tharun-theme");
    if (saved === "dark") setTheme(true, false);
  } catch {
    // Default light
  }

  const state = { x: 0, y: 0 };
  const renderGeometry = () => {
    const endX = 22 + state.x;
    const endY = restY + state.y;
    const ctrlX = 22 + state.x * 0.45;
    const ctrlY = endY * 0.52;
    line.setAttribute("d", `M 22 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`);
    handleGroup.setAttribute("transform", `translate(${endX.toFixed(1)}, ${endY.toFixed(1)})`);
  };

  const snapBack = () => {
    animeAnimate(state, {
      x: 0,
      y: 0,
      ease: createSpring({ stiffness: 260, damping: 12 }),
      onUpdate: renderGeometry,
    });
  };

  let dragging = false;
  let startX = 0;
  let startY = 0;
  let pulledDistance = 0;

  svg.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    pulledDistance = 0;
    svg.setPointerCapture(e.pointerId);
  });

  svg.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = Math.max(-16, Math.min(16, (e.clientX - startX) * 0.5));
    const dy = Math.max(-4, Math.min(36, e.clientY - startY));
    pulledDistance = Math.max(pulledDistance, dy);
    state.x = dx;
    state.y = dy;
    renderGeometry();
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    // Trigger toggle on either a real downward pull (>= 14px) or crisp click (< 4px move)
    if (pulledDistance >= 14 || pulledDistance < 4) {
      if (pulledDistance < 4) {
        state.y = 22;
        renderGeometry();
      }
      setTheme(!isDark, true);
    }
    snapBack();
  };

  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);
  svg.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      state.y = 22;
      renderGeometry();
      setTheme(!isDark, true);
      snapBack();
    }
  });

  return { element: widget, init: () => () => {} };
}
