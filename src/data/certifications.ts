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
  completedAt: string | null
  skills: string[]
  courseUrl?: string
  courseAction?: 'View Course' | 'View Program'
  credentialUrl?: string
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
    completedAt: null,
    skills: ['Playwright', 'Agentic AI', 'MCP', 'Test Automation'],
    courseUrl: 'https://testautomationu.applitools.com/playwright-agentic-ai-test-frameworks/index.html',
    courseAction: 'View Course',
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
    completedAt: null,
    skills: ['MCP', 'Quality Engineering', 'Java', 'Spring Boot'],
    courseUrl: 'https://testautomationu.applitools.com/building-custom-mcp-servers/',
    courseAction: 'View Course',
  },
  {
    id: 'aws-agentic-ai-business-professional',
    title: 'AWS Agentic AI Business Professional Nanodegree',
    issuer: 'Udacity / AWS',
    logos: [
      { src: '/issuer-logos/udacity.svg', alt: 'Udacity logo', width: 24, height: 24 },
      { src: '/issuer-logos/aws.svg', alt: 'AWS logo', width: 44, height: 27 },
    ],
    completedAt: null,
    skills: ['Agentic AI', 'AWS', 'AI Workflows', 'Business Automation'],
    courseUrl: 'https://www.udacity.com/scholarships/aws-ai-ml-scholars',
    courseAction: 'View Program',
  },
  {
    id: 'coursera-selenium-webdriver-java',
    title: 'Selenium WebDriver & Java',
    issuer: 'Coursera',
    logos: [
      { src: '/issuer-logos/coursera.svg', alt: 'Coursera logo', width: 24, height: 24 },
    ],
    completedAt: null,
    skills: ['Selenium WebDriver', 'Java', 'Test Automation'],
  },
  {
    id: 'google-ai-essentials',
    title: 'Google AI Essentials',
    issuer: 'Google',
    logos: [{ src: '/issuer-logos/google.svg', alt: 'Google logo', width: 24, height: 24 }],
    completedAt: null,
    skills: ['Generative AI', 'Prompting', 'Responsible AI'],
    courseUrl: 'https://grow.google/ai-essentials/',
    courseAction: 'View Course',
  },
  {
    id: 'aws-ai-practitioner-challenge',
    title: 'AWS AI Practitioner Challenge',
    issuer: 'Udacity / AWS',
    logos: [
      { src: '/issuer-logos/udacity.svg', alt: 'Udacity logo', width: 24, height: 24 },
      { src: '/issuer-logos/aws.svg', alt: 'AWS logo', width: 44, height: 27 },
    ],
    completedAt: null,
    skills: ['AWS AI', 'Generative AI', 'Amazon Bedrock', 'Responsible AI'],
    courseUrl: 'https://www.udacity.com/scholarships/aws-ai-ml-scholars',
    courseAction: 'View Program',
  },
]

export const linkedInCertificationsUrl =
  'https://www.linkedin.com/in/muhammad-ilyas-qa/details/certifications/'
