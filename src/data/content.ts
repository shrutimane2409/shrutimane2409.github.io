// ---------------------------------------------------------------------------
// All factual claims here are grounded in the resume provided directly, or in
// the project information given for SettleFlow / AI Toolkit / ContentGen,
// and the Compass project README.
// Nothing here is invented - dates, titles, technologies, metrics and
// responsibilities all trace back to something stated. Where something
// wasn't given, it's left out rather than guessed at.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Shruti Mane',
  role: 'Software Engineer / Full-Stack Developer',
  github: 'https://github.com/shrutimane2409',
  linkedin: 'https://www.linkedin.com/in/shrutimane9',
  email: 'shrutimane2409@gmail.com',
  headline: ["Hi, I'm Shruti Mane,", 'Full-Stack', '.NET Developer.'],
  tagline:
    "I build backend systems and full-stack applications with .NET, then push further into distributed systems and AI. Most recently, I proved it under real load - cutting response times by up to 64% across a live eCommerce platform handling 400 concurrent users.",
  comment: '// most of this runs on .NET. all of it runs on discipline.',
  quickTech: ['.NET', 'C#', 'ASP.NET Core', 'Angular', 'SQL Server', 'Azure'],
}

// Headline numbers pulled straight from the resume - used as quick, scannable
// proof points rather than buried in a paragraph.
export const heroStats = [
  { value: '3 yrs', label: 'Experience' },
  { value: '-64%', label: 'Response time cut' },
  { value: '400', label: 'Load tested to (users)' },
  { value: '37K+', label: 'Assets managed' },
]

// -------------------------- About me / photo ------------------------------

export const aboutMe = {
  label: 'Who I am',
  heading: "A .NET engineer, expanding outward.",
  intro:
    "I'm a full-stack .NET developer with around 3 years of experience building enterprise web applications, REST APIs and eCommerce platforms - mostly in C#, ASP.NET Core, Angular, SQL Server and Azure.",
  body:
    "I started my career building web applications with .NET, APIs, databases and Angular - first at Capgemini, then leading backend and performance work on an eCommerce platform at Amla Commerce. Along the way I got curious about what happens beyond a single application: how services talk to each other, how things get handled when they go wrong, and more recently, how AI fits into all of this. That curiosity is a big part of why I'm doing an MSc in Computer Science in Dublin now - building on the professional foundation rather than starting over.",
}

// -------------------------- How I build ---------------------------------

export const principles = [
  {
    id: 'backend',
    title: 'Build the foundation first',
    body: 'Most of my professional experience is backend work - APIs, business logic and database design, and making sure services talk to each other cleanly.',
  },
  {
    id: 'performance',
    title: 'Measure, not guess',
    body: "When something's slow, I'd rather load-test it and look at the numbers than assume. That approach took response times on a production eCommerce platform down by as much as 64% across key workflows.",
  },
  {
    id: 'observe',
    title: 'Make systems observable',
    body: "Logs, metrics and health checks, so a system can be understood while it's running - not just guessed at after something breaks.",
  },
  {
    id: 'ai',
    title: 'Use AI with engineering discipline',
    body: 'LLMs are useful when they sit behind validation, not in place of it - generated SQL gets checked before it runs, not trusted blindly.',
  },
]

// -------------------------- Experience (resume) --------------------------------

export interface ExperienceRole {
  id: string
  company: string
  title: string
  dates: string
  location: string
  focus: string
  summary: string
  whatIWorkedOn: string[]
  details: string[]
  projectId?: string
}

