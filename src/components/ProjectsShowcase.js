/**
 * Selected Projects Showcase — Domain-Immersed 3D Tilt Interactive Plates
 * Plate 01: Class2Career AI Placement Pipeline & ATS Simulator
 * Plate 02: Sri Vinayaka Yuva Sena (SVYS) Mandala, Flower Seva & Temple Bell
 * Plate 03: Me Kannamma Event Planner Stacked Celebration Card Deck
 */
import { animate as animeAnimate, stagger as animeStagger } from "animejs";
import { inView } from "motion";
import { el, svgEl } from "../utils/dom.js";
import { iconSvg } from "../utils/icons.js";
import { bindSpotlight } from "../animations/spotlight.js";
import { bindCardTilt } from "../animations/tiltCard.js";
import { bindSvgLineDraw } from "../animations/animeEffects.js";
import { prefersReducedMotion } from "../animations/motionEngine.js";
import { showToast } from "./Modal.js";
import { PROJECTS_SECTION } from "../data/projects.js";

/** Synthesizes the harmonic brass bell tone inspired by SVYS Web Audio Seva. */
function playTempleBellChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [880, 1760, 2640].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.08 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.2);
    });
  } catch {
    // Ignore autoplay restrictions
  }
}

function triggerFlowerShower(mandalaBox) {
  if (!mandalaBox || prefersReducedMotion()) return;
  for (let i = 0; i < 10; i++) {
    const petal = document.createElement("span");
    petal.className = "svys-petal";
    petal.style.left = `${12 + Math.random() * 48}px`;
    petal.style.backgroundColor = i % 2 === 0 ? "#F59E0B" : "#FDE68A";
    mandalaBox.appendChild(petal);

    animeAnimate(petal, {
      translateY: [0, 82],
      translateX: [(Math.random() - 0.5) * 18, (Math.random() - 0.5) * 26],
      rotate: [0, 180 + Math.random() * 180],
      opacity: [1, 0],
      duration: 950 + Math.random() * 450,
      delay: i * 55,
      ease: "outQuad",
      onComplete: () => petal.remove(),
    });
  }
}

function triggerCelebrationBurst(arena) {
  if (!arena || prefersReducedMotion()) return;
  const colors = ["#F472B6", "#FDE68A", "#FBCFE8", "#E05D41"];
  for (let i = 0; i < 16; i++) {
    const dot = document.createElement("span");
    dot.className = "atelier-confetti";
    dot.style.left = "50%";
    dot.style.top = "50%";
    dot.style.backgroundColor = colors[i % colors.length];
    arena.appendChild(dot);

    const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
    const dist = 60 + Math.random() * 90;
    animeAnimate(dot, {
      translateX: [0, Math.cos(angle) * dist],
      translateY: [0, Math.sin(angle) * dist],
      scale: [1, 0.2],
      opacity: [1, 0],
      duration: 750 + Math.random() * 300,
      ease: "outCubic",
      onComplete: () => dot.remove(),
    });
  }
}

function buildChromeHeader(urlLabel) {
  return el("div", { className: "project-preview-chrome" }, [
    el("div", { className: "chrome-dots", attrs: { "aria-hidden": "true" } }, [
      el("span", { className: "chrome-dot" }),
      el("span", { className: "chrome-dot" }),
      el("span", { className: "chrome-dot" }),
    ]),
    el("span", { text: urlLabel }),
  ]);
}

