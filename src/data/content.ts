// ── Personal Info ──────────────────────────────────────────────
export const personal = {
  name: 'Muhammad Ilyas',
  title: 'QA Automation Engineer & SDET',
  tagline: 'AI-powered QA · Playwright · Selenium · CI/CD',
  email: 'muhammadilyas202525@gmail.com',
  github: 'https://github.com/M-Ilays',
  linkedin: 'https://www.linkedin.com/in/muhammad-ilyas-qa/',
  resume: '/Muhammad_Ilyas_SQA_Engineer.pdf',
  resumeFileName: 'Muhammad_Ilyas_SQA_Engineer.pdf',
}

// ── Experience ─────────────────────────────────────────────────
export const experience = [
  {
    role: 'QA Engineer',
    company: 'Haulvana',
    period: 'June 2, 2026 – Present',
    bullets: [
      'Built a Python-based hybrid automation framework from scratch for the waste management platform.',
      'Tested user-interface workflows and APIs, and integrated regression automation with Jenkins CI/CD.',
      'Reduced manual testing effort by approximately 60%.',
    ],
  },
  {
    role: 'Associate QA Automation Engineer',
    company: 'Devix',
    period: 'May 11 – June 11, 2026',
    bullets: [
      'Built a Playwright and TypeScript automation framework from scratch for Cigno.ai, a risk management platform.',
      'Performed manual and end-to-end testing, and documented defects with clear reproduction steps.',
    ],
  },
  {
    role: 'SQA Engineer',
    company: 'DevTech Fusion',
    period: 'February 2025 – March 2026',
    bullets: [
      'Developed Selenium, Java, and TestNG automation for ERP/POS and e-commerce applications using the Page Object Model.',
      'Performed functional, API, and database testing with SQL, MongoDB, and BigQuery.',
      'Used JMeter and k6 for performance testing, and ran regression suites through Jenkins CI/CD.',
    ],
  },
]

// ── QA Work (products tested, not built) ──────────────────────
export const qaWork = [
  {
    name: 'Cigno.ai',
    category: 'Risk management',
    description:
      'Manual and end-to-end testing of a risk management platform, supported by a hybrid Playwright and TypeScript framework.',
    tags: ['Playwright', 'TypeScript', 'Manual Testing', 'E2E'],
  },
  {
    name: 'Haulvana',
    category: 'Waste management',
    description:
      'Manual, UI, and API testing of a waste management platform, supported by a Python hybrid automation framework.',
    tags: ['Python', 'UI Testing', 'API Testing', 'Jenkins'],
  },
  {
    name: 'DevPOS ERP',
    category: 'ERP / POS',
    description:
      'Functional, API, and Selenium automation testing of an ERP/POS application using the Page Object Model, with regression execution in Jenkins CI/CD.',
    tags: ['Selenium', 'TestNG', 'Jenkins', 'API Testing'],
  },
  {
    name: 'Holistic Care',
    category: 'Patient appointments',
    description: 'Manual and functional testing of a patient-appointment product.',
    tags: ['Manual Testing', 'Functional Testing'],
  },
  {
    name: 'Amir Watch',
    category: 'E-commerce',
    description: 'Functional testing of an e-commerce product.',
    tags: ['Functional Testing'],
  },
  {
    name: 'DraftFlow',
    category: 'Contract management',
    description: 'Testing of an AI-powered contract management product.',
    tags: ['Manual Testing'],
  },
]

