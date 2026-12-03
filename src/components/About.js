/**
 * About Me Section — Exact User Content, Asymmetric Bento Highlights,
 * Personal Information Dossier & Interactive Qualities Stage
 */
import { animate as animeAnimate } from "animejs";
import { animate, inView } from "motion";
import { el } from "../utils/dom.js";
import { iconSvg } from "../utils/icons.js";
import { bindSpotlight } from "../animations/spotlight.js";
import { bindCardTilt } from "../animations/tiltCard.js";
import { EDITORIAL_EASE, prefersReducedMotion } from "../animations/motionEngine.js";
import { openModal } from "./Modal.js";
import { PROFILE } from "../data/profile.js";

export function renderAbout() {
  const { about } = PROFILE;

  const header = el("header", { className: "section-header" }, [
    el("div", { className: "section-meta-row" }, [
      el("span", { className: "section-index", text: about.index }),
      el("span", { className: "section-divider-slash", text: "/" }),
      el("span", { text: about.eyebrow }),
    ]),
    el("h2", { className: "section-title", text: about.headline }),
    el("p", {
      className: "section-lead",
      text: "B.Tech ECE (2026) · SRM Institute of Science and Technology · Java Full Stack Developer.",
    }),
  ]);

  const narrative = el(
    "div",
    { className: "about-narrative", attrs: { "data-stagger-group": "" } },
    about.paragraphs.map((p) => el("p", { text: p, attrs: { "data-reveal": "" } }))
  );

  const taglineCallout = el(
    "aside",
    { className: "about-tagline-callout", attrs: { "data-reveal": "" } },
    [
      el("span", { className: "about-tagline-label", text: "Personal Tagline" }),
      el("blockquote", {
        className: "about-tagline-quote",
        text: about.personalTagline,
      }),
    ]
  );

  const topGrid = el("div", { className: "about-top-grid" }, [
    narrative,
    taglineCallout,
  ]);

  // Asymmetric Bento Grid (4 Key Highlights + Personal Information Dossier)
  const counterNodes = [];

  const highlightTiles = about.highlights.map((item, idx) => {
    const variantClass =
      item.span === "dark"
        ? "bento-tile--dark"
        : item.span === "accent"
          ? "bento-tile--accent"
          : "";

    const metricEl = el("div", {
      className: "bento-metric",
      text: item.metric,
    });

    if (typeof item.animateTarget === "number") {
      counterNodes.push({
        el: metricEl,
        target: item.animateTarget,
        decimals: item.decimals,
        suffix: item.suffix,
      });
    }

    if (item.certificate) {
      const cert = item.certificate;
      const openCertModal = () => {
        openModal({
          eyebrow: `${cert.issuer} · ID ${cert.credentialId}`,
          title: cert.title,
          content: [
            el("img", {
              className: "cert-modal-img",
              attrs: { src: cert.previewImg, alt: cert.title },
            }),
            el("p", {
              text: `Completed Web Development training (${cert.period}) covering front-end and back-end web fundamentals, alongside HackerRank SQL (Intermediate) certification.`,
            }),
            el("div", { className: "project-actions" }, [
              el(
                "a",
                {
                  className: "btn btn-primary",
                  attrs: {
                    href: cert.pdfUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  },
                },
                [el("span", { text: "Open Original PDF" }), el("span", { html: iconSvg("externalLink", 16) })]
              ),
            ]),
          ],
        });
      };

      const certShowcase = el(
        "button",
        {
          className: "cert-showcase-btn",
          attrs: {
            type: "button",
            "aria-label": `Inspect ${cert.title}`,
          },
          on: { click: openCertModal },
        },
        [
          el("div", { className: "cert-frame-wrap" }, [
            el("img", {
              className: "cert-thumb-img",
              attrs: {
                src: cert.previewImg,
                alt: cert.title,
                loading: "lazy",
                decoding: "async",
              },
            }),
          ]),
          el("div", { className: "cert-thumb-footer" }, [
            el("span", { text: cert.credentialId }),
            el("span", {}, ["Inspect ", el("span", { html: iconSvg("arrowUpRight", 11) })]),
          ]),
        ]
      );

      return el(
        "article",
        {
          className: `bento-tile bento-tile--${item.id}`,
          attrs: { "data-reveal": "" },
        },
        [
          el("div", { className: "bento-top-meta" }, [
            el("span", { text: `0${idx + 1} / Verified Credentials` }),
            el("span", { html: iconSvg("award", 15) }),
          ]),
          el("div", { className: "certified-compact-body" }, [
            el("div", { className: "certified-info-col" }, [
              metricEl,
              el("div", { className: "credential-badges-col" }, [
                el("div", { className: "credential-pill-row credential-pill-row--dark" }, [
                  el("span", { className: "hackerrank-sql-tag", text: "SQL (Intermediate)" }),
                  el("span", { text: "HackerRank" }),
                ]),
                el("div", { className: "credential-pill-row" }, [
                  el("span", { text: "CORIZO Web Dev" }),
                  el("span", { text: cert.period }),
                ]),
              ]),
            ]),
            certShowcase,
          ]),
        ]
      );
    }

    return el(
      "article",
      {
        className: `bento-tile bento-tile--${item.id} ${variantClass}`.trim(),
        attrs: { "data-reveal": "" },
      },
      [
        el("div", { className: "bento-top-meta" }, [
          el("span", { text: `0${idx + 1} / Highlight` }),
          el("span", { html: iconSvg(idx === 3 ? "award" : "arrowUpRight", 15) }),
        ]),
        metricEl,
        el("div", {}, [
          el("h3", { className: "bento-label", text: item.label }),
          el("p", { className: "bento-detail", text: item.detail }),
        ]),
      ]
    );
  });

  const dossierTile = el(
    "article",
    {
      className: "bento-tile bento-tile--dossier bento-dossier",
      attrs: { "data-reveal": "" },
    },
    [
      el("div", { className: "bento-top-meta" }, [
        el("span", { text: "Profile Dossier" }),
        el("span", { text: "Hyderabad · Chennai" }),
      ]),
      el(
        "dl",
        { className: "dossier-grid" },
        about.personalInfo.map((row, rIdx) =>
          el(
            "div",
            {
              className: `dossier-cell${rIdx === about.personalInfo.length - 1 ? " dossier-cell--wide" : ""}`,
            },
            [
              el("dt", { className: "dossier-key", text: row.label }),
              el("dd", { className: "dossier-val", text: row.value }),
            ]
          )
        )
      ),
    ]
  );

  const bentoGrid = el(
    "div",
    { className: "about-bento-grid", attrs: { "data-stagger-group": "" } },
    [...highlightTiles, dossierTile]
  );

  // Interactive Personal Qualities Stage
  let activeQualityIdx = 0;
  const readoutEl = el("p", {
    className: "quality-readout",
    text: `${about.qualities[0].label} — ${about.qualities[0].note}`,
  });

  const qualityBtns = about.qualities.map((q, idx) =>
    el(
      "button",
      {
        className: `quality-chip${idx === 0 ? " is-active" : ""}`,
        attrs: { type: "button", "aria-pressed": String(idx === 0) },
        on: {
          click: () => selectQuality(idx),
          mouseenter: () => selectQuality(idx),
        },
      },
      [
        el("span", { className: "quality-chip-dot", attrs: { "aria-hidden": "true" } }),
        el("span", { text: q.label }),
      ]
    )
  );

  function selectQuality(idx) {
    if (idx === activeQualityIdx && qualityBtns[idx].classList.contains("is-active")) return;
    activeQualityIdx = idx;
    qualityBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const q = about.qualities[idx];
    readoutEl.textContent = `${q.label} — ${q.note}`;
    if (!prefersReducedMotion()) {
      animate(
        readoutEl,
        { opacity: [0.45, 1], transform: ["translateY(4px)", "translateY(0px)"] },
        { duration: 0.24, ease: EDITORIAL_EASE }
      );
    }
  }

  const qualitiesStage = el(
    "div",
    { className: "qualities-stage", attrs: { "data-reveal": "" } },
    [
      el("div", { className: "qualities-header" }, [
        el("span", { className: "section-meta-row", text: "Personal Qualities — Interactive Traits" }),
        el("span", { className: "keycap", text: "Hover / Click" }),
      ]),
      el("div", { className: "qualities-chips" }, qualityBtns),
      readoutEl,
    ]
  );

  const section = el(
    "section",
    { id: "about", className: "section section-light about-section" },
    el("div", { className: "container" }, [
      header,
      topGrid,
      bentoGrid,
      qualitiesStage,
    ])
  );

  const init = () => {
    const darkTile = section.querySelector(".bento-tile--dark");
    const certCard = section.querySelector(".cert-showcase-btn");
    const stopSpot = bindSpotlight(darkTile);
    const stopTilt = bindCardTilt(certCard, 4);

    if (prefersReducedMotion()) {
      return () => {
        stopSpot();
        stopTilt();
      };
    }

    const stopCounter = inView(
      bentoGrid,
      () => {
        counterNodes.forEach(({ el: node, target, decimals, suffix }) => {
          const state = { val: 0 };
          animeAnimate(state, {
            val: target,
            duration: 950,
            ease: "outExpo",
            onUpdate: () => {
              node.textContent = `${state.val.toFixed(decimals)}${suffix}`;
            },
          });
        });
      },
      { amount: 0.25 }
    );

    return () => {
      stopSpot();
      stopTilt();
      if (typeof stopCounter === "function") stopCounter();
    };
  };

  return { element: section, init };
}