function buildCareerPreview(project) {
  const { roles, headerUrl } = project.previewConfig;
  let activeRole = roles[0];

  const pipeSvg = svgEl("svg", {
    class: "c2c-pipe-svg",
    viewBox: "0 0 400 40",
    preserveAspectRatio: "none",
    "aria-hidden": "true",
  });
  const beamTrack = svgEl("path", {
    d: "M 40 20 L 360 20",
    stroke: "rgba(96,165,250,0.22)",
    "stroke-width": "1.5",
    fill: "none",
  });
  const beamPulse = svgEl("path", {
    d: "M 40 20 L 360 20",
    stroke: "#10B981",
    "stroke-width": "2.5",
    "stroke-linecap": "round",
    fill: "none",
    opacity: "0",
  });
  pipeSvg.appendChild(beamTrack);
  pipeSvg.appendChild(beamPulse);

  const runPipePulse = () => {
    if (prefersReducedMotion()) return;
    const len = beamPulse.getTotalLength();
    beamPulse.style.strokeDasharray = `52 ${len}`;
    beamPulse.style.strokeDashoffset = "52";
    beamPulse.style.opacity = "1";
    animeAnimate(beamPulse, {
      strokeDashoffset: [52, -(len + 52)],
      duration: 860,
      ease: "inOutQuad",
      onComplete: () => {
        beamPulse.style.opacity = "0";
      },
    });
  };

  const gaugeBox = el("div", { className: "ats-gauge-wrap" });
  gaugeBox.innerHTML = `
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="25" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="5"/>
      <circle class="ats-arc" cx="32" cy="32" r="25" fill="none" stroke="#10B981" stroke-width="5" stroke-linecap="round" transform="rotate(-90 32 32)"/>
    </svg>
    <span class="ats-gauge-val">88%</span>
  `;

  const bars = [
    ["Java 17", 92],
    ["Spring Boot", 88],
    ["MySQL 8", 90],
  ];
  const barFills = [];

  const barsBox = el(
    "div",
    { className: "c2c-skill-bars" },
    bars.map(([name, pct]) => {
      const fill = el("div", { className: "c2c-bar-fill" });
      fill.style.width = `${pct}%`;
      barFills.push(fill);
      return el("div", { className: "c2c-bar-row" }, [
        el("span", { text: name }),
        el("div", { className: "c2c-bar-track" }, fill),
        el("span", { text: `${pct}%` }),
      ]);
    })
  );

  const scanBtn = el("button", {
    className: "c2c-scan-btn",
    text: "Run ATS Scan",
    attrs: { type: "button" },
    on: {
      click: () => {
        runPipePulse();
        if (!prefersReducedMotion()) {
          animeAnimate(barFills, {
            scaleX: [0.15, 1],
            duration: 620,
            delay: animeStagger(80),
            ease: "outExpo",
          });
        }
        showToast("Class2Career — ATS & Skill-Gap Pipeline Executed");
      },
    },
  });

  const pipelineBox = el("div", { className: "c2c-pipeline-box" }, [
    el("div", { className: "c2c-pipeline-top" }, [
      el("span", { className: "preview-subcard-meta", text: "AI Placement Pipeline" }),
      scanBtn,
    ]),
    el("div", { className: "c2c-nodes-row" }, [
      pipeSvg,
      el("div", { className: "c2c-node", text: "Resume PDF" }),
      el("div", { className: "c2c-node", text: "ATS Gate" }),
      el("div", { className: "c2c-node", text: "Gemini AI" }),
      el("div", { className: "c2c-node", text: "Job Match" }),
    ]),
  ]);

  const topHud = el("div", { className: "c2c-top-hud" }, [gaugeBox, barsBox]);
  const switcher = el("div", { className: "preview-switcher" });
  const cardsGrid = el("div", { className: "preview-cards-grid" });

  const renderRole = (role, pulse = false) => {
    activeRole = role;
    cardsGrid.innerHTML = "";
    role.items.forEach((item, idx) => {
      cardsGrid.appendChild(
        el("div", { className: "preview-subcard" }, [
          el("span", { className: "preview-subcard-idx", text: `0${idx + 1}` }),
          el("span", { className: "preview-subcard-title", text: item.title }),
          el("span", { className: "preview-subcard-meta", text: item.meta }),
        ])
      );
    });
    Array.from(switcher.children).forEach((btn, i) => {
      btn.classList.toggle("is-active", roles[i].id === role.id);
    });
    if (pulse) runPipePulse();
  };

  roles.forEach((role) => {
    switcher.appendChild(
      el("button", {
        className: "preview-switch-btn",
        text: role.label,
        attrs: { type: "button" },
        on: { click: () => renderRole(role, true) },
      })
    );
  });

  renderRole(activeRole, false);

  const frame = el(
    "div",
    { className: "project-preview-frame", attrs: { "data-cursor-badge": "EXPLORE" } },
    [
      el("div", { className: "project-preview-inner" }, [
        buildChromeHeader(headerUrl),
        el("div", { className: "project-preview-body" }, [
          pipelineBox,
          topHud,
          switcher,
          cardsGrid,
        ]),
      ]),
    ]
  );

  return { frame, gaugeArc: gaugeBox.querySelector(".ats-arc"), runPipePulse };
}

