// English content. Keep the same structure as es.js.
import { contact } from './contact.js'

const ui = {
  htmlLang: 'en',
  title: 'Gerardo Lopez - Software Developer',
  nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
  skip: 'Skip to content',
  navLabel: 'Main',
  themeToLight: 'Switch to light mode',
  themeToDark: 'Switch to dark mode',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  switchLang: 'Cambiar a español',
  greeting: "Hi, I'm",
  ctaProjects: 'View projects',
  ctaContact: 'Get in touch',
  techLabel: 'Technologies',
  education: 'Education',
  training: 'Additional training',
  certifications: 'Certifications',
  languages: 'Languages',
  contactLead: "Have a project or an opportunity in mind? Send me an email and let's talk.",
  contactCta: 'Send me an email',
  footer: 'Built with React and Vite.',
}

const profile = {
  name: 'Gerardo Alonso Lopez Gonzales',
  shortName: 'Gerardo Lopez',
  role: 'Software Developer · Automation & AI',
  location: 'Lima, Peru',
  ...contact,
  tagline:
    'I build and maintain web applications in production, from requirements to deployment, with Python and Java EE backends, databases and cloud.',
}

const about = [
  'Bachelor in Systems Engineering (UPC) and Network & Communications technician (TECSUP), with 2 years developing and maintaining production web applications and over 7 years in IT.',
  'I have worked across the full development lifecycle: requirements, backend, database, testing, deployment and documentation. I built the backend of my thesis with Python and FastAPI (REST APIs) and work with MySQL and SQL Server in production environments.',
  'I have used AWS (Lambda, API Gateway, S3) in academic projects and I am comfortable with NGINX and Linux. I use Git/GitHub in all my projects.',
  'I build AI-powered automations and agents (n8n, LLM APIs, webhooks) and use Claude Code daily for development. I have training in AI agents with Microsoft Foundry and knowledge of Microsoft Copilot Studio.',
]

const stats = [
  { value: '7+', label: 'years in IT' },
  { value: '10+', label: 'end-to-end features shipped' },
  { value: '67k', label: 'hours/month automated' },
  { value: '110', label: 'users managed across 3 countries' },
]

const experience = [
  {
    company: 'Hapag-Lloyd Perú S.A.C.',
    role: 'Senior IT Coordinator / Programmer Analyst',
    period: 'Jul. 2022 - Present',
    points: [
      'I lead the full lifecycle of the TICKETS web application (Java EE, MySQL, Payara): requirements with business users, backend and frontend development, user acceptance testing (UAT), deployment and technical documentation.',
      'Recovered and stabilized two legacy web applications with no documentation or handover from the original author, fixing database connectivity and environment configuration issues.',
      'Built and shipped more than 10 end-to-end features: partial document approval, password recovery with a temporary key, announcements with expiry dates, search, filters and a redesigned shift calendar.',
      'Ran schema changes and migration and cleanup scripts on MySQL and SQL Server in production, validating results with control queries before go-live.',
      "Set up the team's Git workflow (a stable branch plus one branch per feature, tested before merge), including cleaning up the repository and removing exposed credentials.",
      'Manage the integration between internal systems and external logistics platforms through the FIS2 Bridge middleware.',
      'Manage identities and resources in Microsoft Azure / Entra ID and Microsoft 365 for 110 users in Peru, Venezuela and Ecuador, working in English with regional teams and vendors.',
    ],
  },
  {
    company: 'Indra S.A.',
    role: 'Help Desk Analyst',
    period: 'Jul. 2020 - Jun. 2022',
    points: [
      'Resolved ~35 tickets a day directly (~770/month), keeping a maximum response SLA of 10 minutes per incident.',
      'Handled ~70 tickets a day (~1,540/month) across support, access management and incident coordination with timely escalation.',
      'Promoted to IT coordination tasks alongside the supervisor: requirements management and follow-up of internal projects.',
    ],
  },
  {
    company: 'Hapag-Lloyd Perú S.A.C.',
    role: 'IT Intern',
    period: 'Jul. 2019 - Jun. 2020',
    points: [
      'Technical support for internal users, Active Directory access management, and infrastructure and connectivity incidents.',
      'Supported LAN/WAN network administration and equipment maintenance.',
    ],
  },
  {
    company: 'Reparapp',
    role: 'Computer Technician',
    period: 'Jun. 2018 - Aug. 2018',
    points: [
      'Implemented an automated backup on a Linux server for a business client, reducing the risk of data loss.',
      'Diagnosed and fixed hardware and software issues for individual and corporate clients.',
    ],
  },
]

