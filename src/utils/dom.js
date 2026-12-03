/**
 * Lightweight DOM & SVG creation helpers + accessible focus-trap utility.
 */

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Creates a DOM element with attributes, classes, dataset, and children.
 * @param {string} tag
 * @param {Object} [options]
 * @param {Array|Node|string} [children]
 * @returns {HTMLElement}
 */
export function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);

  if (options.className) node.className = options.className;
  if (options.id) node.id = options.id;
  if (options.text !== undefined) node.textContent = options.text;
  if (options.html !== undefined) node.innerHTML = options.html;

  if (options.attrs) {
    for (const [key, val] of Object.entries(options.attrs)) {
      if (val !== undefined && val !== null) {
        node.setAttribute(key, String(val));
      }
    }
  }

  if (options.dataset) {
    for (const [key, val] of Object.entries(options.dataset)) {
      if (val !== undefined && val !== null) {
        node.dataset[key] = String(val);
      }
    }
  }

  if (options.on) {
    for (const [event, handler] of Object.entries(options.on)) {
      node.addEventListener(event, handler);
    }
  }

  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(
      typeof child === "string" ? document.createTextNode(child) : child
    );
  }

  return node;
}

/**
 * Creates an SVG element cleanly in the SVG namespace.
 * @param {string} tag
 * @param {Object} [attrs]
 * @param {Array} [children]
 * @returns {SVGElement}
 */
export function svgEl(tag, attrs = {}, children = []) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val !== undefined && val !== null) {
      node.setAttribute(key, String(val));
    }
  }
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child) node.appendChild(child);
  }
  return node;
}

/**
 * Traps keyboard Tab focus inside an active container (modal or drawer).
 * Returns a cleanup function that restores focus to the trigger element.
 * @param {HTMLElement} container
 * @param {Function} [onEscape]
 * @returns {Function}
 */
export function trapFocus(container, onEscape) {
  const previousFocus = document.activeElement;
  const focusableSelector =
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const getFocusable = () =>
    Array.from(container.querySelectorAll(focusableSelector)).filter(
      (item) => item.offsetParent !== null
    );

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && onEscape) {
      event.preventDefault();
      onEscape();
      return;
    }
    if (event.key !== "Tab") return;

    const items = getFocusable();
    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  container.addEventListener("keydown", handleKeyDown);
  const initial = getFocusable()[0];
  if (initial) initial.focus();

  return () => {
    container.removeEventListener("keydown", handleKeyDown);
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  };
}