export const experience: ExperienceRole[] = [
  {
    id: 'amla',
    company: 'Amla Commerce',
    title: 'Software Engineer',
    dates: '2025 - 2026',
    location: 'Pune, India',
    focus: 'Backend performance & eCommerce',
    summary:
      'Built and optimized backend services and REST APIs for an enterprise eCommerce platform - and led a load-testing effort that cut response times by up to 64%.',
    whatIWorkedOn: ['Backend APIs', 'Performance optimization', 'ERP integrations', 'Azure Blob Storage', 'Elasticsearch search', 'Load testing (JMeter)'],
    details: [
      'Developed and enhanced C#/.NET and ASP.NET Core backend services, REST APIs and eCommerce workflows across catalog, product, cart, checkout, pricing, inventory and order management.',
      'Led performance optimization through JMeter load testing, reducing response times by 11-64% across critical workflows - PLP (38%), PDP (53%), Login/Cart (44%), Checkout (50%) and Place Order (64%) - through bottleneck analysis and backend/API optimization.',
      'Validated application scalability under 400 concurrent users and roughly 80K requests, reaching about a 0.01% overall error rate after optimization, by analyzing throughput, response-time percentiles and failures across the Webstore, API Gateway and downstream services.',
      'Built and optimized ERP integrations, SQL Server data-access logic, Azure Blob Storage workflows and Elasticsearch-based product search to support automated catalog and inventory synchronization.',
    ],
    projectId: 'schoolwear',
  },
  {
    id: 'capgemini',
    company: 'Capgemini',
    title: 'Senior Analyst (promoted from Analyst)',
    dates: '2023 - 2025',
    location: 'Navi Mumbai, India',
    focus: '.NET full-stack development',
    summary:
      'Built REST APIs and Angular front-end work for an airport operations platform tracking 37K+ assets - promoted from Analyst to Senior Analyst.',
    whatIWorkedOn: ['REST APIs', 'Entity Framework Core', 'Angular components', 'JWT & role-based access', 'Mentoring interns', 'Production debugging'],
    details: [
      'Designed and developed REST APIs using C#, ASP.NET Core, Entity Framework Core and SQL Server, supporting asset tracking, fault reporting, maintenance, inspection and operational workflows across 37K+ airport assets.',
      'Implemented JWT authentication and role-based access control, securing 25+ API endpoints across 5+ application roles.',
      'Built Angular components and integrated frontend services with ASP.NET Core APIs, troubleshooting across the Angular, API and SQL Server layers to resolve production defects and integration failures.',
      'Promoted from Analyst to Senior Analyst for taking ownership of critical application modules and delivering end-to-end backend and frontend enhancements.',
      'Mentored and led a team of 3 interns in .NET backend development (ASP.NET Core, SQL Server, REST APIs), sharing practices and Agile ways of working.',
    ],
  },
]

export const education = [
  {
    school: 'University College Dublin (UCD)',
    degree: 'MSc in Computer Science (Negotiated Learning)',
    dates: '09/2026 - Present',
    location: 'Dublin, Ireland',
    coursework: ['Cloud Computing', 'Big Data Programming', 'Machine Learning with Python', 'Information Security', 'Data Science with Python'],
  },
  {
    school: "Bharati Vidyapeeth's College of Engineering for Women",
    degree: 'Bachelor of Engineering (Information Technology)',
    dates: '2019 - 2023',
    location: 'Pune, India',
    extra: 'CGPA: 8.64/10',
  },
]

export const certifications = [
  'Dotnet FullStack with Angular (Ocean L1 & L2) - Capgemini',
  'Microsoft Certified: Azure Fundamentals (AZ-900)',
]

// -------------------------- Professional Work -----------------------------

export const schoolWear = {
  id: 'schoolwear',
  number: '01',
  accent: 'var(--color-accent)',
  accentGlow: 'rgba(93,231,255,0.22)',
  name: 'School Wear eCommerce Platform',
  category: 'Professional / Enterprise eCommerce',
  positioning: 'Enterprise commerce, running at scale across a global catalog.',
  description:
    'A B2B/B2C eCommerce platform built on Znode, supporting global school-wear operations across catalog, inventory, customer, order and administrative workflows - load-tested and optimized under real traffic.',
  tech: ['.NET Core', 'ASP.NET MVC', 'Znode', 'SQL Server', 'REST APIs', 'Azure Blob Storage', 'Elasticsearch', 'Azure DevOps'],
  keyAreas: [
    'Backend APIs and ERP connector integrations for catalog synchronization',
    'Product, category, inventory and pricing workflows, including bulk import/export',
    'SQL Server stored procedures and query optimization for high-volume operations',
    'Elasticsearch-backed product search, and Azure Blob Storage for product assets',
    'Load-tested to 400 concurrent users, cutting response times by up to 64%',
  ],
}

