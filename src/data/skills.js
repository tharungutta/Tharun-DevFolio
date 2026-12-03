/**
 * Frontend Skills Observatory Data
 * All 9 required frontend skills organized into inner & outer orbital rings
 * with architectural roles and full-stack integration context.
 * No fabricated percentages or progress bars.
 */

export const SKILLS_SECTION = {
  index: "02",
  eyebrow: "Frontend Craft & Capabilities",
  headline: "Nine pillars of frontend engineering, wired as one system",
  description:
    "Select or hover any skill node in the observatory to trace its signal path and inspect how it informs my full-stack development workflow.",
  core: {
    title: "Frontend Craft",
    subtitle: "Interactive Systems",
  },
  skills: [
    {
      id: "html",
      name: "HTML",
      short: "HTML5",
      ring: "inner",
      angle: -90,
      category: "Foundation",
      iconKey: "code",
      role: "Semantic Document Architecture",
      summary:
        "Structuring meaningful, accessible markup that anchors SEO, assistive technology, and resilient layouts before a single style loads.",
      practices: [
        "Landmark elements & logical heading hierarchy",
        "Accessible forms, ARIA roles & keyboard semantics",
        "Progressive enhancement & clean DOM structure",
      ],
    },
    {
      id: "css",
      name: "CSS",
      short: "CSS3",
      ring: "inner",
      angle: 0,
      category: "Foundation",
      iconKey: "layers",
      role: "Responsive Layout & Design Tokens",
      summary:
        "Crafting fluid Grid and Flexbox compositions, custom property token systems, and tactile micro-states without relying on bloated presets.",
      practices: [
        "CSS Custom Properties & Figma-aligned design tokens",
        "CSS Grid, Flexbox & fluid clamp() typography",
        "Hardware-accelerated transitions & reduced-motion support",
      ],
    },
    {
      id: "javascript",
      name: "JavaScript",
      short: "ES6+",
      ring: "inner",
      angle: 90,
      category: "Core Logic",
      iconKey: "terminal",
      role: "Interactive Logic & Async State",
      summary:
        "Writing modular ES6+ JavaScript to orchestrate DOM behavior, asynchronous API integration, and expressive motion choreography.",
      practices: [
        "Modular ES6+ patterns, closures & event delegation",
        "Fetch API integration with Java REST backends",
        "Clean state management & IntersectionObserver workflows",
      ],
    },
    {
      id: "react",
      name: "React",
      short: "React",
      ring: "inner",
      angle: 180,
      category: "UI Engineering",
      iconKey: "atom",
      role: "Component-Driven Interfaces",
      summary:
        "Building reusable, composable UI views with unidirectional data flow, custom hooks, and predictable component lifecycles.",
      practices: [
        "Composable component & custom hook architecture",
        "Controlled forms, client routing & API state sync",
        "Clean separation between presentational & data layers",
      ],
    },
    {
      id: "bootstrap",
      name: "Bootstrap",
      short: "Bootstrap",
      ring: "outer",
      angle: 18,
      category: "Rapid Prototyping",
      iconKey: "grid",
      role: "Structured Grid & Utility Systems",
      summary:
        "Leveraging Bootstrap's responsive grid and utility conventions thoughtfully for rapid prototyping while customizing themes away from default looks.",
      practices: [
        "12-column responsive breakpoints & layout utilities",
        "Custom Sass/CSS overrides for distinctive branding",
        "Accessible modal, collapse & form validation primitives",
      ],
    },
    {
      id: "modern-frameworks",
      name: "Modern Frameworks",
      short: "Frameworks",
      ring: "outer",
      angle: 228,
      category: "Ecosystem",
      iconKey: "compass",
      role: "Tooling, Bundlers & Motion Libraries",
      summary:
        "Adapting quickly across Vite, modern JS ecosystems, Motion, and Anime.js—choosing the lightest tool that serves the product cleanly.",
      practices: [
        "Vite bundling, tree-shaking & modular asset pipelines",
        "Integrating Motion & Anime.js for purposeful UI physics",
        "Framework-agnostic thinking rooted in web standards",
      ],
    },
    {
      id: "ui-ux-practices",
      name: "UI/UX Practices",
      short: "UI / UX",
      ring: "outer",
      angle: -60,
      category: "Design Craft",
      iconKey: "pen",
      role: "Hierarchy, Contrast & Interaction Design",
      summary:
        "Translating user goals into calm spatial rhythm, high-contrast typography, clear feedback states, and zero-clutter navigation.",
      practices: [
        "4px spacing rhythm & visual hierarchy discipline",
        "WCAG contrast compliance & visible focus states",
        "Editorial wireframing & design-to-code fidelity",
      ],
    },
    {
      id: "performance-optimization",
      name: "Performance Optimization",
      short: "Performance",
      ring: "outer",
      angle: 84,
      category: "Engineering",
      iconKey: "gauge",
      role: "Fast Loads & 60fps Rendering",
      summary:
        "Keeping interfaces lean through WebP media optimization, lazy loading below the fold, minimal bundle footprint, and compositor-only animations.",
      practices: [
        "Transform & opacity animation discipline (zero layout thrash)",
        "WebP asset sizing & native lazy image loading",
        "Code splitting & lean dependency auditing",
      ],
    },
    {
      id: "testing",
      name: "Testing",
      short: "Testing",
      ring: "outer",
      angle: 156,
      category: "Reliability",
      iconKey: "shield",
      role: "Verification & Regression Confidence",
      summary:
        "Validating user flows, edge cases, responsive breakpoints, and UI contracts before shipping so interfaces hold up under real usage.",
      practices: [
        "Cross-viewport layout & keyboard accessibility checks",
        "Form validation & edge-case state verification",
        "Structured debugging & end-to-end flow inspection",
      ],
    },
  ],
};
