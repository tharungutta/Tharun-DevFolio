/**
 * Distinct Scroll-Driven Choreography per Section (via Motion scroll())
 * Every section reacts differently to scroll while only touching transform & opacity.
 */
import { animate, scroll } from "motion";
import { prefersReducedMotion } from "./motionEngine.js";

export function initDistinctScrollEffects() {
  if (prefersReducedMotion()) return () => {};

  const cleanups = [];

  // 1. About — Counter-scrubbing background watermark bands
  const about = document.getElementById("about");
  const bandA = about?.querySelector(".bg-band--a");
  const bandB = about?.querySelector(".bg-band--b");
  if (about && bandA && bandB) {
    cleanups.push(
      scroll(animate(bandA, { transform: ["translateX(0%)", "translateX(-14%)"] }), {
        target: about,
        offset: ["start end", "end start"],
      })
    );
    cleanups.push(
      scroll(animate(bandB, { transform: ["translateX(-12%)", "translateX(4%)"] }), {
        target: about,
        offset: ["start end", "end start"],
      })
    );
  }

  // 2. Skills — Observatory Arena scales cleanly into focus on scroll
  const skills = document.getElementById("skills");
  const stage = skills?.querySelector(".observatory-stage");
  if (skills && stage) {
    cleanups.push(
      scroll(
        animate(stage, {
          transform: ["scale(0.95) translateY(18px)", "scale(1) translateY(0px)"],
        }),
        { target: skills, offset: ["start end", "center center"] }
      )
    );
  }

  // 3. Projects — Alternating counter-glide on preview frames vs dossiers
  const projects = document.getElementById("projects");
  if (projects) {
    const plates = projects.querySelectorAll(".project-plate");
    plates.forEach((plate, idx) => {
      const preview = plate.querySelector(".project-preview-frame");
      if (!preview) return;
      const shift = idx % 2 === 0 ? "18px" : "-18px";
      cleanups.push(
        scroll(
          animate(preview, {
            transform: [`translateY(${shift})`, "translateY(0px)"],
          }),
          { target: plate, offset: ["start end", "center center"] }
        )
      );
    });
  }

  // 4. Journey — Scroll-linked horizontal rail progress bar
  const journey = document.getElementById("journey");
  const railFill = journey?.querySelector(".journey-rail-fill");
  if (journey && railFill) {
    cleanups.push(
      scroll(animate(railFill, { transform: ["scaleX(0.08)", "scaleX(1)"] }), {
        target: journey,
        offset: ["start 80%", "end 55%"],
      })
    );
  }

  // 5. Contact — Curtain rise on closing headline & watermark
  const contact = document.getElementById("contact");
  const watermark = contact?.querySelector(".contact-watermark");
  if (contact && watermark) {
    cleanups.push(
      scroll(
        animate(watermark, {
          transform: ["translateY(36px) scale(0.96)", "translateY(-12px) scale(1)"],
        }),
        { target: contact, offset: ["start end", "end end"] }
      )
    );
  }

  return () => {
    cleanups.forEach((fn) => {
      if (typeof fn === "function") fn();
    });
  };
}
