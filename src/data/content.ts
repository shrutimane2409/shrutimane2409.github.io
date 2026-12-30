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
  role: 'Software Engineer · .NET / Backend · Applied AI',
  github: 'https://github.com/shrutimane2409',
  linkedin: 'https://www.linkedin.com/in/shrutimane9',
  email: 'shrutimane2409@gmail.com',
  headline: ["Hello, I'm Shruti,", 'a backend-focused', 'software engineer.'],
  tagline:
    "A software engineer with 3+ years of experience building .NET applications end to end, with a focus on backend systems, APIs and reliability. I'm currently doing an MSc in Dublin and building AI projects that explain their answers.",
  comment: '// most of this runs on .NET. all of it runs on discipline.',
  quickTech: ['.NET', 'C#', 'ASP.NET Core', 'SQL Server', 'PostgreSQL', 'Python'],
}

// Headline numbers pulled straight from the resume - used as quick, scannable
// proof points rather than buried in a paragraph.
export const heroStats = [
  { value: '3+ yrs', label: 'Industry experience' },
  { value: 'up to 64%', label: 'Faster response times' },
  { value: '400', label: 'Users handled at once' },
  { value: '8', label: 'Open-source PRs merged' },
]

// -------------------------- About me / photo ------------------------------

export const aboutMe = {
  label: 'Who I am',
  heading: 'Building on a strong .NET foundation.',
  intro:
    "I'm a software engineer with about 3 years of experience building web applications and the systems behind them, mostly with Microsoft .NET, Angular, SQL Server and Azure.",
  body:
    "I started at Capgemini, building features for a platform that tracks 37,000+ airport assets, and was promoted to Senior Analyst. At Amla Commerce I led the performance work on a global online store, making key pages up to 64% faster. Along the way I got curious about the bigger picture: how systems stay reliable when parts fail, and how AI can be useful without being trusted blindly. That's why I'm now doing an MSc in Computer Science at UCD in Dublin.",
}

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
  displayTitle: string
  headline: string
  short: string
  metrics: { value: string; label: string }[]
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
      'Built and optimized backend services and REST APIs for an enterprise eCommerce platform, and led its load-testing and performance work - results are in the School Wear project card.',
    whatIWorkedOn: ['Backend APIs', 'Performance optimization', 'ERP integrations', 'Azure Blob Storage', 'Elasticsearch search', 'Load testing (JMeter)'],
    details: [
      'Developed and enhanced C#/.NET and ASP.NET Core backend services, REST APIs and eCommerce workflows across catalog, product, cart, checkout, pricing, inventory and order management.',
      'Led performance optimization through JMeter load testing, reducing response times by 11-64% across critical workflows - PLP (38%), PDP (53%), Login/Cart (44%), Checkout (50%) and Place Order (64%) - through bottleneck analysis and backend/API optimization.',
      'Validated application scalability under 400 concurrent users and roughly 80K requests, reaching about a 0.01% overall error rate after optimization, by analyzing throughput, response-time percentiles and failures across the Webstore, API Gateway and downstream services.',
      'Built and optimized ERP integrations, SQL Server data-access logic, Azure Blob Storage workflows and Elasticsearch-based product search to support automated catalog and inventory synchronization.',
    ],
    projectId: 'schoolwear',
    displayTitle: 'Software Engineer',
    headline: 'Performance & backend · online retail',
    short: 'Built the services behind a global online store and led the work to make it faster across product pages, cart, checkout and orders.',
    metrics: [
      { value: 'up to 64%', label: 'faster' },
      { value: '400', label: 'users at once' },
      { value: '~80K', label: 'requests tested' },
    ],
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
    displayTitle: 'Senior Analyst',
    headline: 'Full-stack · airport operations',
    short: 'Built features for a platform tracking 37,000+ airport assets, from the database to the screens people use. Promoted from Analyst to Senior Analyst.',
    metrics: [
      { value: '37K+', label: 'assets tracked' },
      { value: '25+', label: 'secured APIs' },
      { value: '3', label: 'interns mentored' },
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
    title: 'MSc Computer Science · University College Dublin',
    sub: 'Negotiated Learning · Dublin, Ireland',
    when: 'Sep 2026 - Present',
  },
  {
    school: "Bharati Vidyapeeth's College of Engineering for Women",
    degree: 'Bachelor of Engineering (Information Technology)',
    dates: '2019 - 2023',
    location: 'Pune, India',
    extra: 'CGPA: 8.64/10',
    title: 'BE Information Technology · Bharati Vidyapeeth',
    sub: 'Pune, India · CGPA 8.64/10',
    when: '2019 - 2023',
  },
]

