// ---------------------------------------------------------------------------
// All factual claims here are grounded in the resume provided directly, or in
// the project information given for SettleFlow / QueryPilot / ContentGen,
// and the Compass project README.
// Nothing here is invented - dates, titles, technologies, metrics and
// responsibilities all trace back to something stated. Where something
// wasn't given, it's left out rather than guessed at.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Shruti Mane',
  role: 'Software Engineer / Backend .NET · Distributed Systems · Applied AI',
  github: 'https://github.com/shrutimane2409',
  linkedin: 'https://www.linkedin.com/in/shrutimane9',
  email: 'shrutimane2409@gmail.com',
  headline: ['Backend engineer.', '.NET, distributed', 'systems & AI.'],
  tagline:
    "I'm Shruti - a software engineer with 3 years of production .NET experience. I build backend systems and APIs, and I'm taking that foundation into distributed systems and applied AI. At work, I load-tested an eCommerce platform to 400 concurrent users and cut response times by up to 64%.",
  comment: '// most of this runs on .NET. all of it runs on discipline.',
  quickTech: ['.NET', 'C#', 'ASP.NET Core', 'Angular', 'SQL Server', 'Azure'],
}

// Headline numbers pulled straight from the resume - used as quick, scannable
// proof points rather than buried in a paragraph.
export const heroStats = [
  { value: '3 yrs', label: 'Production .NET' },
  { value: '-64%', label: 'Max response-time cut' },
  { value: '400', label: 'Users load-tested' },
  { value: '2', label: 'Upstream PRs merged' },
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

// Short engineering case-study notes shown under a project: what I owned, the
// key decision, how failure or safety is handled, and the evidence behind it.
export interface CaseStudy {
  role: string
  decision: string
  safeguard: string
  evidence: string[]
  evidenceNote?: string
}

export interface ProjectLink { label: string; href: string; primary?: boolean }

export const schoolWear = {
  id: 'schoolwear',
  number: '01',
  accent: 'var(--color-accent)',
  accentGlow: 'rgba(93,231,255,0.22)',
  name: 'School Wear eCommerce Platform',
  kind: 'Professional · eCommerce at scale',
  summary: 'A B2B/B2C eCommerce platform on Znode for global school-wear operations - catalog, inventory, pricing, orders and admin workflows.',
  highlights: [
    'Built backend APIs, ERP integrations and Elasticsearch product search.',
    'Measured first: JMeter load tests located bottlenecks before any code changed.',
    'Up to 64% faster at 400 concurrent users (~80K requests), ~0.01% errors.',
  ],
  techShort: ['.NET Core', 'ASP.NET MVC', 'Znode', 'SQL Server', 'Elasticsearch', 'Azure'],
  links: [] as ProjectLink[],
  privateNote: 'Client work - private codebase',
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
  caseStudy: {
    role: 'Software Engineer at Amla Commerce: backend APIs, ERP integrations, search, and the performance work end to end.',
    decision: 'Measure before optimising: JMeter load tests across the Webstore, API Gateway and downstream services located the bottlenecks before any code changed.',
    safeguard: 'Scalability was validated under load rather than assumed - throughput, response-time percentiles and failures analysed per workflow.',
    evidence: ['PLP -38%', 'PDP -53%', 'Login / Cart -44%', 'Checkout -50%', 'Place Order -64%', '~0.01% error rate'],
    evidenceNote: 'Response time before vs after optimisation, measured with JMeter at 400 concurrent users and roughly 80K requests.',
  } satisfies CaseStudy,
}

export const contentGen = {
  id: 'contentgen',
  number: '02',
  accent: 'var(--color-accent)',
  accentGlow: 'rgba(93,231,255,0.22)',
  name: 'ContentGen',
  kind: 'Professional · Generative AI',
  summary: 'A full-stack generative AI app that turns a prompt into publish-ready content and suggestions through OpenAI-powered LLMs.',
  highlights: [
    'Built ASP.NET Core REST APIs orchestrating requests to OpenAI LLMs.',
    'Input validation and structured error handling around every LLM call.',
    'Delivered components and endpoints ~25% faster with GitHub Copilot.',
  ],
  techShort: ['ASP.NET Core', 'Angular', 'TypeScript', 'OpenAI API'],
  links: [] as ProjectLink[],
  privateNote: 'Work project - private codebase',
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
  kind: 'AI agents · RAG',
  summary: "A .NET and Python counsellor for Indian students comparing master's programmes in Ireland, with every eligibility result, cost and answer explained.",
  highlights: [
    '.NET decides eligibility and total cost; AI handles fit and explanations.',
    'Retrieval scored hit@6 1.00 and MRR 0.84 across 12 evaluation questions.',
    'Four-call, read-only agent; shortlist and costs still work if AI is unavailable.',
  ],
  techShort: ['.NET 10', 'ASP.NET Core', 'Python', 'LangGraph', 'PostgreSQL + pgvector', 'React'],
  links: [
    { label: 'Live demo', href: 'https://compass-tau-three.vercel.app', primary: true },
    { label: 'Source', href: 'https://github.com/shrutimane2409/compass' },
  ] as ProjectLink[],
  category: 'Independent / AI Agents + RAG',
  github: 'https://github.com/shrutimane2409/compass',
  live: 'https://compass-tau-three.vercel.app',
  positioning: 'Study-abroad recommendations grounded in official university data.',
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
  docs: 'https://github.com/shrutimane2409/compass/blob/main/docs/system-design.md',
  caseStudy: {
    role: 'Solo project: designed and built end to end - .NET API, Python AI service, React frontend, data curation and deployment.',
    decision: 'Deterministic code decides facts; AI only interprets, ranks by fit and explains. The trade-off is a stricter, smaller scope in exchange for answers a student can trust.',
    safeguard: 'Never falsely green: unpublished requirements show "Check requirements". Chat links are checked against retrieved sources, the agent is capped at 4 read-only tool calls, and if every LLM is down the shortlist and costs still work.',
    evidence: ['hit@6 = 1.00', 'MRR = 0.84', 'Nightly golden-profile checks', 'xUnit + pytest + Vitest in CI'],
    evidenceNote: 'Retrieval scores from the project evaluation over 12 real student questions.',
  } satisfies CaseStudy,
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
  kind: 'Distributed systems · Payments',
  summary: 'A .NET 10 and Kafka-compatible platform that demonstrates payment, fraud, settlement, ledger and reconciliation workflows. The acquirer is simulated; no real money moves.',
  highlights: [
    'Transactional outbox/inbox and idempotent processing across services.',
    'Double-entry ledger, payouts, retries, circuit breaker and replayable DLQ.',
    'Local k6 run: 50 payments/s, API p95 3.6 ms, zero errors in 3,001 requests.',
  ],
  techShort: ['.NET 10', 'ASP.NET Core', 'Kafka / Redpanda', 'PostgreSQL', 'Kubernetes', 'OpenTelemetry'],
  links: [
    { label: 'Performance', href: 'https://github.com/shrutimane2409/SettleFlow/blob/main/docs/performance.md', primary: true },
    { label: 'Source', href: 'https://github.com/shrutimane2409/SettleFlow' },
  ] as ProjectLink[],
  category: 'Independent / Distributed Payment Simulation',
  github: 'https://github.com/shrutimane2409/SettleFlow',
  docs: 'https://github.com/shrutimane2409/SettleFlow/blob/main/docs/performance.md',
  docsLabel: 'Performance notes',
  positioning: 'A payment-processing simulation built around reliable event flows.',
  description:
    'A payment-processing simulation: payments flow from an ASP.NET Core API through Kafka/Redpanda to independent Fraud, Settlement and Notification services, with a double-entry ledger, payouts and reconciliation - built on .NET 10 and PostgreSQL. The acquirer is simulated; no real money moves.',
  tech: ['C#', '.NET 10', 'ASP.NET Core', 'PostgreSQL', 'Kafka / Redpanda', 'React', 'Docker', 'Kubernetes / Helm', 'OpenTelemetry', 'Prometheus', 'Grafana'],
  keyAreas: [
    'Transactional outbox and per-consumer inbox: at-least-once delivery with exactly-once business effects',
    'Idempotency keys on create and refund, race-safe under concurrent retries',
    'Retries, a per-merchant circuit breaker and a replayable dead-letter queue',
    'Double-entry ledger whose balance is enforced by Postgres at commit, plus payouts and three-way reconciliation',
    'One distributed trace per payment, SLO alerts, and unit, end-to-end, chaos, browser and load tests',
  ],
  caseStudy: {
    role: 'Solo project: designed and built end to end - API, workers, ledger, React dashboard, Helm charts and test suites.',
    decision: 'Every step is an independent service connected only by Kafka events, made safe with a transactional outbox and inbox. The trade-off is extra tables and a publisher in every service - handled with a retention job and FOR UPDATE SKIP LOCKED.',
    safeguard: 'The first load test passed every API threshold but the pipeline fell behind and dead-lettered 38 healthy payments. Fixed with one ordered lane per partition (3 to 12 partitions) and a circuit breaker that pauses instead of burning retries.',
    evidence: ['50 payments/s for 60 s', 'API p95 3.6 ms', 'Time-to-settle p95 1.75 s', '0 errors / 3,001', 'Max consumer lag 1'],
    evidenceNote: 'Local k6 run on one laptop: full docker compose stack (14 containers), one replica each, simulated acquirer with 10% random timeouts.',
  } satisfies CaseStudy,
  pipeline: [
    { id: 'initiated', label: 'Payment Initiated', status: 'payment.initiated' },
    { id: 'risk', label: 'Risk Evaluation', status: 'evaluating risk...' },
    { id: 'fraud', label: 'Fraud Review', status: 'processing event...' },
    { id: 'approved', label: 'Approved', status: 'payment.approved' },
    { id: 'settlement', label: 'Settlement', status: 'settlement.completed' },
    { id: 'notification', label: 'Notification', status: 'notification.sent' },
  ],
  illustrativeNote: 'Illustrative animation of the event flow - not live system activity.',
}

export const aiToolkit = {
  id: 'aitoolkit',
  number: '05',
  accent: 'var(--color-accent)',
  accentGlow: 'rgba(93,231,255,0.22)',
  name: 'QueryPilot',
  kind: 'GenAI · Backend · MVP',
  summary: 'An MVP assistant that turns plain-English questions into SQL for PostgreSQL - and refuses to run anything that fails its safety checks.',
  highlights: [
    'Deterministic SqlSafetyValidator gates every AI-generated statement.',
    'READ ONLY transactions as a second, independent defence.',
    'Ollama, OpenAI, Groq or Gemini - switched by one config value.',
  ],
  techShort: ['.NET 8', 'ASP.NET Core', 'PostgreSQL', 'React', 'Ollama / Groq / Gemini', 'Docker'],
  links: [
    { label: 'Source', href: 'https://github.com/shrutimane2409/AI-Toolkit', primary: true },
  ] as ProjectLink[],
  category: 'Independent / GenAI + Backend - MVP',
  github: 'https://github.com/shrutimane2409/AI-Toolkit',
  positioning: 'Natural language in. Validated, read-only SQL out.',
  description:
    'An MVP natural-language-to-SQL assistant for PostgreSQL: every AI-generated statement must pass a deterministic safety gate, then runs in a read-only transaction - built on .NET 8, ASP.NET Core, Clean Architecture and a React/TypeScript interface.',
  tech: ['C#', '.NET 8', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript', 'Ollama / OpenAI / Groq / Gemini', 'Docker'],
  keyAreas: [
    'Provider-agnostic SQL generation - local Ollama (Llama 3.2), OpenAI, Groq or Gemini, switched by one config value',
    'Deterministic, unit-tested SqlSafetyValidator in front of execution, plus READ ONLY transactions as a second defence',
    'Explanations of existing queries and plain-English diagnosis of PostgreSQL errors',
    'Clean Architecture, xUnit unit and integration tests, Docker Compose and GitHub Actions CI',
  ],
  caseStudy: {
    role: 'Solo project: designed and built the API, validator, provider integrations and React interface.',
    decision: 'Never trust AI-generated SQL to run unsupervised. Two independent layers - a deterministic validator, then read-only execution - so a validator bug still cannot write.',
    safeguard: '"Delete all customers" is blocked with a reason and nothing reaches the database.',
    evidence: ['Validator unit tests', 'PostgreSQL integration tests', 'CI on every push'],
    evidenceNote: 'Current scope is the safe-execution MVP. Next on the roadmap: conversation memory across turns, auth, per-user rate limiting and query history.',
  } satisfies CaseStudy,
  usedInProject: ['Natural language to SQL', 'Deterministic SQL validation before execution', 'Read-only transactions', 'Query explanation and error diagnosis'],
  exploring: ['Conversation memory across turns', 'Auth and per-user rate limiting', 'Query history'],
  demoQuestion: 'Show me customers from Dublin',
  demoSql: 'SELECT * FROM customers\nWHERE city = \'Dublin\';',
  demoChecks: ['SELECT statement', 'Read-only', 'Allowed table'],
  demoNote: 'Illustrative example of the flow, not a live query.',
  demoResult: [
    { id: 1, name: 'Acme Ltd', city: 'Dublin', created_at: '2024-01-15' },
    { id: 2, name: 'Global Co', city: 'Dublin', created_at: '2024-02-20' },
    { id: 3, name: 'Tech Solutions', city: 'Dublin', created_at: '2024-03-10' },
  ],
}

// -------------------------- Open source ------------------------------------

export const openSource = [
  {
    id: 'pulsar',
    project: 'Apache Pulsar',
    pr: '#27715',
    url: 'https://github.com/apache/pulsar/pull/27715',
    title: 'Pass consumerName from consumerProperties to subscribe() in the Python function runtime',
    summary: 'A consumer name set through consumerProperties was not reaching subscribe() in Python Functions; the runtime now passes it through.',
    merged: 'Merged Nov 2026',
    lang: 'Python',
  },
  {
    id: 'otel',
    project: 'OpenTelemetry Python',
    pr: '#5956',
    url: 'https://github.com/open-telemetry/opentelemetry-python/pull/5956',
    title: 'Fix ReadableSpan.attributes type hint',
    summary: 'Corrected the type annotation of ReadableSpan.attributes, which never returns None, so type checkers stop flagging valid code.',
    merged: 'Merged Nov 2026',
    lang: 'Python',
  },
]

// -------------------------- Technical stack (connected layers) ---------------

// 'work' = used in professional roles, 'project' = used in independent projects
export type SkillUse = 'work' | 'project'
export interface Skill { name: string; use?: SkillUse }

export const skillUseLabels: Record<SkillUse, string> = {
  work: 'Used at work',
  project: 'Used in projects',
}

export const stackLayers: { id: string; label: string; items: Skill[] }[] = [
  { id: 'frontend', label: 'Frontend', items: [{ name: 'Angular', use: 'work' }, { name: 'TypeScript', use: 'work' }, { name: 'HTML5 / CSS3', use: 'work' }, { name: 'React', use: 'project' }] },
  { id: 'backend', label: 'Backend', items: [{ name: 'C#', use: 'work' }, { name: '.NET', use: 'work' }, { name: 'ASP.NET Core', use: 'work' }, { name: 'REST APIs', use: 'work' }, { name: 'Entity Framework Core', use: 'work' }, { name: 'Python / FastAPI', use: 'project' }] },
  { id: 'data', label: 'Data', items: [{ name: 'SQL Server', use: 'work' }, { name: 'Elasticsearch', use: 'work' }, { name: 'PostgreSQL', use: 'project' }, { name: 'MySQL' }] },
  { id: 'distributed', label: 'Distributed Systems', items: [{ name: 'Apache Kafka', use: 'project' }, { name: 'Redpanda', use: 'project' }, { name: 'Docker', use: 'project' }, { name: 'Kubernetes', use: 'project' }] },
  { id: 'ai', label: 'AI', items: [{ name: 'OpenAI API', use: 'work' }, { name: 'LLM Integration', use: 'work' }, { name: 'LangChain / LangGraph', use: 'project' }, { name: 'RAG + pgvector', use: 'project' }, { name: 'Ollama', use: 'project' }, { name: 'Llama 3.2', use: 'project' }] },
  { id: 'cloud', label: 'Cloud / DevOps', items: [{ name: 'Microsoft Azure', use: 'work' }, { name: 'Azure DevOps', use: 'work' }, { name: 'Azure Blob Storage', use: 'work' }, { name: 'Git', use: 'work' }, { name: 'GitHub Actions', use: 'project' }] },
  { id: 'observability', label: 'Observability', items: [{ name: 'JMeter / Load Testing', use: 'work' }, { name: 'OpenTelemetry', use: 'project' }, { name: 'Prometheus', use: 'project' }, { name: 'Grafana', use: 'project' }] },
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
    "I'm looking for backend or full-stack roles where I can build on my .NET background while growing into distributed systems and AI. Happy to talk about any of the projects or open-source work above, or just chat about .NET and system design.",
  github: 'https://github.com/shrutimane2409',
  linkedin: 'https://www.linkedin.com/in/shrutimane9',
  email: 'shrutimane2409@gmail.com',
}

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'opensource', label: 'Open source' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
