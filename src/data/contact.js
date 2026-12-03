/**
 * Centralized Contact, Socials & Resume Configuration
 */

export const CONTACT_SECTION = {
  index: "05",
  eyebrow: "Contact & Colophon",
  headline: "Let's build something deliberate",
  subhead:
    "Available for Java Full Stack Developer roles, software engineering opportunities, and thoughtful web collaborations.",
  channels: [
    {
      id: "email",
      label: "Email",
      value: "tharungutta123@gmail.com",
      href: "mailto:tharungutta123@gmail.com",
      copyable: true,
      iconKey: "mail",
    },
    {
      id: "phone",
      label: "Mobile",
      value: "+91 9392618109",
      href: "tel:+919392618109",
      copyable: true,
      iconKey: "phone",
    },
    {
      id: "location",
      label: "Location",
      value: "Hyderabad, Telangana, India",
      href: null,
      copyable: false,
      iconKey: "mapPin",
    },
  ],
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/tharun-gutta",
      url: "https://www.linkedin.com/in/tharun-gutta-2a24b4251?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      iconKey: "linkedin",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/tharungutta",
      url: "https://github.com/tharungutta",
      iconKey: "github",
    },
    {
      id: "resume",
      label: "Resume / CV (PDF)",
      handle: "Gutta-Tharun-Resume.pdf — View or Download",
      url: "./assets/docs/Gutta-Tharun-Resume.pdf",
      iconKey: "fileText",
    },
  ],
  footer: {
    credit: "Designed & engineered by Gutta Tharun",
    stackNote: "HTML5 · CSS3 · Vanilla ES6+ · Vite · Motion · Anime.js",
    year: "2026",
  },
};
