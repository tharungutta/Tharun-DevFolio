/**
 * Redesigned Journey & Approach Section
 * Interactive Milestone Index List + Anime.js Spring Engineering Dial
 */
import { animate as animeAnimate, createSpring } from "animejs";
import { el, svgEl } from "../utils/dom.js";
import { prefersReducedMotion } from "../animations/motionEngine.js";
import { JOURNEY_SECTION } from "../data/journey.js";

export function renderJourneySection() {
  const { index, eyebrow, headline, milestones, loop } = JOURNEY_SECTION;

  const header = el("header", { className: "section-header" }, [
    el("div", { className: "section-meta-row" }, [
      el("span", { className: "section-index", text: index }),
      el("span", { className: "section-divider-slash", text: "/" }),
      el("span", { text: eyebrow }),
    ]),
    el("h2", { className: "section-title", text: headline }),
    el("p", {
      className: "section-lead",
      text: "Click any milestone or rotate the engineering dial.",
    }),
  ]);

  const rail = el("div", { className: "journey-rail-wrap", attrs: { "aria-hidden": "true" } }, [
    el("div", { className: "journey-rail-fill" }),
  ]);

  // Left: Interactive Milestone Accordion
  const rowButtons = [];
  const selectMilestone = (idx) => {
    rowButtons.forEach((b, i) => {
      const active = i === idx;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-expanded", String(active));
    });
  };

  const accordion = el(
    "div",
    { className: "journey-accordion", attrs: { "data-reveal": "" } },
    milestones.map((m, idx) => {
      const btn = el(
        "button",
        {
          className: `journey-row${idx === 0 ? " is-active" : ""}`,
          attrs: { type: "button", "aria-expanded": String(idx === 0) },
          on: {
            click: () => selectMilestone(idx),
            mouseenter: () => selectMilestone(idx),
          },
        },
        [
          el("div", { className: "journey-row-head" }, [
            el("span", { className: "journey-row-title", text: m.title }),
            el("span", { className: "journey-row-period", text: m.period }),
          ]),
          el("div", { className: "journey-row-detail" }, [
            el("span", { text: m.org }),
            el("span", { className: "journey-row-badge", text: m.highlight }),
          ]),
        ]
      );
      rowButtons.push(btn);
      return btn;
    })
  );

  // Right: Interactive Engineering Physics Dial
  const needle = svgEl("g", { class: "dial-needle" }, [
    svgEl("line", {
      x1: "150",
      y1: "42",
      x2: "150",
      y2: "22",
      stroke: "#E05D41",
      "stroke-width": "3",
      "stroke-linecap": "round",
    }),
    svgEl("circle", { cx: "150", cy: "22", r: "5", fill: "#E05D41" }),
  ]);

  const dialSvg = svgEl(
    "svg",
    { class: "dial-svg", viewBox: "0 0 300 300", "aria-hidden": "true" },
    [
      svgEl("circle", {
        cx: "150",
        cy: "150",
        r: "128",
        fill: "none",
        stroke: "rgba(244,240,232,0.12)",
        "stroke-dasharray": "4 6",
      }),
      svgEl("circle", {
        cx: "150",
        cy: "150",
        r: "92",
        fill: "none",
        stroke: "rgba(244,240,232,0.08)",
      }),
      needle,
    ]
  );

  const stepNumEl = el("span", { className: "dial-step-num" });
  const stepNameEl = el("div", { className: "dial-step-name" });
  const stepDescEl = el("p", { className: "dial-step-desc" });
  const dialBtns = [];
  const dialState = { angle: 0 };

  const selectDialStep = (idx, animateSpin = true) => {
    const item = loop[idx];
    stepNumEl.textContent = `Phase ${item.step}`;
    stepNameEl.textContent = item.title;
    stepDescEl.textContent = item.detail;

    dialBtns.forEach((b, i) => {
      b.classList.toggle("is-active", i === idx);
    });

    const targetAngle = idx * 90;
    if (!animateSpin || prefersReducedMotion()) {
      dialState.angle = targetAngle;
      needle.style.transform = `rotate(${targetAngle}deg)`;
    } else {
      animeAnimate(dialState, {
        angle: targetAngle,
        ease: createSpring({ stiffness: 210, damping: 16 }),
        onUpdate: () => {
          needle.style.transform = `rotate(${dialState.angle.toFixed(1)}deg)`;
        },
      });
    }
  };

  const dialArena = el("div", { className: "dial-arena" }, [
    dialSvg,
    el("div", { className: "dial-center-readout" }, [
      stepNumEl,
      stepNameEl,
      stepDescEl,
    ]),
  ]);

  const quadRow = el(
    "div",
    { className: "dial-quadrants" },
    loop.map((item, idx) => {
      const btn = el("button", {
        className: "dial-btn",
        text: `${item.step} · ${item.title}`,
        attrs: { type: "button" },
        on: { click: () => selectDialStep(idx, true) },
      });
      dialBtns.push(btn);
      return btn;
    })
  );

  selectDialStep(0, false);

  const dialStage = el("aside", { className: "dial-stage", attrs: { "data-reveal": "" } }, [
    el("div", { className: "dial-topbar" }, [
      el("span", { text: "Engineering Process Dial" }),
      el("span", { className: "keycap", text: "Spring 01–04" }),
    ]),
    dialArena,
    quadRow,
  ]);

  const section = el(
    "section",
    { id: "journey", className: "section section-light journey-section" },
    el("div", { className: "container" }, [
      header,
      rail,
      el("div", { className: "journey-split" }, [accordion, dialStage]),
    ])
  );

  return { element: section, init: () => () => {} };
}
