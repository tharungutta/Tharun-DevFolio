/**
 * Application Bootstrap — Gutta Tharun Portfolio
 * Pure ES6+ Vanilla JavaScript orchestration
 */

import "./styles/tokens.css";
import "./styles/reset.css";
import "./styles/base.css";
import "./styles/animations.css";
import "./styles/cursor.css";
import "./styles/resume.css";
import "./styles/sections/navbar.css";
import "./styles/sections/pullcord.css";
import "./styles/sections/hero.css";
import "./styles/sections/about.css";
import "./styles/sections/skills.css";
import "./styles/sections/projects.css";
import "./styles/sections/journey.css";
import "./styles/sections/contact.css";

import { el } from "./utils/dom.js";
import { bindSmoothAnchors } from "./utils/smoothScroll.js";
import { initScrollReveals } from "./animations/motionEngine.js";
import { initMagneticElements } from "./animations/magnetic.js";
import { initCustomCursor } from "./animations/customCursor.js";
import { attachSectionBackdrops } from "./animations/backgroundFX.js";
import { initDistinctScrollEffects } from "./animations/scrollFX.js";

import { renderNavbar } from "./components/Navbar.js";
import { renderPullCordSwitch } from "./components/PullCordSwitch.js";
import { renderHero } from "./components/Hero.js";
import { renderAbout } from "./components/About.js";
import { renderSkillsObservatory } from "./components/SkillsObservatory.js";
import { renderProjectsShowcase } from "./components/ProjectsShowcase.js";
import { renderJourneySection } from "./components/JourneySection.js";
import { renderContactFooter } from "./components/ContactFooter.js";

import { startRealityPortal } from "./components/RealityPortal.js";

function mountPortfolio() {
  const root = document.getElementById("app");
  if (!root) return;

  const navbar = renderNavbar();
  const pullCord = renderPullCordSwitch();
  const hero = renderHero();
  const about = renderAbout();
  const skills = renderSkillsObservatory();
  const projects = renderProjectsShowcase();
  const journey = renderJourneySection();
  const contact = renderContactFooter();

  const main = el(
    "main",
    { id: "main-content", attrs: { tabindex: "-1" } },
    [
      hero.element,
      about.element,
      skills.element,
      projects.element,
      journey.element,
      contact.element,
    ]
  );

  root.appendChild(navbar.element);
  root.appendChild(pullCord.element);
  root.appendChild(main);

  // DEVFOLIO PORTAL STARTUP BEGIN
  let lampCleanup;
  const revealDone = () => {
    try { lampCleanup = pullCord.init(); } catch(error) { console.warn('[Reality Portal] lamp cue', error); }
  };
  try { startRealityPortal(root, revealDone); } catch(error) {
    console.error('[Reality Portal] startup failed',error);
    document.getElementById('portal-opening')?.remove();
    document.body.classList.remove('portal-running');
    root.inert = false;
    revealDone();
  }
  window.addEventListener('pagehide', () => { if(typeof lampCleanup === 'function') lampCleanup(); }, {once:true});
  // DEVFOLIO PORTAL STARTUP END

  // Attach architectural animated backdrops for every section
  attachSectionBackdrops();

  // Initialize motion, SVG drawing, smooth anchors, scroll FX, and section controllers
  const cleanups = [
    bindSmoothAnchors(document),
    initScrollReveals(document),
    initMagneticElements(document),
    initCustomCursor(),
    initDistinctScrollEffects(),
    navbar.init(),

    hero.init(),
    about.init(),
    skills.init(),
    projects.init(),
    journey.init(),
    contact.init(),
  ];

  window.addEventListener(
    "pagehide",
    () => {
      cleanups.forEach((fn) => {
        if (typeof fn === "function") fn();
      });
    },
    { once: true }
  );
}

mountPortfolio();