const projects = [
  {
    title: 'AI receptionist for a dental clinic',
    context: 'Personal project · 2026',
    description:
      'n8n workflow that receives patient requests through a web form, classifies them with an LLM (Google Gemini) as urgent, appointment, pricing or other, drafts the reply and escalates urgent cases to staff by email.',
    highlights: [
      'The LLM only classifies and drafts; everything else is deterministic',
      'JSON validation with a safe fallback (try/catch)',
      'Urgent-case routing with an IF rule',
      'Automated replies and alerts via SMTP',
    ],
    tags: ['n8n', 'Google Gemini', 'LLM', 'JavaScript', 'Webhooks', 'SMTP'],
  },
  {
    title: 'Bank fraud detection with Machine Learning',
    context: 'Thesis · UPC · 2025 - 2026',
    description:
      'Classifies electronic transactions from a Peruvian bank as fraudulent or legitimate, comparing four Machine Learning algorithms and serving the chosen model through a Python and FastAPI backend with REST APIs.',
    highlights: [
      'Compared LightGBM, XGBoost, Random Forest and Logistic Regression',
      'LightGBM selected as the final model',
      'Developed in Visual Studio, Jupyter and Anaconda',
      'Endpoints documented and versioned on GitHub',
    ],
    tags: ['Python', 'FastAPI', 'LightGBM', 'XGBoost', 'Jupyter', 'Anaconda'],
  },
  {
    title: 'Online exit letters',
    context: 'Hapag-Lloyd Perú',
    description:
      'A module inside the TICKETS web application that fully digitized a process that used to be done in person.',
    highlights: [
      'State machine per document',
      'Single inbox with full history',
      'Business rules that prevent duplicate requests',
    ],
    tags: ['Java EE', 'JSF', 'MySQL', 'Payara'],
  },
  {
    title: 'FIS2 automation portfolio',
    context: 'Hapag-Lloyd Perú · rolled out across Latin America',
    description:
      '13 automations on critical FIS2 processes that removed more than 67,000 hours/month of manual work and reduced data entry errors.',
    highlights: [
      'Algorithms for record validation and processing',
      'Adopted by other Hapag-Lloyd offices in Latin America',
      'Fewer manual data entry errors',
      'Unattended cloud flows for ~100 users: scheduled and event-based triggers (SharePoint lists, forms)',
      'SharePoint, Outlook/Exchange and Teams connectors, approvals and HTTP calls',
    ],
    tags: ['Visual Basic', 'VBA', 'Power Automate', 'Algorithms', 'SharePoint', 'Approvals', 'HTTP'],
  },
  {
    title: 'TICKETS web application',
    context: 'Hapag-Lloyd Perú',
    description:
      'Owner of the full lifecycle: requirements, backend, frontend, UAT, deployment and technical documentation, with more than 10 features shipped to production.',
    highlights: [
      'Password recovery with a temporary key',
      'Announcements with expiry dates and a shift calendar',
      'Schema migrations validated before go-live',
    ],
    tags: ['Java EE', 'MySQL', 'Payara', 'Git'],
  },
]

const skills = [
  {
    group: 'Backend',
    items: ['Python', 'FastAPI', 'REST APIs', 'Machine Learning', 'Java EE (JSP/JSF)', 'Visual Basic', 'Middleware integrations'],
  },
  { group: 'Frontend', items: ['JavaScript', 'HTML5', 'CSS3', 'Angular', 'React', 'JSF / PrimeFaces'] },
  { group: 'AI & Automation', items: ['Power Automate (cloud flows)', 'n8n', 'LLM APIs (Gemini)', 'Webhooks', 'Claude Code', 'Microsoft Foundry (training)', 'Copilot Studio (knowledge)'] },
  { group: 'Mobile', items: ['Kotlin (Android)', 'Swift / SwiftUI (knowledge)'] },
  { group: 'Databases', items: ['MySQL', 'SQL Server', 'SQL (DDL/DML)', 'Stored procedures', 'Migration scripts'] },
  { group: 'Cloud & OS', items: ['AWS (Lambda, API Gateway, S3, RDS) - academic', 'Azure / Entra ID', 'Linux'] },
  { group: 'Tools', items: ['Git & GitHub', 'NGINX', 'Payara', 'VS Code', 'Visual Studio', 'Jupyter', 'Anaconda', 'NetBeans', 'MySQL Workbench', 'SQL Server Management Studio', 'Power Platform', 'AI for development'] },
  { group: 'Methodologies', items: ['Scrum', 'Kanban', 'Jira', 'SDLC', 'UAT', 'Technical documentation'] },
  { group: 'Other languages', items: ['VBA', 'PowerShell'] },
]

const education = [
  { title: "Systems Engineering - Bachelor's degree", place: 'UPC', period: '2024 - 2026' },
  { title: 'Network & Communications Technician', place: 'TECSUP', period: '2016 - 2019' },
]

const training = [
  {
    title: 'Power Apps and Power Automate - Advanced Level course',
    place: 'Levo Learning Center, Microsoft Learning Partner',
    period: '2024',
  },
]

const certifications = [
  'Service Desk Leader',
]

const languages = [
  { name: 'Spanish', level: 'Native' },
  { name: 'English', level: 'Advanced - daily professional use' },
]

export default { ui, profile, about, stats, experience, projects, skills, education, training, certifications, languages }
