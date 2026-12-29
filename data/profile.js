/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — the only file you need to edit.
 * ─────────────────────────────────────────────────────────────
 *  - Add/remove a project, job, skill or social link by editing
 *    the arrays below. The page re-renders from this data.
 *  - Reorder or hide whole sections in `sections` at the bottom.
 *  - Icons use Font Awesome 6 class names: https://fontawesome.com/icons
 *  - Set any optional field to `null` (or delete it) to hide it.
 */

export default {
  meta: {
    title: "Ashok Kumar | SDE and backend developer",
    description:
      "Ashok Kumar is a backend-focused software engineer building scalable systems, efficient APIs and AI-powered applications.",
    url: "https://ashok-kumar-dev.vercel.app",
  },

  person: {
    name: "Ashok Kumar",
    logo: "ASHOK", // text shown in the header
    role: "Software Engineer",
    photo: "assets/profile.png",
    resume: "assets/Ashok_Kumar_Resume.pdf",
    email: "ashokkumar.vg2@gmail.com",
    location: "Guntur, Andhra Pradesh, India",
    availability: "Available for opportunities", // null to hide the badge
  },

  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ashok-kumar-767298260/", icon: "fa-brands fa-linkedin-in" },
    { label: "GitHub", url: "https://github.com/ashokkumar272", icon: "fa-brands fa-github" },
    { label: "X", url: "https://x.com/Ashok_Kumar_272", icon: "fa-brands fa-x-twitter" },
    { label: "Instagram", url: "https://www.instagram.com/ashok_kumar.272/", icon: "fa-brands fa-instagram" },
  ],

  hero: {
    greeting: "Hi, I'm",
    tagline:
      "I build web, mobile, and desktop apps, taking ownership of everything from the user interface and backend APIs to deployment. At Autodesk, I built a C++ feature that helps Fusion users diagnose licensing issues.",
    // `href: "resume"` is a shortcut for person.resume
    actions: [
      { label: "Resume", href: "resume", icon: "fa-solid fa-file-arrow-down", variant: "primary", external: true },
      { label: "See projects", href: "#portfolio", variant: "outline" },
    ],
  },

  about: {
    paragraphs: [
      "I’m a Computer Science student at SRM University–AP. I like spotting small frustrations in everyday tasks and building software to fix them.",
      "During my SDE internship at **Autodesk**, I built C++ licensing diagnostics for Fusion and added one-click support reporting so users could skip manual log collection.",
      "At **Edubot Technologies**, I built FinLogix, a full-stack personal finance app.",
      "I’m certified in Java SE 17 and Oracle Cloud Infrastructure.",
    ],
  },

  skills: [
    { group: "Languages", icon: "fa-solid fa-code", items: ["Java", "C++", "Python", "SQL", "TypeScript", "JavaScript"] },
    { group: "Backend & APIs", icon: "fa-solid fa-server", items: ["Spring Boot", "FastAPI", "Flask", "Node.js", "Express.js", "REST APIs"] },
    { group: "Systems & Networking", icon: "fa-solid fa-network-wired", items: ["Multithreading", "Thread Pools", "Socket Programming", "TCP/IP", "WebSockets", "Socket.IO"] },
    { group: "Databases & Persistence", icon: "fa-solid fa-database", items: ["PostgreSQL", "MySQL", "MongoDB", "SQL Query Optimization", "Spring Data JPA", "Hibernate"] },
    { group: "Authentication & Access Control", icon: "fa-solid fa-user-shield", items: ["OAuth 2.0", "JWT", "Role-Based Access Control"] },
    { group: "Frontend & Desktop", icon: "fa-solid fa-display", items: ["React", "Qt", "HTML/CSS", "Tailwind CSS"] },
    { group: "Cloud & Developer Tools", icon: "fa-solid fa-cloud", items: ["Azure", "Docker", "Linux", "Git", "GitHub Actions", "Maven"] },
    { group: "AI Integration", icon: "fa-solid fa-robot", items: ["Azure OpenAI", "Gemini API", "Semantic Search", "Document Q&A"] },
  ],

  certifications: [
    { title: "Oracle Certified Professional: Java SE 17 Developer", icon: "fa-solid fa-certificate" },
    { title: "Oracle Cloud Infrastructure Architect Associate", icon: "fa-solid fa-certificate" },
    { title: "AWS Educate: Machine Learning Foundations", icon: "fa-solid fa-certificate" },
    { title: "AWS Educate: Cloud 101", icon: "fa-solid fa-certificate" },
  ],
  experience: [
    {
      role: "Software Development Engineer (SDE) Intern",
      org: "Autodesk",
      period: "July 2026–December 2026",
      description:
        "Built C++ licensing diagnostics and recovery workflows for Autodesk Fusion.",
      outcomes: [
        "Detected licensing issues with over 90% accuracy using logs, cache files, and account data.",
        "Added one-click reporting in Qt so users could send support details without collecting logs manually.",
      ],
    },
    {
      role: "Software engineering intern",
      org: "Edubot Technologies",
      period: "May 2025–July 2025",
      description:
        "Built FinLogix, a personal finance app for tracking transactions and exploring spending patterns.",
      outcomes: [
        "Connected a React and TypeScript interface to authenticated Flask APIs and AI-powered financial insights.",
        "Tuned PostgreSQL queries to keep API responses under 200 ms under concurrent load.",
      ],
    },
    {
      role: "Member",
      org: "NextTech Lab",
      period: "September 2023–September 2025",
      description:
        "Actively involved in peer-driven learning and technical problem solving. Worked on multiple full-stack and backend-focused projects. Participated in technical discussions, code reviews, and collaborative development.",
    },
  ],

  education: [
    {
      role: "B.Tech Computer Science",
      org: "SRM University",
      period: "August 2023–May 2027",
      current: true,
      description:
        "CGPA 9.04/10. Coursework includes data structures, algorithms, database systems, and software engineering.",
    },
  ],

  /**
   * Projects render in this order. `category` drives the filter chips
   * (a project can have several). `demo` / `source` are optional.
   */
  projects: [
    {
      title: "Multithreaded chat server",
      image: "assets/chatServer.png",
      category: ["Backend"],
      description:
        "Engineered a Java chat server that handles 120+ simultaneous clients with thread pools and non-blocking TCP/IP sockets. Thread-safe messaging reduced delivery latency by 35%, while a modular command-dispatch protocol cut new-feature integration time by 40%.",
      tags: ["Java", "Socket programming", "Multithreading", "Thread pools", "TCP/IP", "OOP"],
      demo: null,
      source: "https://github.com/ashokkumar272/Multithreaded-Chat-Server",
    },
    {
      title: "StudyGenie – AI learning assistant",
      image: "assets/studygenie.png",
      category: ["AI", "Full stack"],
      description:
        "An AI-driven study assistant that provides instant doubt resolution and contextual responses using NLP and real-time communication.",
      tags: ["React.js", "Node.js", "MongoDB", "Google Gemini API", "Socket.IO", "Tailwind CSS"],
      demo: "https://studygenie-7fc7.onrender.com/",
      source: "https://github.com/ashokkumar272/StudyGenie",
    },
    {
      title: "TrainBuddy – Social travel platform",
      image: "assets/trainbuddy.png",
      category: ["Full stack"],
      description: "A real-time platform connecting train travelers using WebSockets and interest-based matching.",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "REST APIs"],
      demo: "https://train-buddy.vercel.app/",
      source: "https://github.com/ashokkumar272/TrainBuddy",
    },
    {
      title: "FinLogix – Personal finance manager",
      image: "assets/finlogix.jpg",
      category: ["Full stack"],
      description: "Full-stack personal finance platform with transaction tracking, dashboard analytics, JWT authentication, and AI-powered financial insights. Optimized PostgreSQL query patterns to maintain sub-200 ms response times under concurrent load.",
      tags: ["React", "TypeScript", "Flask", "PostgreSQL", "JWT", "REST APIs"],
      demo: "https://fin-logix.vercel.app",
      source: "https://github.com/ashokkumar272/FinLogix",
    },
  ],

  contact: {
    scheduling: {
      title: "Schedule a meeting",
      text: "Want to chat? Book a time that works for you.",
      label: "Book a call",
      url: "https://cal.com/ashok-kumar",
    },
  },

  /**
   * Page layout. Order here = order on the page and in the nav.
   * `type` picks the renderer in js/sections/index.js.
   * Remove an entry (or set `hidden: true`) to hide a section.
   */
  sections: [
    { id: "home", type: "hero", nav: "Home" },
    {
      id: "about",
      type: "about",
      nav: "About",
      heading: { eyebrow: "Who I am", title: "About", highlight: "me" },
    },
    {
      id: "experience",
      type: "experience",
      nav: "Experience",
      heading: { eyebrow: "Journey", title: "Experience and", highlight: "education" },
    },
    {
      id: "portfolio",
      type: "projects",
      nav: "Projects",
      heading: {
        eyebrow: "Selected work",
        title: "My",
        highlight: "projects",
      },
    },
    {
      id: "contact",
      type: "contact",
      nav: "Contact",
      heading: {
        eyebrow: "Say hello",
        title: "Get in",
        highlight: "touch",
        intro: "Let's discuss opportunities and collaborations.",
      },
    },
  ],
};