export const contentGen = {
  id: 'contentgen',
  number: '02',
  accent: 'var(--color-accent)',
  accentGlow: 'rgba(93,231,255,0.22)',
  name: 'ContentGen',
  category: 'Professional / Generative AI',
  positioning: 'Turning a prompt into production-ready content.',
  description:
    'A full-stack Generative AI application using ASP.NET Core REST APIs and Angular to generate content and suggestions through OpenAI-powered LLMs.',
  tech: ['ASP.NET Core', 'Angular', 'TypeScript', 'OpenAI API', 'LLMs', 'GitHub Copilot'],
  keyAreas: [
    'REST APIs orchestrating requests to OpenAI-powered LLMs',
    'Input validation, structured error handling and reliable API communication',
    'Angular frontend for the generation workflow',
    'GitHub Copilot used to accelerate delivery of components and endpoints (~25% faster)',
  ],
}

// -------------------------- Independent Engineering -------------------------

export const compass = {
  id: 'compass',
  number: '03',
  accent: 'var(--color-accent)',
  accentGlow: 'rgba(93,231,255,0.22)',
  name: 'Compass',
  category: 'Independent / AI Agents + RAG',
  github: 'https://github.com/shrutimane2409/compass',
  live: 'https://compass-tau-three.vercel.app',
  positioning: "Choosing a master's abroad, with every number sourced and explained.",
  description:
    "An independent counsellor for Indian students choosing a master's in Ireland. It ranks courses by eligibility, real total cost and fit, explains every result, and links every fact to the official page it came from - built on .NET, Python, LangGraph and PostgreSQL + pgvector.",
  tech: ['C#', '.NET 10', 'ASP.NET Core', 'Python', 'FastAPI', 'LangGraph', 'LangChain', 'PostgreSQL + pgvector', 'React', 'TypeScript', 'OpenTelemetry'],
  keyAreas: [
    'Deterministic .NET rules engine decides eligibility and total cost - AI can rank by fit, never change a fact',
    'RAG over official university pages with checked citations (hit@6 = 1.00, MRR = 0.84 on real student questions)',
    'Step-limited LangGraph counsellor agent with read-only tools, plus a what-if budget simulator',
    'Resilience built in: circuit breaker, Groq to Gemini fallback, rate limits and graceful degradation',
    'Deployed on free tiers (Vercel, Render, Neon) with CI, nightly golden-profile checks and uptime monitoring',
  ],
  split: [
    { code: 'Eligibility', ai: 'Understanding interests and goals' },
    { code: 'Total cost and budget fit', ai: 'Course-fit scoring (embeddings)' },
    { code: 'Data freshness flags', ai: 'Grounded answers with citations' },
    { code: 'Ranking formula', ai: 'Counsellor agent, read-only tools' },
  ],
}

export const settleFlow = {
  id: 'settleflow',
  number: '04',
  accent: 'var(--color-accent)',
  accentGlow: 'rgba(93,231,255,0.22)',
  name: 'SettleFlow',
  category: 'Independent / Distributed Payment Platform',
  github: 'https://github.com/shrutimane2409',
  positioning: 'Watching a payment move through risk, fraud and settlement in real time.',
  description:
    'An event-driven payment platform with independent Fraud, Settlement and Notification services using Kafka/Redpanda for asynchronous processing - built on .NET, ASP.NET Core and PostgreSQL.',
  tech: ['C#', '.NET', 'ASP.NET Core', 'PostgreSQL', 'Kafka / Redpanda', 'Docker', 'Kubernetes', 'OpenTelemetry', 'Prometheus', 'Grafana'],
  keyAreas: [
    'Event-driven architecture with independent Fraud, Settlement and Notification services',
    'Transactional outbox pattern, so an event can never go missing mid-write',
    'Idempotent consumers - each topic gets its own consumer-group ID to avoid duplicate processing',
    'Instrumented with OpenTelemetry, Prometheus, Grafana and structured logging',
  ],
  pipeline: [
    { id: 'initiated', label: 'Payment Initiated', status: 'payment.initiated' },
    { id: 'risk', label: 'Risk Evaluation', status: 'evaluating risk...' },
    { id: 'fraud', label: 'Fraud Review', status: 'processing event...' },
    { id: 'approved', label: 'Approved', status: 'payment.approved' },
    { id: 'settlement', label: 'Settlement', status: 'settlement.completed' },
    { id: 'notification', label: 'Notification', status: 'notification.sent' },
  ],
  illustrativeNote: 'Illustrative activity feed - a rendering of the real event flow, not live production traffic.',
}

