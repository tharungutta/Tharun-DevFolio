/**
 * Decrypted Text Effect (Adapted from React Bits DecryptedText)
 * Subtle character-resolve transition for technical mono labels on trigger.
 */
import { prefersReducedMotion } from "./motionEngine.js";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-";

/**
 * Runs a crisp single-pass character decode into targetText.
 * @param {HTMLElement|null} element
 * @param {string} [targetText]
 * @param {number} [durationMs=340]
 */
export function runDecryptText(element, targetText, durationMs = 340) {
  if (!element) return;
  const finalStr = targetText ?? element.dataset.decryptText ?? element.textContent;
  if (!finalStr) return;

  if (prefersReducedMotion()) {
    element.textContent = finalStr;
    return;
  }

  const start = performance.now();
  const total = finalStr.length;

  const frame = (now) => {
    const progress = Math.min(1, (now - start) / durationMs);
    const resolvedCount = Math.floor(progress * total);

    let out = "";
    for (let i = 0; i < total; i++) {
      const ch = finalStr[i];
      if (ch === " " || i < resolvedCount) {
        out += ch;
      } else {
        out += GLYPHS[(i * 7 + Math.floor(now / 28)) % GLYPHS.length];
      }
    }

    element.textContent = out;
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      element.textContent = finalStr;
    }
  };

  requestAnimationFrame(frame);
}
