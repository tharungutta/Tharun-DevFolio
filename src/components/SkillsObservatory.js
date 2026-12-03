/**
 * Frontend Skills — Signature Animation Section (Darkroom Signal Observatory)
 * Combines Magic UI Orbiting Circles + Animated SVG Beams, React Bits DecryptedText,
 * Aceternity Cursor Spotlight, 3dicons-inspired Matte Core, Motion & Anime.js.
 */
import { animate, inView } from "motion";
import { el, svgEl } from "../utils/dom.js";
import { iconSvg, isometricCoreSvg } from "../utils/icons.js";
import { pulseSkillBeam } from "../animations/animeEffects.js";
import { runDecryptText } from "../animations/decryptedText.js";
import { bindSpotlight } from "../animations/spotlight.js";
import { EDITORIAL_EASE, prefersReducedMotion } from "../animations/motionEngine.js";
import { SKILLS_SECTION } from "../data/skills.js";

const ARENA_SIZE = 560;
const CENTER = ARENA_SIZE / 2;
const INNER_RADIUS = 118;
const OUTER_RADIUS = 198;

function polarToCartesian(angleDeg, radius) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

function buildCurvedBeamPath(x1, y1, x2, y2, curveSign = 1) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const norm = Math.hypot(dx, dy) || 1;
  const offset = 28 * curveSign;
  const cx = mx - (dy / norm) * offset;
  const cy = my + (dx / norm) * offset;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function renderSkillsObservatory() {
  const { index, eyebrow, headline, description, core, skills } = SKILLS_SECTION;

  const header = el("header", { className: "section-header" }, [
    el("div", { className: "section-meta-row" }, [
      el("span", { className: "section-index", text: index }),
      el("span", { className: "section-divider-slash", text: "/" }),
      el("span", { text: eyebrow }),
    ]),
    el("h2", { className: "section-title", text: headline }),
    el("p", { className: "section-lead", text: description }),
  ]);

  let activeIndex = 0;
  const arenaNodes = [];
  const mobileChips = [];
  const baseBeams = [];
  const pulseBeams = [];

  // SVG Arena (Concentric Orbiting Rings + Animated Beams)
  const svg = svgEl("svg", {
    class: "constellation-svg",
    viewBox: `0 0 ${ARENA_SIZE} ${ARENA_SIZE}`,
    "aria-hidden": "true",
  });

  // Subtle decorative orbital rings
  const innerRingGroup = svgEl("g", { class: "orbit-ring orbit-ring--inner" }, [
    svgEl("circle", {
      cx: CENTER,
      cy: CENTER,
      r: INNER_RADIUS,
      fill: "none",
      stroke: "rgba(244, 240, 232, 0.12)",
      "stroke-width": "1",
      "stroke-dasharray": "4 6",
    }),
    svgEl("circle", {
      cx: CENTER + INNER_RADIUS,
      cy: CENTER,
      r: 3,
      fill: "#E05D41",
    }),
  ]);

  const outerRingGroup = svgEl("g", { class: "orbit-ring orbit-ring--outer" }, [
    svgEl("circle", {
      cx: CENTER,
      cy: CENTER,
      r: OUTER_RADIUS,
      fill: "none",
      stroke: "rgba(244, 240, 232, 0.08)",
      "stroke-width": "1",
      "stroke-dasharray": "2 8",
    }),
    svgEl("circle", {
      cx: CENTER - OUTER_RADIUS,
      cy: CENTER,
      r: 3,
      fill: "#F4F0E8",
      "fill-opacity": "0.55",
    }),
  ]);

  svg.appendChild(innerRingGroup);
  svg.appendChild(outerRingGroup);

  const arena = el("div", { className: "constellation-arena" }, svg);

  // Central Isometric Core
  const coreEl = el("div", { className: "observatory-core" }, [
    el("div", { html: isometricCoreSvg() }),
    el("span", { className: "observatory-core-label", text: core.title }),
  ]);
  arena.appendChild(coreEl);

  // Mobile Matrix Fallback
  const mobileMatrix = el("div", {
    className: "skills-mobile-matrix",
    attrs: { role: "tablist", "aria-label": "Frontend Skills" },
  });

  // Inspector Elements
  const catEl = el("span", { className: "inspector-category", attrs: { "data-decrypt": "" } });
  const nameEl = el("h3", { className: "inspector-skill-name" });
  const roleEl = el("p", { className: "inspector-skill-role" });
  const summaryEl = el("p", { className: "inspector-summary" });
  const practicesListEl = el("ul", { className: "inspector-practices" });
  const countEl = el("span", {});

  const prevBtn = el("button", {
    className: "inspector-nav-btn",
    attrs: { type: "button", "aria-label": "Previous skill" },
    html: iconSvg("arrowUp", 16),
    on: {
      click: () => selectSkill((activeIndex - 1 + skills.length) % skills.length, true),
    },
  });
  prevBtn.querySelector("svg").style.transform = "rotate(-90deg)";

  const nextBtn = el("button", {
    className: "inspector-nav-btn",
    attrs: { type: "button", "aria-label": "Next skill" },
    html: iconSvg("arrowUp", 16),
    on: {
      click: () => selectSkill((activeIndex + 1) % skills.length, true),
    },
  });
  nextBtn.querySelector("svg").style.transform = "rotate(90deg)";

  const inspector = el("aside", {
    className: "skill-inspector",
    attrs: { "aria-live": "polite" },
  }, [
    el("div", { className: "inspector-header" }, [
      catEl,
      el("div", { className: "inspector-nav" }, [prevBtn, nextBtn]),
    ]),
    el("div", { className: "inspector-title-block" }, [nameEl, roleEl]),
    summaryEl,
    practicesListEl,
    el("div", { className: "inspector-footer" }, [
      countEl,
      el("span", {}, [
        el("span", { className: "keycap", text: "← / →" }),
        " Navigate Nodes",
      ]),
    ]),
  ]);

  function selectSkill(idx, animateTransition = false) {
    activeIndex = idx;
    const skill = skills[idx];

    arenaNodes.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    mobileChips.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    baseBeams.forEach((path, i) => {
      path.classList.toggle("is-active", i === idx);
    });

    if (animateTransition) {
      pulseSkillBeam(pulseBeams[idx]);
      runDecryptText(catEl, `${skill.category} · ${skill.short}`, 280);
    } else {
      catEl.textContent = `${skill.category} · ${skill.short}`;
    }

    nameEl.textContent = skill.name;
    roleEl.textContent = skill.role;
    summaryEl.textContent = skill.summary;
    countEl.textContent = `Node ${String(idx + 1).padStart(2, "0")} / ${String(skills.length).padStart(2, "0")}`;

    practicesListEl.innerHTML = "";
    practicesListEl.appendChild(
      el("span", { className: "inspector-practices-label", text: "Engineering Practices" })
    );
    skill.practices.forEach((item, pIdx) => {
      practicesListEl.appendChild(
        el("li", { className: "inspector-practice-row" }, [
          el("span", { className: "inspector-practice-num", text: `0${pIdx + 1}` }),
          el("span", { text: item }),
        ])
      );
    });

    if (animateTransition && !prefersReducedMotion()) {
      animate(
        [nameEl, summaryEl],
        { opacity: [0.45, 1], transform: ["translateY(5px)", "translateY(0px)"] },
        { duration: 0.25, ease: EDITORIAL_EASE }
      );
    }
  }

  // Populate 9 nodes + SVG beams
  skills.forEach((skill, idx) => {
    const radius = skill.ring === "inner" ? INNER_RADIUS : OUTER_RADIUS;
    const pt = polarToCartesian(skill.angle, radius);
    const d = buildCurvedBeamPath(CENTER, CENTER, pt.x, pt.y, idx % 2 === 0 ? 1 : -1);

    const basePath = svgEl("path", { class: "beam-base", d });
    const pulsePath = svgEl("path", { class: "beam-pulse", d });
    svg.appendChild(basePath);
    svg.appendChild(pulsePath);
    baseBeams.push(basePath);
    pulseBeams.push(pulsePath);

    const nodeBtn = el(
      "button",
      {
        className: "skill-node",
        attrs: {
          type: "button",
          "aria-pressed": "false",
          "data-skill-id": skill.id,
        },
        on: {
          click: () => selectSkill(idx, true),
          mouseenter: () => selectSkill(idx, true),
          keydown: (e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              const next = (idx + 1) % skills.length;
              selectSkill(next, true);
              arenaNodes[next].focus();
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              const prev = (idx - 1 + skills.length) % skills.length;
              selectSkill(prev, true);
              arenaNodes[prev].focus();
            }
          },
        },
      },
      [
        el("span", { className: "skill-node-icon", html: iconSvg(skill.iconKey, 15) }),
        el("span", { text: skill.name }),
      ]
    );

    nodeBtn.style.left = `${(pt.x / ARENA_SIZE) * 100}%`;
    nodeBtn.style.top = `${(pt.y / ARENA_SIZE) * 100}%`;
    arena.appendChild(nodeBtn);
    arenaNodes.push(nodeBtn);

    const chipBtn = el(
      "button",
      {
        className: "skill-chip-btn",
        attrs: { type: "button", role: "tab", "aria-selected": "false" },
        on: { click: () => selectSkill(idx, true) },
      },
      [
        el("span", { className: "skill-node-icon", html: iconSvg(skill.iconKey, 15) }),
        el("span", { text: skill.name }),
      ]
    );
    mobileMatrix.appendChild(chipBtn);
    mobileChips.push(chipBtn);
  });

  selectSkill(0, false);

  const stage = el("div", { className: "observatory-stage" }, [
    el("div", { className: "observatory-topbar" }, [
      el("span", { className: "observatory-live-badge" }, [
        el("span", { className: "observatory-live-dot", attrs: { "aria-hidden": "true" } }),
        el("span", { text: "Interactive Signal Topology" }),
      ]),
      el("span", { text: "09 Frontend Nodes" }),
    ]),
    arena,
    mobileMatrix,
  ]);

  const section = el(
    "section",
    {
      id: "skills",
      className: "section section-dark skills-section",
    },
    el("div", { className: "container" }, [
      header,
      el("div", { className: "skills-observatory-grid" }, [stage, inspector]),
    ])
  );

  const init = () => {
    const stopSpotlight = bindSpotlight(stage);
    let signalTimer = 0;

    const stopInView = inView(
      stage,
      () => {
        pulseSkillBeam(pulseBeams[activeIndex]);
        if (!prefersReducedMotion()) {
          animate(
            arenaNodes,
            { opacity: [0, 1] },
            { duration: 0.45, ease: EDITORIAL_EASE }
          );
          // Subtle periodic beam pulse on active node only while visible
          signalTimer = window.setInterval(() => {
            if (!document.hidden) {
              pulseSkillBeam(pulseBeams[activeIndex]);
            }
          }, 3600);
        }
      },
      { amount: 0.25 }
    );

    return () => {
      stopSpotlight();
      if (typeof stopInView === "function") stopInView();
      if (signalTimer) clearInterval(signalTimer);
    };
  };

  return { element: section, init };
}