function buildSvysPreview(project) {
  const { headerUrl, treasuryStats, categories } = project.previewConfig;

  const mandalaBox = el("div", { className: "svys-mandala-box" });
  mandalaBox.innerHTML = `
    <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle data-draw-path cx="24" cy="24" r="18" stroke="#F5B841" stroke-width="1.3" stroke-dasharray="3 3"/>
      <path data-draw-path d="M24 8 C28 16 32 19 38 24 C32 29 28 32 24 40 C20 32 16 29 10 24 C16 19 20 16 24 8 Z" stroke="#F5B841" stroke-width="1.6"/>
      <circle data-draw-path cx="24" cy="24" r="5" fill="#F5B841" fill-opacity="0.35" stroke="#FDE68A" stroke-width="1.3"/>
    </svg>
  `;

  const chimeBtn = el(
    "button",
    {
      className: "seva-bell-btn",
      attrs: { type: "button" },
      on: {
        click: () => {
          playTempleBellChime();
          showToast("SVYS Temple Bell Chime (880Hz Web Audio)");
        },
      },
    },
    [el("span", { html: iconSvg("bell", 14) }), el("span", { text: "Ring Bell" })]
  );

  const flowerBtn = el(
    "button",
    {
      className: "seva-bell-btn",
      attrs: { type: "button" },
      on: {
        click: () => {
          triggerFlowerShower(mandalaBox);
          showToast("SVYS Flower Seva — Contained Emblem Shower");
        },
      },
    },
    [el("span", { text: "Offer Flowers" })]
  );

  const frame = el(
    "div",
    { className: "project-preview-frame", attrs: { "data-cursor-badge": "EXPLORE" } },
    [
      el("div", { className: "project-preview-inner" }, [
        buildChromeHeader(headerUrl),
        el("div", { className: "project-preview-body" }, [
          el("div", { className: "svys-seva-stage" }, [
            mandalaBox,
            el("div", {}, [
              el("div", { className: "preview-subcard-title", text: "భక్తి · ఐక్యత · సేవ" }),
              el("div", { className: "preview-subcard-meta", text: "Devotion · Unity · Service" }),
            ]),
            el("div", { className: "svys-seva-actions" }, [flowerBtn, chimeBtn]),
          ]),
          el(
            "div",
            { className: "preview-cards-grid" },
            treasuryStats.map((stat, idx) =>
              el("div", { className: "preview-subcard" }, [
                el("span", { className: "preview-subcard-idx", text: `0${idx + 1}` }),
                el("span", { className: "preview-subcard-title", text: stat.value }),
                el("span", { className: "preview-subcard-meta", text: stat.label }),
              ])
            )
          ),
          el(
            "div",
            { className: "project-tags" },
            categories.map((cat) => el("span", { className: "tech-tag", text: cat }))
          ),
        ]),
      ]),
    ]
  );

  return { frame, mandalaSvg: mandalaBox.querySelector("svg") };
}

function buildAtelierPreview(project) {
  const { headerUrl, moods } = project.previewConfig;
  let activeIdx = 0;

  const stackArena = el("div", { className: "atelier-stack-arena" });
  const cardStack = el("div", { className: "atelier-card-stack" });

  const cardEls = moods.map((mood, idx) =>
    el(
      "button",
      {
        className: "atelier-stack-card",
        attrs: { type: "button", "aria-label": `Cycle theme: ${mood.label}` },
        on: {
          click: () => {
            activeIdx = (activeIdx + 1) % moods.length;
            layoutStack();
            triggerCelebrationBurst(stackArena);
          },
        },
      },
      [
        el("span", { className: "atelier-card-kicker", text: `Theme 0${idx + 1} / 0${moods.length} · Click to Cycle` }),
        el("div", { className: "atelier-card-title", text: mood.label }),
        el("p", { className: "atelier-card-note", text: mood.note }),
      ]
    )
  );

  function layoutStack() {
    cardEls.forEach((card, i) => {
      const offset = (i - activeIdx + moods.length) % moods.length;
      const y = offset * 12;
      const scale = 1 - offset * 0.055;
      const rot = offset === 0 ? 0 : offset === 1 ? 2.2 : -2;
      card.style.zIndex = String(moods.length - offset);
      card.style.opacity = String(1 - offset * 0.18);
      card.style.transform = `translate3d(0, ${y}px, 0) scale(${scale}) rotate(${rot}deg)`;
    });
  }

  cardEls.forEach((c) => cardStack.appendChild(c));
  stackArena.appendChild(cardStack);
  layoutStack();

  const cycleBtn = el("button", {
    className: "atelier-burst-btn",
    text: "Next Celebration Theme →",
    attrs: { type: "button" },
    on: {
      click: () => {
        activeIdx = (activeIdx + 1) % moods.length;
        layoutStack();
        triggerCelebrationBurst(stackArena);
      },
    },
  });

  const frame = el(
    "div",
    { className: "project-preview-frame", attrs: { "data-cursor-badge": "EXPLORE" } },
    [
      el("div", { className: "project-preview-inner" }, [
        buildChromeHeader(headerUrl),
        el("div", { className: "project-preview-body" }, [
          el("div", { className: "atelier-deck-header" }, [
            el("span", { className: "preview-subcard-meta", text: "Interactive Theme Card Deck" }),
            cycleBtn,
          ]),
          stackArena,
        ]),
      ]),
    ]
  );

  return { frame };
}

