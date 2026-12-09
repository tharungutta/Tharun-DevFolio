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
      subtitle: "Role-based placement & skill-gap platform for students, recruiters, and officers.",
      description:
        "Built with Java 17, Spring Boot 3.4, MySQL 8, and React 18, featuring ATS resume scoring, proctored skill tests, and Gemini AI study roadmaps.",
      technologies: [
        "Java 17",
        "Spring Boot",
        "MySQL 8",
        "React 18",
        "Gemini AI",
      ],
      features: [
        "ATS resume gate (>80% match) & automated skill-gap analyzer",
        "Student, Recruiter & Placement Officer workspaces",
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
      subtitle: "Devotion · Unity · Service — transparent community festival fund tracker & PWA.",
      description:
        "Mobile-first PWA syncing monthly contributions, Google Drive payment proofs, UPI QR payments, and Web Audio temple bell acoustics.",
      technologies: [
        "HTML5 / CSS3",
        "ES6+ JS",
        "PWA",
        "Google Sheets",
        "Web Audio",
      ],
      features: [
        "Live Google Sheets & Drive proof sync with role-based admin receipts",
        "Interactive Flower Seva & synthesized Web Audio temple bell chimes",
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
      subtitle: "Responsive celebration showcase for weddings, milestones, and bespoke styling.",
      description:
        "Presents curated event themes and planning services with responsive layouts and fast static delivery on Netlify.",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive UI",
        "Netlify",
      ],
      features: [
        "Celebration-themed visual storytelling across desktop and mobile",
        "Streamlined service navigation & fast static CDN deployment",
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
