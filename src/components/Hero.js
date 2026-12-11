/**
 * Hero Section — Asymmetric Editorial Framing with Attached B&W Portrait
 */
import { animate, scroll } from "motion";
import { el } from "../utils/dom.js";
import { iconSvg } from "../utils/icons.js";
import { animateSplitWords } from "../animations/splitText.js";
import { runDecryptText } from "../animations/decryptedText.js";
import { EDITORIAL_EASE, prefersReducedMotion } from "../animations/motionEngine.js";
import { initHeroCanvas } from "../animations/backgroundFX.js";
import { openResumeViewer } from "./ResumeViewer.js";
import { initResumeFire } from "../animations/resumeFire.js";
import "../animations/resume-fire.css";
import { PROFILE } from "../data/profile.js";

export function renderHero() {
  const coordSpan = el("span", {
    className: "hero-coord",
    text: "00 / Portfolio 2026",
    attrs: { "data-decrypt": "" },
  });

  const kicker = el("div", { className: "hero-kicker-row" }, [
    el("span", { className: "hero-status-pill" }, [
      el("span", { className: "hero-status-dot", attrs: { "aria-hidden": "true" } }),
      el("span", { text: PROFILE.locationTag }),
    ]),
    coordSpan,
  ]);

  const titleEl = el("h1", {
    className: "hero-name",
    text: PROFILE.name,
  });

  const roleRow = el("div", { className: "hero-role-row" }, [
    el("span", { className: "hero-role-rule", attrs: { "aria-hidden": "true" } }),
    el("p", { className: "hero-role", text: PROFILE.role }),
  ]);

  const taglineEl = el("p", {
    className: "hero-tagline",
    text: PROFILE.tagline,
  });

  const resumeBtn = el(
    "button",
    {
      className: "btn btn-ghost",
      attrs: {
        type: "button",
        "data-magnetic": "",
        "data-magnetic-max": "4",
        "data-cursor-badge": "UNFOLD",
      },
      on: {
        click: () => openResumeViewer(),
      },
    },
    [
      el("span", { html: iconSvg("fileText", 16) }),
      el("span", { text: PROFILE.heroActions.resume.label }),
    ]
  );

  const actions = el("div", { className: "hero-actions" }, [
    el(
      "a",
      {
        className: "btn btn-primary",
        attrs: {
          href: PROFILE.heroActions.primary.href,
          "data-magnetic": "",
          "data-magnetic-max": "6",
        },
      },
      [
        el("span", { text: PROFILE.heroActions.primary.label }),
        el("span", { html: iconSvg("arrowDown", 16) }),
      ]
    ),
    el(
      "a",
      {
        className: "btn btn-secondary",
        attrs: {
          href: PROFILE.heroActions.secondary.href,
          "data-magnetic": "",
          "data-magnetic-max": "6",
        },
      },
      [
        el("span", { text: PROFILE.heroActions.secondary.label }),
        el("span", { html: iconSvg("arrowUpRight", 16) }),
      ]
    ),
    resumeBtn,
  ]);

  const metaStrip = el("div", { className: "hero-meta-strip" }, [
    el("div", { className: "hero-meta-item" }, [
      el("span", { className: "hero-meta-label", text: "Core Discipline" }),
      el("span", { className: "hero-meta-value", text: "Java & Modern Web Engineering" }),
    ]),
    el("div", { className: "hero-meta-item" }, [
      el("span", { className: "hero-meta-label", text: "Frontend Focus" }),
      el("span", { className: "hero-meta-value", text: "UI/UX, Motion & Performance" }),
    ]),
    el("div", { className: "hero-meta-item" }, [
      el("span", { className: "hero-meta-label", text: "Scroll" }),
      el("a", { className: "hero-scroll-cue", attrs: { href: "#about" } }, [
        el("span", { className: "keycap", text: "↓" }),
        el("span", { className: "hero-meta-value", text: "Explore Story" }),
      ]),
    ]),
  ]);

  const copyCol = el("div", { className: "hero-copy" }, [
    kicker,
    titleEl,
    roleRow,
    taglineEl,
    actions,
    metaStrip,
  ]);

  // Editorial Portrait Aperture
  const imgEl = el("img", {
    className: "portrait-img",
    attrs: {
      src: PROFILE.portrait.fallback,
      alt: PROFILE.portrait.alt,
      width: "768",
      height: "1024",
      fetchpriority: "high",
      decoding: "async",
    },
  });

  const pictureEl = el("picture", {}, [
    el("source", {
      attrs: {
        srcset: PROFILE.portrait.webp,
        type: "image/webp",
      },
    }),
    imgEl,
  ]);

  const portraitFrame = el("div", { className: "portrait-frame" }, [
    pictureEl,
    el("div", { className: "portrait-vignette", attrs: { "aria-hidden": "true" } }),
  ]);

  const aperture = el(
    "figure",
    {
      className: "portrait-aperture",
      attrs: { "data-cursor-badge": "PLATE 01" },
    },
    [
    el("span", { className: "reg-mark reg-mark--tl", attrs: { "aria-hidden": "true" } }),
    el("span", { className: "reg-mark reg-mark--br", attrs: { "aria-hidden": "true" } }),
    portraitFrame,
    el("figcaption", { className: "portrait-caption-bar" }, [
      el("span", { text: PROFILE.portrait.caption }),
      el("span", { text: "3:4 B&W" }),
    ]),
  ]);

  const visualCol = el("div", { className: "hero-visual" }, aperture);

  const section = el(
    "section",
    {
      id: "home",
      className: "hero-section section-light paper-grain",
    },
    el("div", { className: "container" }, [
      el("div", { className: "hero-grid" }, [copyCol, visualCol]),
    ])
  );

  const init = () => {
    const stopResumeFire = initResumeFire(resumeBtn);
    const stopCanvas = initHeroCanvas(section);
    animateSplitWords(titleEl, { delay: 0.08, staggerStep: 0.07 });
    runDecryptText(coordSpan, "00 / Portfolio 2026", 460);

    if (prefersReducedMotion()) return () => { stopResumeFire(); stopCanvas(); };

    animate(
      [roleRow, taglineEl, actions],
      { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] },
      { duration: 0.55, delay: 0.22, ease: EDITORIAL_EASE }
    );

    animate(
      aperture,
      { opacity: [0, 1], transform: ["translateY(18px) scale(0.985)", "translateY(0px) scale(1)"] },
      { duration: 0.68, delay: 0.14, ease: EDITORIAL_EASE }
    );

    // Subtle scroll-linked aperture depth on portrait image
    const stopScroll = scroll(
      animate(imgEl, {
        transform: ["scale(1)", "scale(1.07) translateY(-12px)"],
      }),
      { target: section, offset: ["start start", "end start"] }
    );

    const stopCopyParallax = scroll(
      animate(copyCol, {
        transform: ["translateY(0px)", "translateY(-24px)"],
      }),
      { target: section, offset: ["start start", "end start"] }
    );

    return () => {
      stopResumeFire();
      stopCanvas();
      if (typeof stopScroll === "function") stopScroll();
      if (typeof stopCopyParallax === "function") stopCopyParallax();
    };
  };

  return { element: section, init };
}