// ── Projects ───────────────────────────────────────────────────
export interface Project {
  name: string
  subtitle: string
  description: string
  highlights: string[]
  tags: string[]
  github?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'QA Engine (GemmaQA)',
    subtitle: 'Flagship · AI-powered autonomous QA',
    description:
      'An autonomous exploratory testing agent for web applications you own or are authorized to test. A real browser explores workflows and returns evidence-backed QA findings.',
    highlights: [
      'Discovers and exercises browser workflows, including forms and CRUD flows.',
      'Collects screenshots, traces, activity logs, and structured QA reports.',
      'Built around a FastAPI service, AgentController, and direct Playwright browser execution.',
    ],
    tags: ['Python', 'FastAPI', 'Playwright', 'React', 'TypeScript'],
    github: 'https://github.com/M-Ilays/QA-Engine',
    featured: true,
  },
  {
    name: 'Cigno.ai Playwright Automation Framework',
    subtitle: 'Hybrid end-to-end test framework',
    description:
      'A Playwright and TypeScript framework built from scratch for testing Cigno.ai, a risk management platform.',
    highlights: [
      'Automates end-to-end browser workflows.',
      'Supports manual, regression, and defect-focused testing.',
    ],
    tags: ['Playwright', 'TypeScript', 'Automation'],
    github: 'https://github.com/M-Ilays/cignoai-automation-framework',
  },
  {
    name: 'Selenium Contact List Automation Framework',
    subtitle: 'Hybrid Java test automation',
    description:
      'A Selenium WebDriver framework for the Contact List application, organized around page objects and TestNG test cases.',
    highlights: [
      'Uses Java, TestNG, Maven, and Apache POI test data.',
      'Supports Allure reporting and multiple browsers.',
    ],
    tags: ['Selenium', 'Java', 'TestNG', 'Maven', 'Allure'],
    github: 'https://github.com/M-Ilays/selenium-contactlist-automation-framework',
  },
  {
    name: 'DevPOS ERP Automation',
    subtitle: 'Data-driven Selenium UI testing',
    description:
      'A Selenium and TestNG automation framework for the DevPOS/ERP application, with configurable browser and test data.',
    highlights: [
      'Runs data-driven and login test suites.',
      'Built with Java and Maven; supports headless execution.',
    ],
    tags: ['Selenium', 'Java', 'TestNG', 'Maven', 'ERP'],
    github: 'https://github.com/M-Ilays/devpos-automation',
  },
  {
    name: 'Collab Design',
    subtitle: 'MERN final-year project',
    description:
      'A collaboration platform for software teams to manage requirements, UML diagrams, project discussions, and team communication.',
    highlights: [
      'Supports requirement workflows, diagram editing, and version snapshots.',
      'Combines React, Express, Node.js, MongoDB, and Socket.IO.',
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.IO'],
    github: 'https://github.com/M-Ilays/collab-design',
  },
  {
    name: 'BugFlow',
    subtitle: 'AI-powered bug reporting prototype',
    description:
      'A prototype for turning screenshots and other evidence into structured bug reports, with report exports and a ClickUp integration.',
    highlights: [
      'Offers quick-report and product-context workflows.',
      'Uses a Next.js and TypeScript frontend with a FastAPI backend.',
      'Repository is private; no public repository link is available.',
    ],
    tags: ['AI-assisted QA', 'Next.js', 'TypeScript', 'FastAPI'],
  },
]

// ── Skills ────────────────────────────────────────────────────
export const skillGroups = [
  {
    category: 'Test Automation & Programming',
    skills: ['Playwright', 'Selenium WebDriver', 'Python', 'TypeScript', 'Java', 'TestNG'],
  },
  {
    category: 'API, Database & Performance Testing',
    skills: ['API Testing', 'Postman', 'SQL', 'MongoDB', 'BigQuery', 'JMeter', 'k6'],
  },
  {
    category: 'CI/CD & Engineering Tools',
    skills: ['Git', 'GitHub', 'Jenkins', 'Maven', 'Allure', 'Chrome DevTools'],
  },
  {
    category: 'AI-Powered QA & Agentic AI',
    skills: ['AI-powered QA', 'Agentic AI', 'MCP', 'Gemini AI', 'Autonomous Testing'],
  },
]

// ── Certifications ────────────────────────────────────────────
export const certifications = [
  { name: 'Playwright & Agentic AI', issuer: 'Test Automation University (TAU)' },
  {
    name: 'Building Custom MCP Servers for Quality Engineering',
    issuer: 'Test Automation University (TAU)',
  },
  { name: 'Agentic AI', issuer: 'Udacity / AWS' },
  { name: 'AI Essentials', issuer: 'Google' },
  { name: 'Selenium WebDriver & Java', issuer: 'Coursera' },
]

// ── Education ─────────────────────────────────────────────────
export const education = {
  degree: 'BS Information Technology',
  institution: 'Bahria University Lahore Campus',
  period: '2022 – 2026',
}
