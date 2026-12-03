/**
 * Shared Accessible Modal & Live Toast Notification System
 */
import { el, trapFocus } from "../utils/dom.js";
import { iconSvg } from "../utils/icons.js";

let modalBackdrop = null;
let modalTitleEl = null;
let modalEyebrowEl = null;
let modalBodyEl = null;
let releaseTrap = null;
let toastTimer = 0;

function ensureModalDom() {
  if (modalBackdrop) return;

  modalEyebrowEl = el("div", { className: "section-meta-row" });
  modalTitleEl = el("h3", { className: "modal-title", id: "portfolio-modal-title" });
  const closeBtn = el("button", {
    className: "modal-close",
    attrs: { type: "button", "aria-label": "Close dialog" },
    html: iconSvg("close", 18),
    on: { click: closeModal },
  });

  const header = el("div", { className: "modal-header" }, [
    el("div", {}, [modalEyebrowEl, modalTitleEl]),
    closeBtn,
  ]);

  modalBodyEl = el("div", { className: "modal-body" });
  const panel = el(
    "div",
    {
      className: "modal-panel",
      attrs: {
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "portfolio-modal-title",
      },
    },
    [header, modalBodyEl]
  );

  modalBackdrop = el(
    "div",
    {
      className: "modal-backdrop",
      attrs: { "aria-hidden": "true" },
      on: {
        click: (e) => {
          if (e.target === modalBackdrop) closeModal();
        },
      },
    },
    panel
  );

  document.body.appendChild(modalBackdrop);
}

export function openModal({ eyebrow = "Notice", title = "", content = [] }) {
  ensureModalDom();
  modalEyebrowEl.textContent = eyebrow;
  modalTitleEl.textContent = title;
  modalBodyEl.innerHTML = "";

  const nodes = Array.isArray(content) ? content : [content];
  nodes.forEach((item) => {
    if (!item) return;
    modalBodyEl.appendChild(
      typeof item === "string" ? el("p", { text: item }) : item
    );
  });

  modalBackdrop.setAttribute("aria-hidden", "false");
  modalBackdrop.classList.add("is-open");
  document.body.style.overflow = "hidden";

  const panel = modalBackdrop.querySelector(".modal-panel");
  releaseTrap = trapFocus(panel, closeModal);
}

export function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove("is-open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (releaseTrap) {
    releaseTrap();
    releaseTrap = null;
  }
}

export function showToast(message) {
  let region = document.getElementById("toast-region");
  if (!region) {
    region = el("div", {
      id: "toast-region",
      className: "toast-region",
      attrs: { "aria-live": "polite", role: "status" },
    });
    document.body.appendChild(region);
  }

  region.innerHTML = "";
  const pill = el("div", { className: "toast-pill", text: message });
  region.appendChild(pill);

  requestAnimationFrame(() => {
    pill.classList.add("is-visible");
  });

  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    pill.classList.remove("is-visible");
  }, 2600);
}
