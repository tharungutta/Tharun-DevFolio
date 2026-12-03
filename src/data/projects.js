/**
 * Selected Projects Showcase Data — Tailored to Tharun's 3 Live Deployed Projects
 */

export const PROJECTS_SECTION = {
  index: "03",
  eyebrow: "Selected Projects",
  headline: "Three production builds, each crafted for its own domain.",
  intro:
    "From an enterprise-style Java & Spring Boot AI placement portal to a live community PWA and a responsive celebration showcase.",
  projects: [
    {
      id: "class2career",
      number: "01",
      theme: "career-tech",
      themeBadge: "AI & Java Full Stack",
      category: "Campus Placement & Skill-Gap Platform",
      title: "Class2Career — AI Smart Placement Portal",
      subtitle:
        "Connecting students, recruiters, and campus placement officers inside one role-based full-stack workspace.",
      description:
        "Built with Java 17, Spring Boot 3.4, Spring Security (HttpOnly JWT + CSRF), MySQL 8, and React 18, Class2Career combines ATS resume analysis, skill-gap matching, proctored 20-question skill assessments, and Gemini-powered study roadmaps.",
      technologies: [
        "Java 17",
        "Spring Boot 3.4",
        "Spring Security",
        "MySQL 8.0",
        "React 18",
        "TypeScript",
        "Google Gemini",
        "Railway",
      ],
      features: [
        "Three dedicated workspaces: Student, Recruiter & Placement Officer",
        "ATS resume compatibility scoring (>80% application gate) & skill-gap analyzer",
        "Proctored MCQ skill verification tests & Gemini AI study roadmaps",
      ],
      links: {
        github: {
          label: "GitHub Repository",
          url: "https://github.com/tharungutta/Class2Career-AI-Placement-Portal",
        },
        live: {
          label: "Live Application",
          url: "https://class2career-ai-placement-portal-production.up.railway.app/",
        },
      },
      previewConfig: {
        headerUrl: "class2career-ai-placement-portal-production.up.railway.app",
        roles: [
          {
            id: "student",
            label: "Student",
            kicker: "Career Readiness Workspace",
            items: [
              { title: "Skill-Gap Matrix", meta: "Java · SQL · React Match" },
              { title: "ATS Resume Gate", meta: "Apache PDFBox Score" },
              { title: "AI Study Roadmap", meta: "Gemini Deadline Plan" },
            ],
          },
          {
            id: "recruiter",
            label: "Recruiter",
            kicker: "Hiring & Shortlist Console",
            items: [
              { title: "Job Postings", meta: "Eligibility & CGPA Rules" },
              { title: "Candidate Pipeline", meta: "Bulk Shortlist & CSV" },
              { title: "Drive Scheduler", meta: "Assessment & Interviews" },
            ],
          },
          {
            id: "officer",
            label: "Placement Officer",
            kicker: "Campus Drive Oversight",
            items: [
              { title: "Funnel Telemetry", meta: "Cohort Placement Trends" },
              { title: "Missing Skills Map", meta: "Batch Gap Insights" },
              { title: "Verified Companies", meta: "Campus Drive Calendar" },
            ],
          },
        ],
      },
    },
    {
      id: "svys",
      number: "02",
      theme: "temple-festival",
      themeBadge: "Community PWA · Live Ledger",
      category: "Festival Savings & Contribution Tracker",
      title: "Sri Vinayaka Yuva Sena (SVYS)",
      subtitle:
        "Devotion · Unity · Service — transparent community fund tracking, verified receipts, and offline PWA resilience.",
      description:
        "A mobile-first community web application for annual Ganesh Chaturthi celebrations. Syncs monthly collections, Google Drive payment proofs, festival expenses, UPI QR payments, Web Audio temple bell acoustics, and role-based admin receipts.",
      technologies: [
        "HTML5 / CSS3",
        "JavaScript ES6+",
        "PWA / Service Worker",
        "Google Sheets API",
        "Apps Script",
        "Web Audio API",
        "Vercel",
      ],
      features: [
        "Live Google Sheets & Drive synchronization with high-contrast proof viewer",
        "Role-based admin controls for WhatsApp receipts, reminders & Excel export",
        "Interactive Devotional Seva (synthesized temple bell harmonics & flower shower)",
      ],
      links: {
        github: {
          label: "GitHub Repository",
          url: "https://github.com/tharungutta/Sri_VinayakaYuvasena_2",
        },
        live: {
          label: "Live Website",
          url: "https://srivinayakayuvasena.vercel.app/",
        },
      },
      previewConfig: {
        headerUrl: "srivinayakayuvasena.vercel.app",
        treasuryStats: [
          { label: "Live Sync", value: "Google Sheets + Drive" },
          { label: "Payment Flow", value: "UPI QR + Deep Links" },
          { label: "Access Mode", value: "Public Ledger / Admin" },
        ],
        categories: [
          "Murti & Idol",
          "Mandap & Lighting",
          "Pooja & Flowers",
          "Annadanam",
        ],
      },
    },
    {
      id: "mekannamma",
      number: "03",
      theme: "event-atelier",
      themeBadge: "Event Design · Responsive Web",
      category: "Event Planning & Celebration Showcase",
      title: "Me Kannamma — Event Planner",
      subtitle:
        "An expressive, responsive web showcase crafted to present celebration styling, curated themes, and event planning services.",
      description:
        "Designed to give families and hosts an inviting digital storefront for exploring event concepts across devices—balancing atmospheric visual hierarchy, intuitive navigation, and fast static delivery on Netlify.",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive Layout",
        "Netlify",
      ],
      features: [
        "Celebration-oriented visual storytelling and responsive mobile-first grids",
        "Clear service presentation with streamlined visitor navigation",
        "Static CDN deployment configured on Netlify for rapid page loads",
      ],
      links: {
        github: {
          label: "GitHub Repository",
          url: "https://github.com/tharungutta/Me_Kannamma-Event_Planner",
        },
        live: {
          label: "Live Demo",
          url: "https://mekannamma-eventplanner.netlify.app/",
        },
      },
      previewConfig: {
        headerUrl: "mekannamma-eventplanner.netlify.app",
        moods: [
          {
            id: "weddings",
            label: "Weddings & Receptions",
            note: "Floral mandaps, warm ambient lighting & full guest hospitality curation.",
          },
          {
            id: "milestones",
            label: "Milestone Celebrations",
            note: "Intimate family gatherings, custom backdrops & stage aesthetics.",
          },
          {
            id: "bespoke",
            label: "Bespoke Styling",
            note: "Cohesive color palettes, table settings & memorable photo moments.",
          },
        ],
      },
    },
  ],
};