export const certifications = [
  'Azure Fundamentals (AZ-900)',
  '.NET Full Stack with Angular (Capgemini Ocean L1/L2)',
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
  kind: 'Professional · Online retail',
  summary: 'An online store selling school uniforms to schools and families worldwide, covering the catalogue, stock, pricing and orders.',
  highlights: [
    'Built the services behind the catalogue, search and orders.',
    'Tested under heavy traffic first, so fixes targeted the real slow spots.',
    'Key pages up to 64% faster with 400 users at once and almost no errors.',
  ],
  techShort: ['.NET Core', 'ASP.NET MVC', 'Znode', 'SQL Server', 'Elasticsearch', 'Azure'],
  links: [] as ProjectLink[],
  privateNote: 'Client work - private codebase',
  category: 'Professional / Enterprise eCommerce',
  positioning: 'A global online store, made faster and ready for busy days.',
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
  kind: 'Professional · AI writing tool',
  summary: "An AI tool that writes product content and suggestions from a short prompt, using OpenAI's models.",
  highlights: [
    'Built the services that talk to OpenAI.',
    "Added checks so bad input or AI hiccups don't break the app.",
    'Delivered features about 25% faster with GitHub Copilot.',
  ],
  techShort: ['ASP.NET Core', 'Angular', 'TypeScript', 'OpenAI API'],
  links: [] as ProjectLink[],
  privateNote: 'Work project - private codebase',
  category: 'Professional / Generative AI',
  positioning: 'Turns a short prompt into ready-to-publish content.',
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
  kind: 'AI app · Live',
  summary: 'Students often pay consultants who may favour partner universities. Compass compares 24 courses across 8 Irish universities by eligibility, real total cost and fit, and links every fact to its official source.',
  highlights: [
    'Eligibility and cost are calculated by code, never guessed by AI.',
    'Retrieval evaluation checks whether the expected official source is returned.',
    'The shortlist and costs still work even when the AI is down.',
  ],
  techShort: ['.NET 10', 'ASP.NET Core', 'Python', 'LangGraph', 'PostgreSQL + pgvector', 'React'],
  links: [
    { label: 'Live demo', href: 'https://compass-tau-three.vercel.app', primary: true },
    { label: 'Source', href: 'https://github.com/shrutimane2409/compass' },
  ] as ProjectLink[],
  category: 'Independent / AI Agents + RAG',
  github: 'https://github.com/shrutimane2409/compass',
  live: 'https://compass-tau-three.vercel.app',
  positioning: "Helps students choose a master's in Ireland, without the sales pitch.",
  description:
    "An independent counsellor for Indian students choosing a master's in Ireland. It ranks courses by eligibility, real total cost and fit, explains every result, and links every fact to the official page it came from - built on .NET, Python, LangGraph and PostgreSQL + pgvector.",
  tech: ['C#', '.NET 10', 'ASP.NET Core', 'Python', 'FastAPI', 'LangGraph', 'LangChain', 'PostgreSQL + pgvector', 'React', 'TypeScript', 'OpenTelemetry'],
  keyAreas: [
    'Deterministic .NET rules engine decides eligibility and total cost - AI can rank by fit, never change a fact',
    'RAG over official university pages with checked citations and exact-page retrieval evaluation',
    'Step-limited LangGraph counsellor agent with read-only tools, plus a what-if budget simulator',
    'Resilience built in: circuit breaker, Groq to Gemini fallback, rate limits and graceful degradation',
    'Deployed on free tiers (Vercel, Render, Neon) with CI, nightly golden-profile checks and uptime monitoring',
  ],
  docs: 'https://github.com/shrutimane2409/compass/blob/main/docs/system-design.md',
  caseStudy: {
    role: 'Solo project: designed and built end to end - .NET API, Python AI service, React frontend, data curation and deployment.',
    decision: 'Deterministic code decides facts; AI only interprets, ranks by fit and explains. The trade-off is a stricter, smaller scope in exchange for answers a student can trust.',
    safeguard: 'Never falsely green: unpublished requirements show "Check requirements". Chat links are checked against retrieved sources, the agent is capped at 4 read-only tool calls, and if every LLM is down the shortlist and costs still work.',
    evidence: ['Source-labelled retrieval cases', 'Nightly golden-profile checks', 'xUnit + pytest + Vitest in CI'],
    evidenceNote: 'The exact-page retrieval evaluation is stronger than the original substring match; updated live scores are not yet reported.',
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
  kind: 'Payments · Simulation',
  summary: 'A working model of how card payments travel from checkout to the merchant, covering fraud checks, settlement, payouts and accounting, built as separate services. No real money moves.',
  highlights: [
    'Payments are recorded safely even if a service crashes midway.',
    'Retries and safety switches stop one failure from spreading.',
    'Project-reported local benchmark: 50 payments/s, zero API errors across 3,001 requests.',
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
  positioning: 'A payment system designed so no payment is lost or charged twice.',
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
    evidenceNote: 'Historical project-reported local k6 run on one laptop: full Docker Compose stack (14 containers), one replica each, simulated acquirer with 10% random timeouts. Not independently rerun.',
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
  kind: 'AI tool · Early version',
  summary: 'Natural-language-to-SQL prototype for PostgreSQL, screening generated queries before read-only execution on synthetic data.',
  highlights: [
    'Generated queries pass a deterministic regex screening gate.',
    'Read-only transactions, timeouts and returned-row limits provide additional safeguards.',
    'Works with several AI providers, including a free one that runs on your own machine.',
  ],
  techShort: ['.NET 8', 'ASP.NET Core', 'PostgreSQL', 'React', 'Ollama / OpenAI', 'Docker'],
  links: [
    { label: 'Source', href: 'https://github.com/shrutimane2409/QueryPilot', primary: true },
    { label: 'Hosted variant', href: 'https://github.com/shrutimane2409/AI-Toolkit' },
  ] as ProjectLink[],
  category: 'Independent / GenAI + Backend - MVP',
  github: 'https://github.com/shrutimane2409/QueryPilot',
  positioning: 'Ask a demo database a question in plain English.',
  description:
    'An MVP natural-language-to-SQL assistant for PostgreSQL: every AI-generated statement must pass a deterministic safety gate, then runs in a read-only transaction - built on .NET 8, ASP.NET Core, Clean Architecture and a React/TypeScript interface.',
  tech: ['C#', '.NET 8', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript', 'Ollama / OpenAI / Groq / Gemini', 'Docker'],
  keyAreas: [
    'Provider-agnostic SQL generation: local Ollama (Llama 3.2) or OpenAI; Groq and Gemini in the separate hosted variant',
    'Deterministic, unit-tested SqlSafetyValidator in front of execution, plus READ ONLY transactions as a second defence',
    'Explanations of existing queries and plain-English diagnosis of PostgreSQL errors',
    'Clean Architecture, xUnit unit and integration tests, Docker Compose and GitHub Actions CI',
  ],
  caseStudy: {
    role: 'Solo project: designed and built the API, validator, provider integrations and React interface.',
    decision: 'Never trust AI-generated SQL to run unsupervised. Screen generated SQL before execution, and apply read-only transaction and timeout controls at the database. Regex screening is not a full SQL parser.',
    safeguard: '"Delete all customers" is blocked with a reason and nothing reaches the database.',
    evidence: ['Validator unit tests', 'PostgreSQL integration tests', 'CI on every push'],
    evidenceNote: 'Prototype only; use synthetic data. Authentication, tenant isolation and parser-level validation remain follow-up work.',
  } satisfies CaseStudy,
  usedInProject: ['Natural language to SQL', 'Deterministic SQL validation before execution', 'Read-only transactions', 'Query explanation and error diagnosis'],
  exploring: ['Parser-level SQL validation', 'Auth and per-user rate limiting', 'Query history'],
  demoQuestion: 'Show me customers from Ireland',
  demoSql: 'SELECT * FROM customers\nWHERE country = \'Ireland\'\nLIMIT 500;',
  demoChecks: ['SELECT statement', 'No blocked keyword', 'Row limit'],
  demoNote: 'Illustrative example of the flow, not a live query.',
  demoResult: [
    { id: 1, name: 'Acme Ltd', country: 'Ireland', created_at: '2024-01-15' },
    { id: 2, name: 'Global Co', country: 'Ireland', created_at: '2024-02-20' },
    { id: 3, name: 'Tech Solutions', country: 'Ireland', created_at: '2024-03-10' },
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
    summary: 'Fixed a bug where a setting in its Python functions was silently ignored.',
    merged: 'Merged Nov 2026',
    lang: 'Python',
  },
  {
    id: 'otel',
    project: 'OpenTelemetry Python',
    pr: '#5956',
    url: 'https://github.com/open-telemetry/opentelemetry-python/pull/5956',
    title: 'Fix ReadableSpan.attributes type hint',
    summary: 'Corrected a type hint so developer tools stop flagging valid code.',
    merged: 'Merged Nov 2026',
    lang: 'Python',
  },
  {
    "id": "mcp",
    "project": "Model Context Protocol C# SDK",
    "pr": "#2050",
    "url": "https://github.com/modelcontextprotocol/csharp-sdk/pull/2050",
    "title": "Don't send a cached protocol version header with initialize",
    "summary": "Corrected initialization header handling.",
    "merged": "Merged",
    "lang": "C#"
  },
  {
    "id": "otel-sampler",
    "project": "OpenTelemetry Python",
    "pr": "#5966",
    "url": "https://github.com/open-telemetry/opentelemetry-python/pull/5966",
    "title": "Fix composite sampler returning intent attributes for dropped spans",
    "summary": "Corrected sampler behavior for dropped spans.",
    "merged": "Merged",
    "lang": "Python"
  },
  {
    "id": "otel-probability",
    "project": "OpenTelemetry Python",
    "pr": "#5972",
    "url": "https://github.com/open-telemetry/opentelemetry-python/pull/5972",
    "title": "Rename ComposableTraceIDRatioBased to ComposableProbability",
    "summary": "Aligned the composable probability sampler name.",
    "merged": "Merged",
    "lang": "Python"
  },
  {
    "id": "hop",
    "project": "Apache Hop",
    "pr": "#9746",
    "url": "https://github.com/apache/hop/pull/9746",
    "title": "File metadata: write charset and delimiter as Strings",
    "summary": "Fixed serialization of file metadata fields.",
    "merged": "Merged",
    "lang": "Java"
  },
  {
    "id": "maven-ejb",
    "project": "Apache Maven EJB Plugin",
    "pr": "#262",
    "url": "https://github.com/apache/maven-ejb-plugin/pull/262",
    "title": "Remove deprecated Maven 3 API from MavenProjectBasicStub",
    "summary": "Removed deprecated Maven 3 API usage from a test stub.",
    "merged": "Merged",
    "lang": "Java"
  },
  {
    "id": "maven-changes",
    "project": "Apache Maven Changes Plugin",
    "pr": "#702",
    "url": "https://github.com/apache/maven-changes-plugin/pull/702",
    "title": "Remove deprecated Maven 3 repository API from Jira unicode test",
    "summary": "Removed deprecated repository API usage in the Jira Unicode test.",
    "merged": "Merged",
    "lang": "Java"
  },
]

// -------------------------- Technical stack (connected layers) ---------------

// The stack, grouped by domain. The first item in each group is its anchor
// technology (highlighted); scope says where the group was used.
export const stackGroups = [
  {
    id: 'backend',
    title: 'Backend engineering',
    scope: 'Production',
    tone: 'var(--tone-cyan)',
    anchors: 2,
    items: ['C#', '.NET', 'ASP.NET Core', 'REST APIs', 'Entity Framework Core', 'SQL Server', 'MySQL', 'Elasticsearch'],
  },
  {
    id: 'distributed',
    title: 'Distributed systems',
    scope: 'Projects',
    tone: 'var(--tone-violet)',
    anchors: 1,
    items: ['Kafka', 'Redpanda', 'PostgreSQL', 'Docker', 'Kubernetes', 'OpenTelemetry'],
  },
  {
    id: 'ai',
    title: 'AI engineering',
    scope: 'Work + projects',
    tone: 'var(--tone-green)',
    anchors: 1,
    items: ['OpenAI API', 'Python', 'FastAPI', 'LangChain', 'LangGraph', 'pgvector', 'Ollama'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    scope: 'Work + projects',
    tone: 'var(--tone-amber)',
    anchors: 1,
    items: ['Angular', 'React', 'TypeScript', 'HTML5 / CSS3'],
  },
  {
    id: 'platform',
    title: 'Platform',
    scope: 'Work + projects',
    tone: 'var(--tone-rose)',
    anchors: 1,
    items: ['Azure', 'GitHub Actions', 'Azure DevOps', 'Azure Blob Storage', 'Git', 'JMeter', 'Prometheus', 'Grafana'],
  },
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
    "I'm looking for backend or full-stack software engineering roles in Ireland or remote, where I can bring my .NET experience and keep growing in cloud and AI. I'd love to talk about any of the work above.",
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
