import { ignite } from "./uipeak-fire-button.js";

// DEVFOLIO: responsive original Resume
export function initResumeFire(button) {
  if (!button) return () => {};
  const desktop = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");
  const originalAttributes = ["data-magnetic", "data-magnetic-max"].map(name => [name, button.getAttribute(name)]);
  let effect = null;
  function restoreOriginal() {
    if (effect) { effect.destroy(); effect = null; }
    button.classList.remove("resume-fire", "fb-on");
    for (const [name, value] of originalAttributes) {
      if (value === null) button.removeAttribute(name);
      else button.setAttribute(name, value);
    }
  }
  function sync() {
    if (!desktop.matches) { restoreOriginal(); return; }
    if (effect) return;
    button.classList.add("resume-fire");
    button.removeAttribute("data-magnetic");
    button.removeAttribute("data-magnetic-max");
    effect = ignite(button);
  }
  desktop.addEventListener("change", sync);
  sync();
  return () => {
    desktop.removeEventListener("change", sync);
    restoreOriginal();
  };
}
