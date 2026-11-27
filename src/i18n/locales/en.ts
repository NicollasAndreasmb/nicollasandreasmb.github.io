/* ============================================================================
 * i18n/locales/en.ts
 * ----------------------------------------------------------------------------
 * English dictionary. Must follow the exact shape of pt.ts (Dictionary type).
 * ============================================================================ */

import type { Dictionary } from "./pt";

const en: Dictionary = {
  meta: {
    homeTitle: "Nicollas Andreas | Systems Analyst",
    homeDescription:
      "Computer Science student with experience in systems integration, SQL, PostgreSQL, REST APIs and process automation. See my background and projects.",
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
    ctaProjects: "View projects",
    ctaResume: "Résumé (PDF, Portuguese)",
    ctaContact: "Contact",
  },
  profile: {
    label: "Profile",
    title: "How I think and work",
  },
  areas: {
    label: "Focus",
    title: "Areas I work in",
  },
  experience: {
    label: "Experience",
    title: "Professional background",
  },
  skills: {
    label: "Skills",
    title: "Tools, by context of use",
    levels: { 3: "Professional use", 2: "Personal or academic projects", 1: "Studying" },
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
    interestsTitle: "Current interests",
    profilesTitle: "Profiles",
  },
  education: {
    label: "Education",
    title: "Education and achievements",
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
