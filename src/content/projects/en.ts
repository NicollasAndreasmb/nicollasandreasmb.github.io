/* ============================================================================
 * content/projects/en.ts
 * ----------------------------------------------------------------------------
 * Case study texts in English. Same keys and facts as pt.ts — translate,
 * never add claims that the Portuguese source does not make.
 * ============================================================================ */

import type { ProjectSlug } from "./base";
import type { ProjectText } from "./types";

const texts: Record<ProjectSlug, ProjectText> = {
  "integracao-automacao-processos": {
    title: "Systems Integration and Process Automation",
    status: "Ongoing",
    year: "2025 – present",
    role: "Registration Agent — Digital Certification",
    organization: "RV Unitas Administradora e Corretora de Seguros",
    areas: ["Data", "Integration", "Processes"],
    summary:
      "Queries, reports and integrations connecting the CRM, internal systems and PostgreSQL to track digital certificate renewals and fix inconsistencies in the records.",
    alt: "",
    context:
      "The Digital Certification department handles certificate issuance, document validation and renewals. Customer and order information flows between the CRM, internal systems, web applications and the database, and it has to stay consistent for renewal tracking to work.",
    problem:
      "With information spread across more than one system, duplicate records and conflicting classifications appeared, making it hard to know reliably which certificates were close to renewal and what state they were in.",
    objective:
      "Centralize information, automate operational steps and improve the consistency of the data used to track renewals.",
    analysis: [
      "Mapping how information flows between the CRM, internal systems, the company website and the database.",
      "SQL queries to cross-check records, find duplicates and identify inconsistent classifications.",
      "Breakdowns of renewals by status and by certificate type.",
    ],
    solution: [
      "Integration between the CRM, internal systems and web applications, with APIs for communication between applications.",
      "Queries, views and reports in PostgreSQL to track renewals, classified by status and type.",
      "Handling of duplicate records and correction of classification inconsistencies.",
      "Capturing and organizing leads from the company website.",
      "Automation of operational steps and of the information flows between systems.",
    ],
    stack: ["PostgreSQL", "SQL", "REST APIs", "CRM integration", "Process automation"],
    decisions: null,
    result: null,
    learnings: null,
  },
  "consulta-ibs-cbs": {
    title: "IBS/CBS Lookup",
    status: "Published · open source",
    year: "2026",
    role: "Author — analysis, architecture and development",
    organization: null,
    areas: ["Data", "Information quality", "Privacy"],
    summary:
      "Bulk lookup of whether Brazilian Simples Nacional companies opted into the regular IBS and CBS tax regime: upload a spreadsheet of CNPJs (company tax IDs) and get the same spreadsheet back with each company's result.",
    alt: "",
    context:
      "Starting in 2027, companies under Brazil's Simples Nacional regime can choose to pay the new IBS and CBS taxes under the regular regime. Accounting firms, brokers and sales teams need to know which clients made that choice.",
    problem:
      "The official portal checks one CNPJ at a time and requires a captcha, which makes checking entire client portfolios impractical.",
    objective:
      "Automate checking complete portfolios without bypassing any protection, using data providers that expose this information, and without drawing conclusions the data doesn't support.",
    analysis: [
      "Real spreadsheets rarely follow a pattern: the sheet, the header row and the CNPJ columns change from file to file.",
      "Branches share the CNPJ root with the headquarters, and the regime choice belongs to the legal entity.",
      "Data providers impose rate limits and may return outdated information.",
      "No events at the source is not the same as a negative answer.",
    ],
    solution: [
      "Spreadsheet parsing in the browser, with automatic detection of the sheet, the header and the CNPJ, company and owner columns.",
      "A query plan with one lookup per company: duplicate CNPJs are queried once and branches reuse the headquarters' result.",
      "A queue that respects each provider's limit, pauses on 429 responses, retries with increasing back-off and resumes progress if the tab is closed.",
      "The same spreadsheet is returned, preserving values, formulas and formatting, with columns for IBS, CBS, status, source and data date.",
    ],
    stack: ["Next.js", "TypeScript", "ExcelJS", "Zod", "Vitest", "Playwright", "GitHub Actions"],
    decisions: [
      "Prudent conclusions: \"no events\" is never treated as \"did not opt in\", and stale source data produces no conclusion.",
      "Privacy by default: the spreadsheet never leaves the browser, and there are no cookies or trackers.",
      "Paid provider keys stay on the server only; the browser sends nothing but the CNPJ.",
      "Validation of files and of every provider response with Zod; logs only contain masked CNPJs.",
      "CSP with a per-request nonce, HSTS and other security headers.",
      "Interchangeable providers via environment variable, including an offline demo mode.",
    ],
    result: [
      "Application published, with open-source code under the MIT license.",
      "145 unit tests and 10 end-to-end tests run on GitHub Actions on every push.",
      "In a load test documented in the repository, it served 100 concurrent users without failures.",
    ],
    learnings: null,
  },
  insureflow: {
    title: "InsureFlow",
    status: "Completed",
    year: "2026",
    role: "Author — analysis, modeling and development",
    organization: null,
    areas: ["Systems", "Data modeling", "Integrity"],
    summary:
      "Management system for insurance brokerages — clients, policies, installments, claims and audit trail — with business rules enforced by both the application and the database itself.",
    alt: "InsureFlow dashboard showing portfolio indicators",
    context:
      "A brokerage tracks hundreds of policies from several insurers, each with its coverage period, installments and, sometimes, ongoing claims.",
    problem:
      "With spreadsheets and email, renewals miss their deadlines, overdue installments go unnoticed and there is no record of who changed what.",
    objective:
      "Bring the portfolio together in one place and enforce business rules so that no write path can bypass them.",
    analysis: [
      "Domain modeling around the policy, which links client, insurer, line of business and broker and holds coverages, installments and claims.",
      "Mapping valid status transitions for policies and claims, including date-dependent conditions.",
      "Identifying data that could drift if stored separately: commission and installment overdue status.",
    ],
    solution: [
      "REST API in Laravel with a Vue SPA on the same domain, session authentication (Sanctum) and three roles with permissions enforced on the backend.",
      "Installments generated from the premium, with controlled rounding so the total always matches.",
      "Claims accepted only within the coverage period, with sequential protocol numbers and an immutable status history.",
      "Audit trail of every operation, with user and changed fields.",
      "Dashboard with indicators computed in the database and daily automatic expiration of expired policies.",
    ],
    stack: ["PHP", "Laravel", "Vue 3", "PostgreSQL", "Docker", "PHPUnit", "Vitest"],
    decisions: [
      "PostgreSQL as the guardian of invariants: CHECK constraints, partial unique indexes, a generated column and triggers, covered by tests that try to write invalid data.",
      "Commission as a generated column (premium × rate), so the value can never drift from its source data.",
      "\"Overdue\" status derived at query time, never stored, so it doesn't depend on a job that might fail.",
      "Status transitions defined in enums, as the single source of the state machine.",
      "The API states which actions are possible on each record; the frontend does not replicate business rules.",
      "Session in an HttpOnly cookie with CSRF protection, with no tokens exposed to JavaScript.",
    ],
    result: [
      "Complete, documented system (architecture, domain rules, decisions and security) with a reproducible Docker environment.",
      "Automated tests on the backend (PHPUnit) and frontend (Vitest), including authorization tests per role.",
    ],
    learnings: null,
  },
  cotacore: {
    title: "CotaCore",
    status: "In development",
    year: "2026",
    role: "Author — architecture and backend development",
    organization: null,
    areas: ["Systems", "Data modeling", "Business rules"],
    summary:
      "Platform for the operational management of consórcio (pooled credit) quotas: centralizes information, organizes quota inventory and helps brokers analyze and combine opportunities.",
    alt: "",
    context:
      "In the consórcio market, brokers work with quota inventories that need to be organized, analyzed and combined to match the credit amount each client is looking for.",
    problem: null,
    objective:
      "Centralize operational quota information and structure the management and combination rules in an application built to evolve.",
    analysis: null,
    solution: [
      "Application with a Modular Monolith architecture, with business rules organized by module.",
      "REST APIs for communication between modules and services.",
      "Data modeling for quota management and operational information.",
      "Planned integration with Python data processing and analysis tools.",
    ],
    stack: ["C#", "ASP.NET Core", "PostgreSQL", "REST APIs"],
    decisions: [
      "Modular Monolith instead of microservices: separation of concerns without the operational cost of many services.",
      "Architecture designed for a future evolution into a multi-tenant SaaS platform.",
    ],
    result: null,
    learnings: null,
  },
  "combinador-cartas-credito": {
    title: "Credit Letter Combiner",
    status: "In production",
    year: "2025",
    role: "Full stack developer",
    organization: "Maxcon Consórcios",
    areas: ["Business rules", "Data processing"],
    summary:
      "A tool that generates combinations of awarded consórcio quotas matching the credit a customer is looking for, with value calculation and filters, integrated into the company website.",
    alt: "Credit letter combiner screen",
    context:
      "Maxcon works with awarded consórcio credit letters. A customer rarely finds a single letter with exactly the amount they need.",
    problem: "Manually finding which quotas add up to the desired amount is slow, error-prone combinatorial work.",
    objective:
      "Let customers find quota combinations that meet the amount they're looking for, based on the available catalog.",
    analysis: null,
    solution: [
      "Generation of possible combinations from the quota catalog, with calculation of the resulting values.",
      "Interactive filters by value.",
      "Integration into the company's existing WordPress site.",
    ],
    stack: ["JavaScript", "Python", "SQL", "HTML", "CSS", "WordPress"],
    decisions: null,
    result: ["Tool published and in use on the company website."],
    learnings: null,
  },
  "kiosk-firma": {
    title: "Kiosk by F.I.R.M.A.",
    status: "Presented",
    year: "2026",
    role: "Developer — F.I.R.M.A. team",
    organization: "Centro Universitário Barão de Mauá · Software Factory III",
    areas: ["Requirements", "Systems", "User experience"],
    summary:
      "Ordering and management system for restaurants, with separate customer and admin modules, created from a need observed at Riomar Oriental.",
    alt: "Kiosk by F.I.R.M.A. project cover",
    context:
      "Project for the Software Factory III course, built from a real need observed at the Riomar Oriental restaurant: modernizing ordering and management.",
    problem: "The ordering process needed to be digitized to give the operation more control and reduce service errors.",
    objective: "Digitize the ordering process and give the operation more control, while keeping it simple for the restaurant staff.",
    analysis: [
      "Requirements gathering based on the restaurant's actual operation.",
      "Separation between who places the order and who manages the menu and the operation.",
    ],
    solution: [
      "Ordering module for customers and an admin module for staff.",
      "PostgreSQL database via Supabase for orders, menu and operations.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    decisions: null,
    result: ["Project presented to professors, classmates and visitors."],
    learnings: null,
  },
  barganha: {
    title: "BARGANHA",
    status: "Prototype · 2nd place",
    year: "2026",
    role: "Developer — F.I.R.M.A. team",
    organization: "Hack Barão 2026",
    areas: ["Data for decisions", "Negotiation"],
    summary:
      "A platform that pools demand from small restaurants to strengthen their bargaining power with suppliers. 2nd place overall at Hack Barão 2026.",
    alt: "BARGANHA project cover",
    context:
      "Small and mid-sized restaurants buy ingredients in low volumes and therefore negotiate at a disadvantage in a market under pressure from costs, logistics and waste.",
    problem: "On their own, individual businesses don't have enough volume or information to negotiate better prices.",
    objective:
      "Increase restaurants' bargaining power and reduce purchasing costs, validating the idea and business model within the hackathon timeframe.",
    analysis: null,
    solution: [
      "Pooling the demand of several businesses to negotiate with suppliers.",
      "Use of data and artificial intelligence to support decision-making in negotiations.",
      "Interactive savings simulator.",
    ],
    stack: ["React", "JavaScript", "Applied AI"],
    decisions: null,
    result: ["2nd place overall at Hack Barão 2026 (April 2026), with the business model presented to the judging panel."],
    learnings: null,
  },
  lume: {
    title: "L.U.M.E.",
    status: "Presented",
    year: "2026",
    role: "Developer — F.I.R.M.A. extension project",
    organization: "Centro Universitário Barão de Mauá · Extension 2026.2",
    areas: ["Systems analysis", "Architecture", "Data isolation"],
    summary:
      "Management platform for Applied Behavior Analysis (ABA) clinics, with a multi-tenant architecture that isolates each clinic's information.",
    alt: "",
    context:
      "Clinics working with Applied Behavior Analysis (ABA) need to centralize information and organize administrative processes.",
    problem: null,
    objective:
      "Serve several clinics on the same platform, keeping each one's data separate and the onboarding of new clinics organized.",
    analysis: ["Requirements analysis and data modeling focused on the needs of this segment."],
    solution: [
      "Multi-tenant architecture with logical data separation and context control per organization.",
      "Configuration and onboarding mechanisms for new clinics.",
      "Operational features for managing the platform.",
    ],
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    decisions: ["Multi-tenant with isolation by organizational context, prioritizing security and maintainability."],
    result: null,
    learnings: null,
  },
  "estoque-financeiro": {
    title: "Financial Inventory System",
    status: "In production",
    year: "2025",
    role: "Full stack developer",
    organization: "Maxcon Consórcios",
    areas: ["Data consistency", "Operations management"],
    summary:
      "Inventory control for awarded credit letters with automatic value totals and final cost calculation, replacing manual tracking.",
    alt: "Financial inventory system dashboard",
    context: "Managing awarded credit letters required tracking values and costs in a centralized way.",
    problem:
      "Adding up values and calculating costs manually in spreadsheets leaves room for mismatches between the actual inventory and what is reported.",
    objective: "Keep inventory values consistent and easy to update, with totals calculated automatically.",
    analysis: null,
    solution: [
      "Inventory control with automatic value totals.",
      "Automatic final cost calculation, integrated into the company's environment.",
    ],
    stack: ["PHP", "SQL", "WordPress"],
    decisions: null,
    result: ["System published and in use on the company website."],
    learnings: null,
  },
  "site-certificacao-digital": {
    title: "Digital Certification Website",
    status: "Published",
    year: "2024",
    role: "Design and front-end development",
    organization: "VLL",
    areas: ["Information architecture", "Lead capture"],
    summary:
      "A four-page informational website that explains digital certificates and captures leads through a contact form.",
    alt: "Digital certification website page",
    context: "The client needed to explain what a digital certificate is and capture contacts from potential customers.",
    problem: null,
    objective: "Organize the information into a few clear pages and turn visits into contacts.",
    analysis: null,
    solution: ["Layout designed in Figma.", "Four-page informational website with an integrated contact form."],
    stack: ["HTML", "CSS", "JavaScript", "Figma"],
    decisions: null,
    result: ["Website published."],
    learnings: null,
  },
  "site-floricultura": {
    title: "Florist Company Website",
    status: "Published",
    year: "2024",
    role: "WordPress developer",
    organization: "Bothânica Floricultura",
    areas: ["Online presence"],
    summary: "A four-page website with company information and a product catalog for a local florist.",
    alt: "Florist website home page",
    context: "The florist needed its own online presence to showcase the brand and products.",
    problem: null,
    objective: "Deliver a company website that is easy to maintain, with an identity aligned to the brand.",
    analysis: null,
    solution: ["Four-page WordPress website with company information and a catalog."],
    stack: ["WordPress"],
    decisions: null,
    result: ["Website published."],
    learnings: null,
  },
  "app-educacional-infantil": {
    title: "Educational App for Children",
    status: "Prototype",
    year: "2024",
    role: "UX/UI",
    organization: null,
    areas: ["User experience", "Prototyping"],
    summary:
      "A clickable Figma prototype of an app covering the core elementary school subjects, designed for children.",
    alt: "Screens of the educational app prototype",
    context: "A concept to make studying elementary school subjects more engaging for children.",
    problem: null,
    objective: "Create an intuitive, playful interface suited to users who are still learning to read and navigate.",
    analysis: null,
    solution: ["Clickable Figma prototype covering the core subjects, focused on usability for children."],
    stack: ["Figma"],
    decisions: null,
    result: null,
    learnings: null,
  },
};

export default texts;
