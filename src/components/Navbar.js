/**
 * Creative Navigation System:
 * - Top Corner HUD (Animated TG Monogram + Live Decrypted Section Coordinate + Let's Talk)
 * - Bottom Kinetic Magnification Dock (React Bits Dock adaptation)
 * - Mobile Floating Pill & Accessible Focus-Trapped Drawer
 */
import { el, trapFocus } from "../utils/dom.js";
import { iconSvg, tgMonogramSvg } from "../utils/icons.js";
import { animateMonogramDraw } from "../animations/animeEffects.js";
import { runDecryptText } from "../animations/decryptedText.js";
import { prefersReducedMotion } from "../animations/motionEngine.js";
import { scrollToTarget } from "../utils/smoothScroll.js";
import { PROFILE } from "../data/profile.js";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home", index: "00", icon: "home", key: "1" },
  { id: "about", label: "About", href: "#about", index: "01", icon: "user", key: "2" },
  { id: "skills", label: "Skills", href: "#skills", index: "02", icon: "cpu", key: "3" },
  { id: "projects", label: "Projects", href: "#projects", index: "03", icon: "folder", key: "4" },
  { id: "journey", label: "Journey", href: "#journey", index: "04", icon: "compass", key: "5" },
  { id: "contact", label: "Contact", href: "#contact", index: "05", icon: "mail", key: "6" },
];