export const aiToolkit = {
  id: 'aitoolkit',
  number: '05',
  accent: 'var(--color-accent)',
  accentGlow: 'rgba(93,231,255,0.22)',
  name: 'AI Toolkit / QueryPilot',
  category: 'Independent / GenAI + Backend',
  github: 'https://github.com/shrutimane2409',
  positioning: 'Natural language in. Validated, read-only SQL out.',
  description:
    'A full-stack GenAI assistant that converts natural-language questions into SQL and executes approved read-only queries against PostgreSQL - built on .NET, ASP.NET Core, Clean Architecture and a React/TypeScript interface.',
  tech: ['C#', '.NET', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript', 'OpenAI / Ollama', 'Docker'],
  keyAreas: [
    'LLM-powered SQL generation from a provider-agnostic setup (OpenAI or local Ollama)',
    'Deterministic SQL validation before anything runs, plus read-only enforcement',
    'Clean Architecture, REST APIs, automated testing and containerized deployment',
    'React / TypeScript interface for the interactive query workflow',
  ],
  usedInProject: ['OpenAI / Ollama for query generation', 'Natural language to SQL', 'Deterministic SQL validation before execution', 'Clean Architecture, automated tests, containerized deployment (Docker)'],
  exploring: ['RAG / retrieval', 'Llama 3.2 and other local models', 'Broader agentic workflows'],
  demoQuestion: 'Show me customers from Dublin',
  demoSql: 'SELECT * FROM customers\nWHERE city = \'Dublin\';',
  demoChecks: ['SELECT statement', 'Read-only', 'Allowed table'],
  demoResult: [
    { id: 1, name: 'Acme Ltd', city: 'Dublin', created_at: '2024-01-15' },
    { id: 2, name: 'Global Co', city: 'Dublin', created_at: '2024-02-20' },
    { id: 3, name: 'Tech Solutions', city: 'Dublin', created_at: '2024-03-10' },
  ],
}

// -------------------------- Technical stack (connected layers) ---------------

export const stackLayers = [
  { id: 'frontend', label: 'Frontend', items: ['React', 'Angular', 'TypeScript', 'HTML5 / CSS3'] },
  { id: 'backend', label: 'Backend', items: ['C#', '.NET', 'ASP.NET Core', 'REST APIs', 'Entity Framework Core'] },
  { id: 'data', label: 'Data', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Elasticsearch'] },
  { id: 'distributed', label: 'Distributed Systems', items: ['Apache Kafka', 'Redpanda', 'Docker', 'Kubernetes'] },
  { id: 'ai', label: 'AI', items: ['OpenAI API', 'LangChain / LangGraph', 'RAG + pgvector', 'Ollama', 'Llama 3.2', 'LLM Integration'] },
  { id: 'cloud', label: 'Cloud / DevOps', items: ['Microsoft Azure', 'Azure DevOps', 'Azure Blob Storage', 'Git', 'GitHub Actions'] },
  { id: 'observability', label: 'Observability', items: ['OpenTelemetry', 'Prometheus', 'Grafana', 'JMeter / Load Testing'] },
]

// which projects use which stack layer - powers the hover-to-highlight interaction
export const stackToProjects: Record<string, string[]> = {
  frontend: ['contentgen', 'compass', 'aitoolkit'],
  backend: ['schoolwear', 'contentgen', 'compass', 'settleflow', 'aitoolkit'],
  data: ['schoolwear', 'compass', 'settleflow', 'aitoolkit'],
  distributed: ['settleflow'],
  ai: ['contentgen', 'compass', 'aitoolkit'],
  cloud: ['schoolwear', 'compass', 'settleflow'],
  observability: ['schoolwear', 'compass', 'settleflow'],
}

// -------------------------- Contact -----------------------------------------

export const contact = {
  heading: "Let's build something.",
  body:
    "I'm looking for backend or full-stack roles where I can build on my .NET background while growing into distributed systems and AI. Happy to talk about any of the projects above, or just chat about .NET and system design.",
  github: 'https://github.com/shrutimane2409',
  linkedin: 'https://www.linkedin.com/in/shrutimane9',
  email: 'shrutimane2409@gmail.com',
}

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
