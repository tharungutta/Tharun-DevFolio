/**
 * In-Page Origami / Architectural Fold-Out Resume Viewer
 * Reveals Tharun's resume inside the page using staggered 3D paper-blade unfolding.
 */
import { animate as animeAnimate, stagger as animeStagger } from "animejs";
import { el, trapFocus } from "../utils/dom.js";
import { iconSvg } from "../utils/icons.js";
import { prefersReducedMotion } from "../animations/motionEngine.js";

let overlayEl = null;
let releaseTrap = null;

export function openResumeViewer() {
  if (!overlayEl) {
    let viewMode = "formatted";
    const formattedBtn = el("button", {
      className: "resume-mode-btn is-active",
      text: "Interactive Folio",
      attrs: { type: "button" },
    });
    const pdfBtn = el("button", {
      className: "resume-mode-btn",
      text: "Original PDF",
      attrs: { type: "button" },
    });

    const closeBtn = el("button", {
      className: "resume-close-btn",
      attrs: { type: "button", "aria-label": "Close resume viewer" },
      html: iconSvg("close", 16),
    });

    const topbar = el("div", { className: "resume-topbar" }, [
      el("span", { className: "footer-stack", text: "Curriculum Vitae — Gutta Tharun" }),
      el("div", { className: "resume-topbar-actions" }, [
        formattedBtn,
        pdfBtn,
        el(
          "a",
          {
            className: "resume-dl-btn",
            attrs: {
              href: "./assets/docs/Gutta-Tharun-Resume.pdf",
              download: "Gutta-Tharun-Resume.pdf",
            },
          },
          [el("span", { text: "Download PDF" }), el("span", { html: iconSvg("arrowDown", 13) })]
        ),
        closeBtn,
      ]),
    ]);

    const fold1 = el("div", { className: "resume-fold-panel" }, [
      el("h2", { className: "resume-head-title", text: "GUTTA THARUN" }),
      el("p", {
        className: "resume-head-meta",
        text: "tharungutta123@gmail.com  •  +91 9392618109  •  Hyderabad, Telangana  •  github.com/tharungutta",
      }),
    ]);

    const fold2 = el("div", { className: "resume-fold-panel" }, [
      el("span", { className: "resume-sec-label", text: "01 / SUMMARY & EDUCATION" }),
      el("div", { className: "resume-two-col" }, [
        el("div", {}, [
          el("div", { className: "resume-block-title", text: "Professional Summary" }),
          el("p", {
            className: "resume-list",
            text: "Electronics and Communication Engineering graduate (CGPA 9.46/10.00, SRM IST), transitioning into Java Full Stack Development. Proficient in Java, SQL, HTML, CSS, JavaScript, and React.js.",
          }),
        ]),
        el("div", {}, [
          el("div", { className: "resume-block-title", text: "B.Tech — ECE | SRM IST-Ramapuram" }),
          el("div", { className: "resume-block-sub", text: "2022 – 2026 · Chennai · CGPA: 9.46 / 10.00" }),
          el("p", {
            className: "resume-list",
            text: "Built foundation in Java, OOP, SQL databases, and full-stack software engineering.",
          }),
        ]),
      ]),
    ]);

    const fold3 = el("div", { className: "resume-fold-panel" }, [
      el("span", { className: "resume-sec-label", text: "02 / SKILLS & PROJECTS" }),
      el("div", { className: "resume-two-col" }, [
        el("div", {}, [
          el("div", { className: "resume-block-title", text: "Technical Stack" }),
          el("ul", { className: "resume-list" }, [
            el("li", { text: "Languages: Java, Core Java, SQL, JavaScript, TypeScript" }),
            el("li", { text: "Frameworks: React JS, Bootstrap, HTML5, CSS3" }),
            el("li", { text: "Databases: PostgreSQL, MySQL, SQLite, SQL Server" }),
            el("li", { text: "Tools: Git, GitHub, Eclipse IDE, VS Code, MATLAB" }),
          ]),
        ]),
        el("div", {}, [
          el("div", { className: "resume-block-title", text: "Selected Projects" }),
          el("ul", { className: "resume-list" }, [
            el("li", { text: "Class2Career-AI-Placement-Portal (Java, React JS, SQL)" }),
            el("li", { text: "Image Transmission Based OFDM Channel Estimation (MATLAB, DWT)" }),
            el("li", { text: "Probing Cane — Assistive IoT Stick (Embedded C, Sensors)" }),
          ]),
        ]),
      ]),
    ]);

    const fold4 = el("div", { className: "resume-fold-panel" }, [
      el("span", { className: "resume-sec-label", text: "03 / LEADERSHIP & CERTIFICATIONS" }),
      el("div", { className: "resume-two-col" }, [
        el("div", {}, [
          el("div", { className: "resume-block-title", text: "Leadership — TEXUS '25 & '24" }),
          el("p", {
            className: "resume-list",
            text: "Registration Head (TEXUS 2025, 400+ participants) & Technical Coordinator (TEXUS 2024, 100+ participants) at SRM IST.",
          }),
        ]),
        el("div", {}, [
          el("div", { className: "resume-block-title", text: "Certifications & Training" }),
          el("ul", { className: "resume-list" }, [
            el("li", { text: "HackerRank — SQL (Intermediate) Certification" }),
            el("li", { text: "CORIZO — Web Development Training (05-Jun-25 to 05-Jul-25)" }),
          ]),
        ]),
      ]),
    ]);

    const formattedWrap = el("div", {}, [fold1, fold2, fold3, fold4]);
    const pdfWrap = el("div", { attrs: { hidden: "" } }, [
      el("iframe", {
        className: "resume-pdf-frame",
        attrs: {
          src: "./assets/docs/Gutta-Tharun-Resume.pdf#view=FitH",
          title: "Gutta Tharun Resume PDF",
        },
      }),
    ]);

    const sheet = el("div", { className: "resume-sheet" }, [
      topbar,
      formattedWrap,
      pdfWrap,
    ]);

    const setMode = (mode) => {
      viewMode = mode;
      formattedBtn.classList.toggle("is-active", mode === "formatted");
      pdfBtn.classList.toggle("is-active", mode === "pdf");
      formattedWrap.hidden = mode !== "formatted";
      pdfWrap.hidden = mode !== "pdf";
    };

    formattedBtn.addEventListener("click", () => setMode("formatted"));
    pdfBtn.addEventListener("click", () => setMode("pdf"));

    const close = () => {
      overlayEl.classList.remove("is-open");
      overlayEl.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (releaseTrap) {
        releaseTrap();
        releaseTrap = null;
      }
    };

    closeBtn.addEventListener("click", close);

    overlayEl = el(
      "div",
      {
        className: "resume-overlay",
        attrs: {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Resume Viewer",
          "aria-hidden": "true",
        },
        on: {
          click: (e) => {
            if (e.target === overlayEl) close();
          },
        },
      },
      el("div", { className: "resume-stage" }, sheet)
    );

    overlayEl._close = close;
    overlayEl._panels = [fold1, fold2, fold3, fold4];
    document.body.appendChild(overlayEl);
  }

  overlayEl.classList.add("is-open");
  overlayEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (!prefersReducedMotion()) {
    const panels = overlayEl._panels;
    panels.forEach((p) => {
      p.style.opacity = "0";
      p.style.transform = "rotateX(-78deg) translateY(-10px)";
    });

    animeAnimate(panels, {
      rotateX: [-78, 0],
      translateY: [-10, 0],
      opacity: [0, 1],
      duration: 620,
      delay: animeStagger(95, { start: 40 }),
      ease: "outBack(1.15)",
    });
  }

  releaseTrap = trapFocus(overlayEl.querySelector(".resume-sheet"), overlayEl._close);
}
