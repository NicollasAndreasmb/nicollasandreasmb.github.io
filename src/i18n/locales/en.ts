/* ============================================================================
 * i18n/locales/en.ts
 * ----------------------------------------------------------------------------
 * English dictionary. Must follow the exact shape of pt.ts (Dictionary type).
 * ============================================================================ */

import type { Dictionary } from "./pt";

const en: Dictionary = {
  meta: {
    homeTitle: "Nicollas Andreas | Systems & Data Analyst · SQL, Automation and Integration",
    homeDescription:
      "Nicollas Andreas — Computer Science student with hands-on experience in systems integration, SQL, PostgreSQL and process automation. Focused on systems analysis, data analysis and information quality.",
    projectsTitle: "Projects and case studies | Nicollas Andreas",
    projectsDescription:
      "Case studies by Nicollas Andreas: systems integration, data analysis and data quality, process automation, data modeling and web applications — professional, academic and personal.",
    caseTitle: "case study",
    notFoundTitle: "Page not found | Nicollas Andreas",
    ogAlt: "Nicollas Andreas — Systems Analyst, Data Analyst and Developer",
    personDescription:
      "Computer Science student with experience in systems integration, SQL, PostgreSQL and process automation, steering his career toward systems analysis and data analysis.",
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    language: "Language",
    toTop: "Back to top",
    prevProjects: "Previous projects",
    nextProjects: "Next projects",
    featured: "Featured projects",
    filterBy: "Filter by project type",
    projectList: "Project list",
    profileSummary: "Professional summary",
    focusAreas: "Focus areas",
    technologies: "Technologies",
    legend: "Legend",
    caseSections: "Case study sections",
    contactForm: "Contact form",
    portraitAlt: "Portrait of Nicollas Andreas",
  },
  nav: {
    profile: "Profile",
    areas: "Focus",
    experience: "Experience",
    projects: "Projects",
    about: "About",
    contact: "Contact",
  },
  hero: {
    kicker: "Open to opportunities · Jaboticabal, Brazil · remote",
    roles: ["Systems Analyst", "Data Analyst", "Developer"],
    statement: ["Understand systems. Interpret data.", "Anticipate problems."],
    lead: "Computer Science student with hands-on experience in systems integration, databases and automation. Before building a solution, I try to understand the process: where information flows, where it gets lost or contradicts itself, and what can go wrong along the way.",
    focus: ["Systems Analysis", "Data Intelligence", "Automation", "Information Integrity"],
    ctaProjects: "View projects",
    ctaResume: "Résumé (PDF, Portuguese)",
    ctaContact: "Contact",
    status: "Currently working",
    facts: [
      { label: "Current", value: "Registration Agent", detail: "Digital Certification · RV Unitas" },
      { label: "Education", value: "Computer Science", detail: "Centro Universitário Barão de Mauá" },
      { label: "Core skills", value: "SQL · PostgreSQL · Python · REST APIs", detail: "" },
      { label: "Highlight", value: "Hack Barão 2026", detail: "2nd place overall" },
    ],
  },
  profile: {
    label: "Profile",
    title: "How I think and work",
    intro:
      "A solution is only as good as the understanding of the problem behind it. My work follows four steps, in this order.",
    pillars: [
      {
        title: "Observe",
        lead: "Understand systems, processes and information flows.",
        detail: "Who uses the system, where each piece of data comes from and at which step it is created, changed or read.",
      },
      {
        title: "Analyze",
        lead: "Interpret data, identify patterns and investigate inconsistencies.",
        detail:
          "Cross-check records with SQL, compare what the system says with what actually happens and find the cause of the mismatch.",
      },
      {
        title: "Anticipate",
        lead: "Recognize vulnerabilities, potential failures and operational risks.",
        detail:
          "Ask what happens when data arrives incomplete, duplicated, outdated or from a source it shouldn't come from.",
      },
      {
        title: "Improve",
        lead: "Build solutions and make systems more reliable.",
        detail: "Automate what is repetitive and turn manual checks into rules the system itself enforces.",
      },
    ],
    insightTitle: "Systems are operated by people",
    insightText:
      "I care about how someone reads a screen, interprets a status and decides the next step, because many inconsistencies are born there, not in the code. Studying human behavior helps me design flows that reduce the room for error instead of relying on the user's attention.",
  },
  areas: {
    label: "Focus",
    title: "Areas I work in",
    intro:
      "Programming runs through all of them, but as a tool: to investigate, integrate, automate and turn information into results.",
    items: [
      {
        title: "Systems Analysis",
        badge: "Hands-on",
        description: "Understanding how a system works, how it connects to others and where it fails.",
        items: [
          "Requirements gathering and analysis",
          "Systems integration",
          "Data modeling and organization",
          "Application architecture",
          "Identifying failures and inconsistencies",
          "Process and operational flow analysis",
        ],
      },
      {
        title: "Data Analysis",
        badge: "Hands-on and studying",
        description: "Asking questions of the data and checking whether the answers are reliable before using them.",
        items: [
          "SQL queries",
          "Data exploration and interpretation",
          "Identifying patterns and inconsistencies",
          "Data cleaning and quality",
          "Reports and indicators",
          "Decision support",
        ],
      },
      {
        title: "Automation and Operational Intelligence",
        badge: "Hands-on",
        description: "Removing repetitive work and the steps where manual errors are most likely.",
        items: [
          "Process automation",
          "API integration",
          "Internal tools development",
          "Information processing",
          "Optimizing operational tasks",
          "Reducing manual errors",
        ],
      },
      {
        title: "Integrity, Security and Prevention",
        badge: "In development",
        description:
          "An area of interest and study that already guides decisions in my projects: correct data, controlled access and anticipated failures.",
        items: [
          "Information integrity",
          "Access control",
          "Privacy and data protection",
          "Identifying vulnerabilities",
          "Preventing operational failures",
          "Traceability and risk analysis",
        ],
      },
    ],
  },
  experience: {
    label: "Experience",
    title: "Professional background",
    jobs: [
      {
        title: "Registration Agent — Digital Certification",
        organization: "RV Unitas Administradora e Corretora de Seguros (insurance brokerage)",
        period: "Jul 2025 — present",
        place: "Jaboticabal, Brazil · on-site",
        description:
          "I work on digital certificate processes (customer service, document validation and issuance) and, at the same time, on the technical layer behind that operation: systems integration, data organization and routine automation.",
        columns: [
          {
            title: "Data and analysis",
            items: [
              "SQL queries and views in PostgreSQL",
              "Renewal reports by status, type and indicators",
              "Identifying duplicate records",
              "Fixing classification inconsistencies",
              "Organizing and cleaning information",
            ],
          },
          {
            title: "Systems and automation",
            items: [
              "CRM implementation and integration",
              "Integration between the CRM, internal systems and web applications",
              "Building and integrating automations",
              "Capturing and organizing leads from the company website",
              "Internal tools to support operations",
            ],
          },
        ],
        tags: ["PostgreSQL", "SQL", "CRM", "REST APIs", "Automation"],
      },
      {
        title: "Full Stack Developer and IT Support",
        organization: "Maxcon Consórcios",
        period: "Jan 2025 — Jul 2025",
        place: "Ribeirão Preto, Brazil",
        description:
          "Built tools that turn consórcio (pooled credit) business rules into automatic calculations: a credit letter combiner that finds quota combinations for the desired amount and an inventory control for awarded credit letters with final cost calculation. Involved from requirements gathering to maintenance, with API integration, relational databases and Python automations.",
        columns: [],
        tags: ["Python", "JavaScript", "SQL", "PHP", "REST APIs", "WordPress"],
      },
      {
        title: "Academic projects, extension and hackathons",
        organization: "Centro Universitário Barão de Mauá · Senac",
        period: "2019 — present",
        place: "Academic and competitions",
        description:
          "Requirements analysis, data modeling, prototyping and development in multidisciplinary teams, always starting from a real problem: restaurant ordering (Kiosk by F.I.R.M.A.), ingredient purchasing (BARGANHA) and management for ABA therapy clinics (L.U.M.E.).",
        columns: [],
        tags: ["Requirements analysis", "Figma", "Next.js", "React", "Supabase"],
      },
    ],
  },
  skills: {
    label: "Skills",
    title: "Tools, by context of use",
    intro:
      "Grouped by the kind of problem they help solve. The indicator shows where each one has been used, not a proficiency percentage.",
    levels: { 3: "Professional use", 2: "Personal or academic projects", 1: "Studying" },
    groups: {
      data: { title: "Data and databases", description: "Query, cross-check and interpret information." },
      systems: { title: "Systems and integrations", description: "Connect applications and structure data." },
      automation: { title: "Automation", description: "Reduce repetitive work and manual errors." },
      development: { title: "Development", description: "Build the solutions." },
      infra: { title: "Infrastructure and tools", description: "Version, package and prototype." },
      method: { title: "Analysis and method", description: "What comes before the code." },
    },
    names: {
      restApis: "REST APIs",
      crm: "CRM integration",
      dataModeling: "Data modeling",
      architecture: "Systems architecture",
      htmlCss: "HTML and CSS",
      git: "Git and GitHub",
      requirements: "Requirements analysis",
      processes: "Process analysis",
      inconsistencies: "Handling inconsistencies",
      testing: "Automated testing",
      ux: "UX and prototyping",
    },
  },
  projects: {
    label: "Projects",
    title: "Case studies",
    intro:
      "Every project starts from a concrete problem. The case studies show the context, the analysis, the technical decisions and what can be verified.",
    viewAll: "View all projects →",
    pageOf: "{from}–{to} of {total}",
    categories: { professional: "Professional", academic: "Academic", personal: "Personal", experimental: "Experimental" },
    coverConfidential: "confidential · no screenshots",
    coverNoImage: "no screenshots",
    all: "All",
    empty: "No projects in this category.",
  },
  projectsPage: {
    back: "← Home",
    eyebrow: "Portfolio",
    title: "Projects and case studies",
    lead: "Professional, academic and personal work, organized by the problem it solves. Each case study separates what was analyzed, what was decided and what can be verified.",
  },
  caseStudy: {
    back: "← All projects",
    eyebrow: "Case study",
    facts: { type: "Type", period: "Period", role: "Role", status: "Status" },
    blocks: {
      context: "Context",
      problem: "Problem identified",
      objective: "Objective",
      analysis: "Analysis",
      solution: "Proposed solution",
      stack: "Technologies",
      decisions: "Technical decisions",
      result: "Verified results",
      learnings: "Lessons learned",
    },
    confidential:
      "Professional experience described without data, screens or client names, to protect the company's confidential information.",
    noLink: "No public link",
    talk: "Talk about this project",
    next: "Next case study",
    breadcrumbHome: "Home",
    breadcrumbProjects: "Projects",
    links: { demo: "View demo", code: "Code on GitHub", live: "Open the tool", site: "Visit website", page: "View page" },
  },
  about: {
    label: "About",
    title: "Understand the problem before the solution",
    intro:
      "I'm Nicollas Andreas, a Computer Science student at Centro Universitário Barão de Mauá with a technical degree in IT from Senac.",
    paragraphs: [
      "I started in software development, building websites, systems and automations for clients and academic projects.",
      "Over time I realized that the part of the work that hooks me happens before the code: finding out why two systems disagree about the same customer, why a report doesn't add up or at which step a record was misclassified. Today, in the Digital Certification department, I work precisely on that layer, with SQL, PostgreSQL, CRM integration and routine automation.",
      "That's why I'm steering my career toward systems and data analysis, with special attention to information quality and integrity, security and risk prevention. I'm also interested in psychology and human behavior, which help explain how people read information, use interfaces and make decisions inside a system.",
      "Programming remains a central part of my education, but as a means: to investigate, test hypotheses and build what makes a process more reliable.",
    ],
    interestsTitle: "Current interests",
    interests: [
      "Data quality",
      "Process analysis",
      "Information security",
      "Privacy",
      "Human behavior",
      "Operational intelligence",
    ],
    profilesTitle: "Profiles",
  },
  education: {
    label: "Education",
    title: "Education and achievements",
    items: [
      { period: "Apr 2026", title: "Hack Barão 2026 — 2nd place overall", detail: "Team F.I.R.M.A., with the BARGANHA project.", tag: "Award" },
      { period: "2024 — present", title: "Bachelor's in Computer Science", detail: "Centro Universitário Barão de Mauá · Ribeirão Preto, Brazil", tag: "Degree" },
      { period: "2021 — 2023", title: "IT Technician (technical degree)", detail: "Senac", tag: "Technical" },
      { period: "2024", title: "Artificial Intelligence and Computer Vision Lab (PDI)", detail: "Centro Universitário Barão de Mauá", tag: "Research" },
      { period: "2025", title: "Technology and Mental Health Hackathon", detail: "Centro Universitário Barão de Mauá", tag: "Hackathon" },
      { period: "2024", title: "Technology in Education Hackathon", detail: "Centro Universitário Barão de Mauá", tag: "Hackathon" },
    ],
  },
  testimonials: {
    label: "Testimonials",
    title: "What people say about the work",
  },
  contact: {
    label: "Contact",
    title: "Let's talk about systems, data and solutions?",
    intro:
      "I'm open to opportunities in systems analysis, data analysis and development, and to conversations about processes that need to become more reliable.",
    channels: { email: "Email", linkedin: "LinkedIn", github: "GitHub", whatsapp: "WhatsApp", resume: "Résumé" },
    resumeValue: "Download PDF (Portuguese)",
    copied: "Email copied ✓",
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "name@company.com",
      message: "Message",
      messagePlaceholder: "Tell me a bit about the opportunity, the system or the process.",
      submit: "Send message",
      sending: "Sending…",
      success: "Message sent. I'll get back to you soon.",
      error: "Couldn't send right now. Please try again or use the email address.",
      subject: "Portfolio contact (EN) — nicollasdev.com.br",
    },
  },
  footer: {
    home: "Home",
    projects: "Projects",
    contact: "Contact",
  },
  notFound: {
    eyebrow: "Error",
    home: "Back to home",
    title: "Page not found",
    lead: "The address you were looking for doesn't exist or has moved.",
    projects: "View projects",
  },
};

export default en;