export function renderNavbar() {
  const coordLabel = el("span", {
    className: "corner-coord",
    text: "00 · HOME",
  });

  const brand = el(
    "a",
    {
      className: "corner-brand",
      attrs: {
        href: "#home",
        "aria-label": `${PROFILE.shortName} — Back to top`,
        "data-magnetic": "",
        "data-magnetic-max": "4",
      },
      html: tgMonogramSvg(32),
    },
    coordLabel
  );

  const cornerCta = el(
    "a",
    {
      className: "corner-cta",
      attrs: { href: "#contact", "data-magnetic": "", "data-magnetic-max": "4" },
    },
    [el("span", { text: "Let's Talk" }), el("span", { html: iconSvg("arrowUpRight", 14) })]
  );

  const topHud = el("header", { className: "corner-hud" }, [
    el("div", { className: "container corner-hud-inner" }, [
      brand,
      el("div", { className: "corner-right" }, [cornerCta]),
    ]),
  ]);

  // Bottom Kinetic Dock
  const dockButtons = new Map();
  const dockBar = el("nav", {
    className: "kinetic-dock",
    attrs: { "aria-label": "Floating Dock Navigation" },
  });

  NAV_ITEMS.forEach((item) => {
    const btn = el(
      "a",
      {
        className: `dock-item${item.id === "home" ? " is-active" : ""}`,
        attrs: {
          href: item.href,
          "data-nav-id": item.id,
          "aria-label": `${item.label} (Shortcut ${item.key})`,
        },
      },
      [
        el("span", { html: iconSvg(item.icon, 16) }),
        el("span", { className: "dock-item-label", text: item.label }),
        el("span", { className: "dock-item-dot", attrs: { "aria-hidden": "true" } }),
      ]
    );
    dockButtons.set(item.id, btn);
    dockBar.appendChild(btn);
  });

  dockBar.appendChild(el("span", { className: "dock-divider", attrs: { "aria-hidden": "true" } }));
  dockBar.appendChild(el("span", { className: "dock-kbd-hint", text: "1–6" }));

  // Mobile Bottom Pill
  const mobileCurrentLabel = el("span", {
    className: "mobile-pill-current",
    text: "00 · Home",
  });

  const toggleBtn = el("button", {
    className: "nav-toggle",
    attrs: {
      type: "button",
      "aria-label": "Open navigation menu",
      "aria-expanded": "false",
      "aria-controls": "mobile-nav-drawer",
    },
    html: iconSvg("menu", 18),
  });

  const mobilePill = el("div", { className: "mobile-dock-pill" }, [
    mobileCurrentLabel,
    toggleBtn,
  ]);

  const dockAnchor = el("div", { className: "dock-anchor" }, [dockBar, mobilePill]);

  // Mobile Drawer
  const drawerCloseBtn = el("button", {
    className: "modal-close",
    attrs: { type: "button", "aria-label": "Close navigation menu" },
    html: iconSvg("close", 18),
  });

  const drawerLinks = NAV_ITEMS.map((item) =>
    el(
      "a",
      {
        className: `mobile-drawer-link${item.id === "home" ? " is-active" : ""}`,
        attrs: { href: item.href, "data-drawer-id": item.id },
      },
      [
        el("span", { text: item.label }),
        el("span", { className: "mobile-drawer-index", text: item.index }),
      ]
    )
  );

  const drawer = el(
    "aside",
    {
      id: "mobile-nav-drawer",
      className: "mobile-drawer",
      attrs: { "aria-label": "Mobile Navigation", "aria-hidden": "true" },
    },
    [
      el("div", {}, [
        el("div", { className: "mobile-drawer-header" }, [
          el("span", {
            className: "mobile-drawer-title",
            text: `${PROFILE.monogram} — ${PROFILE.shortName}`,
          }),
          drawerCloseBtn,
        ]),
        el("nav", { className: "mobile-drawer-links" }, drawerLinks),
      ]),
      el("div", { className: "mobile-drawer-footer" }, [
        el("span", { className: "footer-stack", text: PROFILE.role }),
        el(
          "a",
          { className: "btn btn-primary", attrs: { href: "#contact" } },
          ["Get In Touch", el("span", { html: iconSvg("arrowUpRight", 15) })]
        ),
      ]),
    ]
  );

  const drawerBackdrop = el("div", { className: "mobile-drawer-backdrop" });
  const navRoot = el("div", { className: "nav-root" }, [
    topHud,
    dockAnchor,
    drawerBackdrop,
    drawer,
  ]);

  let releaseDrawerTrap = null;
  let currentActiveId = "home";

  const setDrawerOpen = (open) => {
    toggleBtn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.classList.toggle("is-open", open);
    drawerBackdrop.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";

    if (open) {
      releaseDrawerTrap = trapFocus(drawer, () => setDrawerOpen(false));
    } else if (releaseDrawerTrap) {
      releaseDrawerTrap();
      releaseDrawerTrap = null;
    }
  };

  toggleBtn.addEventListener("click", () => setDrawerOpen(true));
  drawerCloseBtn.addEventListener("click", () => setDrawerOpen(false));
  drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setDrawerOpen(false));
  });

  const setActiveNav = (id) => {
    if (id === currentActiveId) return;
    currentActiveId = id;
    const item = NAV_ITEMS.find((n) => n.id === id);
    if (!item) return;

    dockButtons.forEach((btn, key) => {
      btn.classList.toggle("is-active", key === id);
    });
    drawerLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.drawerId === id);
    });

    runDecryptText(coordLabel, `${item.index} · ${item.label.toUpperCase()}`, 240);
    mobileCurrentLabel.textContent = `${item.index} · ${item.label}`;
  };

  const init = () => {
    animateMonogramDraw(brand.querySelector(".tg-monogram-svg"));

    // Cursor-proximity Gaussian magnification on Kinetic Dock (React Bits Dock pattern)
    const itemsArr = Array.from(dockButtons.values());
    const reduced = prefersReducedMotion();
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    const onDockMove = (e) => {
      if (reduced || isCoarse) return;
      itemsArr.forEach((btn) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const dist = Math.abs(e.clientX - cx);
        const proximity = Math.max(0, 1 - dist / 110);
        const scale = 1 + proximity * 0.22;
        const lift = -proximity * 6;
        btn.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      });
    };

    const onDockLeave = () => {
      itemsArr.forEach((btn) => {
        btn.style.transform = "";
      });
    };

    dockBar.addEventListener("pointermove", onDockMove);
    dockBar.addEventListener("pointerleave", onDockLeave);

    // Keyboard 1–6 quick section navigation
    const onKeyJump = (e) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      const match = NAV_ITEMS.find((n) => n.key === e.key);
      if (match) {
        scrollToTarget(match.href);
      }
    };
    window.addEventListener("keydown", onKeyJump);

    // IntersectionObserver active section tracker
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    const ratios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.intersectionRatio);
        });
        let bestId = currentActiveId;
        let bestRatio = -1;
        for (const [id, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestRatio > 0.08) setActiveNav(bestId);
      },
      { threshold: [0.08, 0.25, 0.5], rootMargin: "-60px 0px -25% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));

    // Adaptive Dark/Light contrast for Top HUD and Bottom Dock independently
    const darkSelectors = [
      "#skills",
      "#contact",
      ".project-plate--career-tech",
      ".project-plate--temple-festival",
      ".project-plate--event-atelier",
    ];
    let rafId = 0;

    const checkContrastZones = () => {
      rafId = 0;
      const themeIsDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      const topSampleY = 36;
      const bottomSampleY = window.innerHeight - 40;

      const isAtYDark = (yPos) =>
        themeIsDark ||
        darkSelectors.some((sel) => {
          const elNode = document.querySelector(sel);
          if (!elNode) return false;
          const rect = elNode.getBoundingClientRect();
          return rect.top <= yPos && rect.bottom >= yPos;
        });

      navRoot.classList.toggle("is-over-dark", isAtYDark(topSampleY));
      navRoot.classList.toggle("is-bottom-dark", isAtYDark(bottomSampleY));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(checkContrastZones);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const themeObserver = new MutationObserver(checkContrastZones);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    checkContrastZones();

    return () => {
      dockBar.removeEventListener("pointermove", onDockMove);
      dockBar.removeEventListener("pointerleave", onDockLeave);
      window.removeEventListener("keydown", onKeyJump);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  };

  return { element: navRoot, init };
}
