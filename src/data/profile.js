/**
 * Centralized Personal Profile & Editorial Copy
 */

export const PROFILE = {
  monogram: "TG",
  name: "GUTTA THARUN",
  shortName: "Gutta Tharun",
  role: "Java Full Stack Developer",
  tagline:
    "Building thoughtful digital experiences through clean code, creative design and problem-solving.",
  locationTag: "B.Tech ECE '26 · Hyderabad",
  portrait: {
    webp: "./assets/images/tharun-portrait.webp",
    fallback: "./assets/images/tharun-portrait.jpg",
    alt: "Monochrome editorial portrait of Gutta Tharun seated in a tailored suit",
    caption: "Plate 01 — Gutta Tharun, Java Full Stack Developer",
  },
  heroActions: {
    primary: {
      label: "Explore My Work",
      href: "#projects",
    },
    secondary: {
      label: "Get In Touch",
      href: "#contact",
    },
    resume: {
      label: "Resume",
      placeholderNote:
        "Resume PDF slot is configured in src/data/contact.js. Drop your PDF into public/assets/ and set resume.url to enable direct download.",
    },
  },
  about: {
    index: "01",
    eyebrow: "About Me",
    headline: "An Engineer by Education. A Developer by Passion.",
    personalTagline:
      "“Driven by curiosity. Powered by code. Inspired by possibilities.”",
    paragraphs: [
      "I'm Gutta Tharun, an Electronics and Communication Engineering graduate from SRM Institute of Science and Technology with a passion for Java Full Stack Development.",
      "I enjoy transforming ideas into responsive, intuitive and functional web applications. With a strong foundation in Java, SQL and modern frontend technologies, I combine analytical thinking with creative problem-solving to build meaningful digital experiences.",
      "I'm a curious learner, adaptable developer and technology enthusiast, constantly exploring new possibilities and improving my craft.",
    ],
    highlights: [
      {
        id: "cgpa",
        metric: "9.46/10",
        animateTarget: 9.46,
        decimals: 2,
        suffix: "/10",
        label: "Academic CGPA",
        detail: "SRM Institute of Science and Technology",
        span: "tall",
      },
      {
        id: "fullstack",
        metric: "Full Stack",
        label: "Development Focus",
        detail: "Java · React · SQL",
        span: "dark",
      },
      {
        id: "texus",
        metric: "400+",
        animateTarget: 400,
        decimals: 0,
        suffix: "+",
        label: "Participants Coordinated",
        detail: "Registration Head, TEXUS 2025",
        span: "accent",
      },
      {
        id: "certified",
        metric: "Certified",
        label: "Technical Skills",
        detail:
          "HackerRank SQL Intermediate Certification & CORIZO Web Development Training",
        certificate: {
          title: "CORIZO — Certificate of Training (Web Development)",
          issuer: "CORIZO · Skill India · NSDC",
          credentialId: "CRZ104367",
          period: "05-Jun-25 to 05-Jul-25",
          previewImg: "./assets/images/corizo-certificate.webp",
          pdfUrl: "./assets/docs/CORIZO-Web-Development-Certificate.pdf",
          secondaryBadge: "HackerRank — SQL (Intermediate) Certified",
        },
        span: "wide",
      },
    ],
    personalInfo: [
      { label: "Name", value: "Gutta Tharun" },
      {
        label: "Education",
        value: "B.Tech – Electronics and Communication Engineering",
      },
      {
        label: "University",
        value: "SRM Institute of Science and Technology, Chennai",
      },
      { label: "Graduation", value: "2026" },
      { label: "Location", value: "Hyderabad, Telangana, India" },
      { label: "Domain", value: "Java Full Stack Development" },
      { label: "Interests", value: "Software Development, UI/UX and Technology" },
    ],
    qualities: [
      {
        label: "Creative Thinker",
        note: "Connecting technical constraints with original visual solutions.",
      },
      {
        label: "Problem Solver",
        note: "Breaking complex full-stack challenges into clean, testable steps.",
      },
      {
        label: "Quick Learner",
        note: "Picking up new frameworks, APIs, and patterns through hands-on builds.",
      },
      {
        label: "Adaptable",
        note: "Shifting smoothly across backend logic, SQL modeling, and frontend UI.",
      },
      {
        label: "Team Player",
        note: "Coordinating technical workflows and people clearly—proven at TEXUS 2025.",
      },
      {
        label: "Detail-Oriented",
        note: "Sweating edge cases, alignment, accessibility, and clean code structure.",
      },
    ],
  },
};
