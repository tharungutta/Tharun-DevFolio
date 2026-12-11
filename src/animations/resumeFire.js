import { ignite } from "./uipeak-fire-button.js";

export function initResumeFire(button) {
  if (!button) return () => {};
  button.classList.add("resume-fire");
  // Preserve original click action and original document icon.
  button.removeAttribute("data-magnetic");
  button.removeAttribute("data-magnetic-max");
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const effect = ignite(button);
  return () => effect.destroy();
}
