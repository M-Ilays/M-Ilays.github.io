export interface CertificationLogo {
  src: string
  alt: string
  width: number
  height: number
}

export interface Certification {
  id: string
  title: string
  issuer: string
  logos: CertificationLogo[]
  issuedAt: {
    dateTime: string
    label: string
  } | null
  skills: string[]
  certificateUrl: string
  previewImage?: string
}

export const certifications: Certification[] = [
  {
    id: 'tau-playwright-agentic-ai',
    title: 'Playwright & Agentic AI: Building Autonomous Test Frameworks',
    issuer: 'Test Automation University',
    logos: [
      {
        src: '/issuer-logos/tau.png',
        alt: 'Test Automation University logo',
        width: 16,
        height: 16,
      },
    ],
    issuedAt: { dateTime: '2026-11', label: 'November 2026' },
    skills: ['Playwright', 'Agentic AI', 'MCP', 'Test Automation'],
    certificateUrl:
      'https://us-central1-testautomationu-9e0b6.cloudfunctions.net/app/sharable/ed28a354',
    previewImage: '/certificates/tau-ed28a354.png',
  },
  {
    id: 'tau-custom-mcp-quality-engineering',
    title: 'Building Custom MCP Servers for Quality Engineering',
    issuer: 'Test Automation University',
    logos: [
      {
        src: '/issuer-logos/tau.png',
        alt: 'Test Automation University logo',
        width: 16,
        height: 16,
      },
    ],
    issuedAt: { dateTime: '2026-12', label: 'December 2026' },
    skills: ['MCP', 'Quality Engineering', 'Java', 'Spring Boot'],
    certificateUrl:
      'https://us-central1-testautomationu-9e0b6.cloudfunctions.net/app/sharable/e685056c',
    previewImage: '/certificates/tau-e685056c.png',
  },
  {
    id: 'aws-agentic-ai-business-professional',
    title: 'Future AWS Agentic AI Business Professional',
    issuer: 'Udacity / AWS',
    logos: [
      { src: '/issuer-logos/udacity.svg', alt: 'Udacity logo', width: 24, height: 24 },
      { src: '/issuer-logos/aws.svg', alt: 'AWS logo', width: 44, height: 27 },
    ],
    issuedAt: { dateTime: '2026-10-24', label: 'October 24, 2026' },
    skills: ['Agentic AI', 'AWS', 'AI Workflows', 'Business Automation'],
    certificateUrl: 'https://www.udacity.com/certificate/e/97c31078-9011-11f1-acd8-379bfddaf9c9',
  },
  {
    id: 'coursera-selenium-webdriver-java',
    title: 'Mastering Selenium WebDriver and Java Fundamentals',
    issuer: 'Packt / Coursera',
    logos: [
      { src: '/issuer-logos/coursera.svg', alt: 'Coursera logo', width: 24, height: 24 },
    ],
    issuedAt: { dateTime: '2025-10-08', label: 'October 8, 2025' },
    skills: ['Selenium WebDriver', 'Java', 'Test Automation'],
    certificateUrl: 'https://coursera.org/verify/MOLNSQCQAPV2',
    previewImage: '/certificates/coursera-selenium-webdriver-java.jpeg',
  },
  {
    id: 'google-ai-essentials',
    title: 'Google AI Essentials',
    issuer: 'Google / Coursera',
    logos: [
      { src: '/issuer-logos/google.svg', alt: 'Google logo', width: 24, height: 24 },
      { src: '/issuer-logos/coursera.svg', alt: 'Coursera logo', width: 24, height: 24 },
    ],
    issuedAt: { dateTime: '2026-10', label: 'October 2026' },
    skills: ['Generative AI', 'Prompting', 'Responsible AI'],
    certificateUrl:
      'https://www.coursera.org/account/accomplishments/specialization/WUJOLOOU4UPS',
  },
  {
    id: 'aws-ai-practitioner-challenge',
    title: 'AWS AI Practitioner Challenge',
    issuer: 'Udacity / AWS',
    logos: [
      { src: '/issuer-logos/udacity.svg', alt: 'Udacity logo', width: 24, height: 24 },
      { src: '/issuer-logos/aws.svg', alt: 'AWS logo', width: 44, height: 27 },
    ],
    issuedAt: { dateTime: '2026-04-28', label: 'April 28, 2026' },
    skills: ['AWS AI', 'Generative AI', 'Amazon Bedrock', 'Responsible AI'],
    certificateUrl: 'https://www.udacity.com/certificate/e/10be5fb8-3631-11f1-9797-7b75b499e4fa',
  },
]

export const linkedInCertificationsUrl =
  'https://www.linkedin.com/in/muhammad-ilyas-qa/details/certifications/'