function buildDossier(project) {
  return el("div", { className: "project-dossier" }, [
    el("div", { className: "project-meta-top" }, [
      el("span", {}, [
        el("span", { className: "project-number", text: `Plate ${project.number}` }),
        ` · ${project.category}`,
      ]),
      el("span", { className: "project-theme-badge", text: project.themeBadge }),
    ]),
    el("h3", { className: "project-title", text: project.title }),
    el("p", { className: "project-subtitle", text: project.subtitle }),
    el("p", { className: "project-description", text: project.description }),
    el(
      "ul",
      { className: "project-features" },
      project.features.map((feat) =>
        el("li", { className: "project-feature-item" }, [
          el("span", { className: "project-feature-dash", text: "—" }),
          el("span", { text: feat }),
        ])
      )
    ),
    el(
      "div",
      { className: "project-tags" },
      project.technologies.map((tech) => el("span", { className: "tech-tag", text: tech }))
    ),
    el("div", { className: "project-actions" }, [
      el(
        "a",
        {
          className: "btn btn-primary",
          attrs: {
            href: project.links.live.url,
            target: "_blank",
            rel: "noopener noreferrer",
            "data-magnetic": "",
            "data-magnetic-max": "4",
          },
        },
        [el("span", { text: project.links.live.label }), el("span", { html: iconSvg("externalLink", 16) })]
      ),
      el(
        "a",
        {
          className: "btn btn-secondary",
          attrs: {
            href: project.links.github.url,
            target: "_blank",
            rel: "noopener noreferrer",
            "data-magnetic": "",
            "data-magnetic-max": "4",
          },
        },
        [el("span", { text: project.links.github.label }), el("span", { html: iconSvg("github", 16) })]
      ),
    ]),
  ]);
}

export function renderProjectsShowcase() {
  const { index, eyebrow, headline, intro, projects } = PROJECTS_SECTION;

  const header = el("header", { className: "section-header" }, [
    el("div", { className: "section-meta-row" }, [
      el("span", { className: "section-index", text: index }),
      el("span", { className: "section-divider-slash", text: "/" }),
      el("span", { text: eyebrow }),
    ]),
    el("h2", { className: "section-title", text: headline }),
    el("p", { className: "section-lead", text: intro }),
  ]);

  const p1 = buildCareerPreview(projects[0]);
  const p2 = buildSvysPreview(projects[1]);
  const p3 = buildAtelierPreview(projects[2]);

  const plate1 = el(
    "article",
    {
      className: `project-plate project-plate--split project-plate--${projects[0].theme}`,
      attrs: { "data-reveal": "" },
    },
    [p1.frame, buildDossier(projects[0])]
  );

  const plate2 = el(
    "article",
    {
      className: `project-plate project-plate--reversed project-plate--${projects[1].theme}`,
      attrs: { "data-reveal": "" },
    },
    [p2.frame, buildDossier(projects[1])]
  );

  const plate3 = el(
    "article",
    {
      className: `project-plate project-plate--wide-grid project-plate--${projects[2].theme}`,
      attrs: { "data-reveal": "" },
    },
    [buildDossier(projects[2]), p3.frame]
  );

  const section = el(
    "section",
    { id: "projects", className: "section section-light paper-grain" },
    el("div", { className: "container" }, [
      header,
      el("div", { className: "projects-stack" }, [plate1, plate2, plate3]),
    ])
  );

  const init = () => {
    const cleanups = [
      bindSpotlight(plate2),
      bindCardTilt(p1.frame, 4.5),
      bindCardTilt(p2.frame, 4.5),
      bindCardTilt(p3.frame, 4.5),
      bindSvgLineDraw(p2.mandalaSvg),
    ];

    if (p1.gaugeArc) {
      const circ = 2 * Math.PI * 25;
      p1.gaugeArc.style.strokeDasharray = `${circ}`;
      p1.gaugeArc.style.strokeDashoffset = `${circ}`;
      cleanups.push(
        inView(
          p1.frame,
          () => {
            animeAnimate(p1.gaugeArc, {
              strokeDashoffset: [circ, circ * (1 - 0.88)],
              duration: 1100,
              ease: "outExpo",
            });
            p1.runPipePulse();
          },
          { amount: 0.3 }
        )
      );
    }

    return () => cleanups.forEach((fn) => typeof fn === "function" && fn());
  };

  return { element: section, init };
}
