/**
 * Contact & Architectural Footer — Darkroom Closing Folio + 3D Developer Calling Card
 */
import { el } from "../utils/dom.js";
import { iconSvg, tgMonogramSvg } from "../utils/icons.js";
import { copyToClipboard } from "../utils/clipboard.js";
import { scrollToTarget } from "../utils/smoothScroll.js";
import { bindCardTilt } from "../animations/tiltCard.js";
import { openResumeViewer } from "./ResumeViewer.js";
import { showToast } from "./Modal.js";
import { CONTACT_SECTION } from "../data/contact.js";
import { PROFILE } from "../data/profile.js";

function formatHyderabadTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "IST";
  }
}

export function renderContactFooter() {
  const { index, eyebrow, headline, subhead, channels, socials, footer } = CONTACT_SECTION;

  const header = el("header", { className: "section-header" }, [
    el("div", { className: "section-meta-row" }, [
      el("span", { className: "section-index", text: index }),
      el("span", { className: "section-divider-slash", text: "/" }),
      el("span", { text: eyebrow }),
    ]),
    el("h2", { className: "section-title", text: "Direct Channels & Folio Close" }),
    el("p", {
      className: "section-lead",
      text: "Reach out directly via email, mobile, LinkedIn, or review my Resume PDF.",
    }),
  ]);

  const emailCh = channels.find((c) => c.id === "email");
  const phoneCh = channels.find((c) => c.id === "phone");
  const resumeSoc = socials.find((s) => s.id === "resume");

  const istClockEl = el("span", {
    className: "calling-ist-clock",
    text: `HYD · ${formatHyderabadTime()} IST`,
  });

  // 3D Interactive Developer Calling Card
  const callingCard = el(
    "div",
    { className: "calling-card", attrs: { "data-reveal": "" } },
    [
      el("div", { className: "calling-card-top" }, [
        el("span", { className: "calling-card-status" }, [
          el("span", { className: "calling-live-dot", attrs: { "aria-hidden": "true" } }),
          el("span", { text: "Open to Java Full Stack Roles" }),
        ]),
        istClockEl,
      ]),
      el("div", { className: "calling-card-identity" }, [
        el("div", {}, [
          el("div", { className: "calling-name", text: PROFILE.name }),
          el("div", {
            className: "calling-role",
            text: `${PROFILE.role} · SRM IST '26`,
          }),
        ]),
        el("span", { html: tgMonogramSvg(42) }),
      ]),
      el("div", { className: "calling-card-actions" }, [
        el(
          "a",
          {
            className: "btn btn-primary",
            attrs: { href: emailCh.href },
          },
          [el("span", { html: iconSvg("mail", 15) }), el("span", { text: "Email Me" })]
        ),
        el(
          "a",
          {
            className: "btn btn-secondary",
            attrs: { href: phoneCh.href },
          },
          [el("span", { html: iconSvg("phone", 15) }), el("span", { text: "Call" })]
        ),
        el(
          "button",
          {
            className: "btn btn-secondary",
            attrs: { type: "button", "data-cursor-badge": "UNFOLD" },
            on: { click: () => openResumeViewer() },
          },
          [el("span", { html: iconSvg("fileText", 15) }), el("span", { text: "Resume PDF" })]
        ),
      ]),
    ]
  );

  const channelRows = el(
    "div",
    { className: "contact-channels" },
    channels.map((ch) => {
      const copyBtn = ch.copyable
        ? el(
            "button",
            {
              className: "contact-copy-btn",
              attrs: { type: "button", "aria-label": `Copy ${ch.label}` },
              on: {
                click: async () => {
                  const ok = await copyToClipboard(ch.value);
                  showToast(
                    ok ? `${ch.label} copied: ${ch.value}` : `${ch.label}: ${ch.value}`
                  );
                },
              },
            },
            [el("span", { html: iconSvg("copy", 13) }), el("span", { text: "Copy" })]
          )
        : null;

      const valueNode = ch.href
        ? el("a", {
            className: "contact-row-value",
            text: ch.value,
            attrs: { href: ch.href },
          })
        : el("span", { className: "contact-row-value", text: ch.value });

      return el("div", { className: "contact-row" }, [
        el("div", { className: "contact-row-left" }, [
          el("span", { className: "contact-icon-box", html: iconSvg(ch.iconKey, 16) }),
          el("div", {}, [
            el("div", { className: "contact-row-label", text: ch.label }),
            valueNode,
          ]),
        ]),
        copyBtn,
      ]);
    })
  );

  const leftCol = el("div", { className: "contact-statement" }, [
    el("h3", { className: "contact-headline", text: headline, attrs: { "data-reveal": "" } }),
    el("p", { className: "contact-subhead", text: subhead, attrs: { "data-reveal": "" } }),
    callingCard,
    channelRows,
  ]);

  // Interactive Inquiry Composer
  const nameInput = el("input", {
    id: "inquiry-name",
    className: "field-input",
    attrs: { type: "text", name: "name", placeholder: "Your name or recruiting team", required: "" },
  });
  const emailInput = el("input", {
    id: "inquiry-email",
    className: "field-input",
    attrs: { type: "email", name: "email", placeholder: "name@company.com", required: "" },
  });
  const msgInput = el("textarea", {
    id: "inquiry-message",
    className: "field-textarea",
    attrs: { name: "message", placeholder: "Share role details, interview schedule, or project context", required: "" },
  });

  const form = el(
    "form",
    {
      className: "composer-form",
      on: {
        submit: async (e) => {
          e.preventDefault();
          const sender = nameInput.value.trim();
          const senderEmail = emailInput.value.trim();
          const message = msgInput.value.trim();
          if (!sender || !senderEmail || !message) return;

          const formatted = `To: ${PROFILE.shortName} (${emailCh.value})\nFrom: ${sender} (${senderEmail})\n\n${message}`;
          await copyToClipboard(formatted);
          const subject = encodeURIComponent(`Portfolio Inquiry from ${sender}`);
          const body = encodeURIComponent(formatted);
          window.location.href = `${emailCh.href}?subject=${subject}&body=${body}`;
          showToast("Opening email app & copied inquiry to clipboard");
          form.reset();
        },
      },
    },
    [
      el("div", { className: "field-group" }, [
        el("label", { className: "field-label", text: "Name", attrs: { for: "inquiry-name" } }),
        nameInput,
      ]),
      el("div", { className: "field-group" }, [
        el("label", { className: "field-label", text: "Email", attrs: { for: "inquiry-email" } }),
        emailInput,
      ]),
      el("div", { className: "field-group" }, [
        el("label", { className: "field-label", text: "Message", attrs: { for: "inquiry-message" } }),
        msgInput,
      ]),
      el(
        "button",
        {
          className: "btn btn-primary",
          attrs: { type: "submit", "data-magnetic": "", "data-magnetic-max": "5" },
        },
        ["Send Inquiry", el("span", { html: iconSvg("arrowRight", 16) })]
      ),
      el("p", {
        className: "composer-note",
        text: `Composes directly to ${emailCh.value} and copies your message as backup.`,
      }),
    ]
  );

  const socialGrid = el(
    "div",
    { className: "social-links-grid" },
    socials.map((soc) => {
      const inner = [
        el("div", {}, [
          el("div", { className: "social-card-title", text: soc.label }),
          el("div", { className: "social-card-handle", text: soc.handle }),
        ]),
        el("span", { html: iconSvg("arrowUpRight", 16) }),
      ];

      if (soc.id === "resume") {
        return el(
          "button",
          {
            className: "social-card",
            attrs: { type: "button", "data-cursor-badge": "UNFOLD" },
            on: { click: () => openResumeViewer() },
          },
          inner
        );
      }

      return el(
        "a",
        {
          className: "social-card",
          attrs: {
            href: soc.url,
            target: "_blank",
            rel: "noopener noreferrer",
          },
        },
        inner
      );
    })
  );

  const rightCol = el("div", { className: "contact-right" }, [
    el("div", { className: "contact-composer", attrs: { "data-reveal": "" } }, [
      el("h3", { className: "composer-title", text: "Send a Quick Note" }),
      form,
    ]),
    socialGrid,
  ]);

  const footerEl = el("footer", { className: "site-footer" }, [
    el("div", { className: "footer-left" }, [
      el("span", { html: tgMonogramSvg(38) }),
      el("div", { className: "footer-colophon" }, [
        el("span", {
          className: "footer-credit",
          text: `© ${footer.year} ${PROFILE.shortName} — ${footer.credit}`,
        }),
        el("span", { className: "footer-stack", text: footer.stackNote }),
      ]),
    ]),
    el("div", { className: "footer-right" }, [
      el(
        "button",
        {
          className: "back-to-top",
          attrs: { type: "button", "data-magnetic": "", "data-magnetic-max": "5" },
          on: { click: () => scrollToTarget("#home") },
        },
        [el("span", { text: "Back to Top" }), el("span", { html: iconSvg("arrowUp", 14) })]
      ),
    ]),
  ]);

  const section = el(
    "section",
    { id: "contact", className: "section section-dark contact-section" },
    el("div", { className: "container" }, [
      header,
      el("div", { className: "contact-grid" }, [leftCol, rightCol]),
      footerEl,
    ])
  );

  const init = () => {
    const stopTilt = bindCardTilt(callingCard, 5);
    const clockTimer = window.setInterval(() => {
      istClockEl.textContent = `HYD · ${formatHyderabadTime()} IST`;
    }, 30000);
    return () => {
      stopTilt();
      clearInterval(clockTimer);
    };
  };

  return { element: section, init };
}
