// Every word on the site lives here, so copy edits never touch layout code.

export const person = {
  name: 'Asjad Raza',
  title: 'Full Stack AI Engineer · LLM, Vision & Agentic Systems',
  location: 'Hyderabad, India',
  email: 'asjadraza66@gmail.com',
  linkedin: 'https://www.linkedin.com/in/asjad-raza',
  linkedinLabel: 'linkedin.com/in/asjad-raza',
  status: 'Open to roles · India, Australia, New Zealand & Europe',
  tagline: 'I build AI systems that ship, from local vision models to enterprise agent pipelines.',
  roles: ['agentic AI pipelines', 'vision-language models', 'document intelligence', 'full stack products'],
  // Put the résumé at public/Asjad-Raza-CV.pdf — the Download CV button appears only when that file exists.
  cvFile: 'Asjad-Raza-CV.pdf',
};

export const seo = {
  title: 'Asjad Raza | Full Stack AI Engineer · LLM, Vision & Agentic Systems',
  description:
    'Full Stack AI Engineer with 3+ years building LLM, vision-language, and agentic AI systems for enterprise clients in banking and insurance. Open to roles in India, Australia, New Zealand and Europe.',
};

export const proof = [
  { value: 98, decimals: 1, suffix: '%', key: 'Accuracy', label: 'document fraud detection', level: 0.98 },
  { value: 4, decimals: 0, suffix: '+', key: 'Client AI', label: 'solutions delivered', level: 0.8 },
  { value: 500, decimals: 0, suffix: '+', key: 'Vulns', label: 'cleared in one week', level: 0.9 },
  { value: 3, decimals: 0, suffix: '+', key: 'Years', label: 'building software', level: 0.6 },
];

export const aboutShort =
  "I'm a Full Stack AI Engineer based in Hyderabad, India, with 3+ years of experience building LLM, vision-language, and agentic systems. I started as a full stack engineer, and that foundation shapes how I work today: I don't stop at a model that works in a notebook. I build the API, the pipeline, the security, and the interface around it, so the AI actually ships.";

export const aboutLong = [
  "I'm a Software Engineer focused on AI at Quadrant Technologies in Hyderabad, where I design and deliver AI solutions for enterprise clients across banking, insurance, and software.",
  "My work sits where AI meets real business processes. I've built a fully local vision-language pipeline that detects document fraud with 98% accuracy, a multi-stage agent pipeline that automates commercial insurance underwriting, and several client solutions that let businesses choose between local and cloud models based on cost, latency, and scale. I'm currently on an engagement with a Fortune 500 US bank, building a Python-based automated testing framework for their production microservices using AI-assisted development.",
  "I started in full stack engineering, and I still work across the whole stack. I owned a client-facing NestJS backend with 100+ APIs, cleared 500+ security vulnerabilities in a single week, and have mentored 20+ engineers along the way. On my own, I built and launched Mihwar, a multi-tenant SaaS platform that runs day-to-day operations for shops, restaurants, schools, and NGOs. Five organisations use it today.",
  "I'm an Anthropic Claude Certified Architect, and I've received the Rising Star Award and Quadrant's Young Talent Award. I'm open to Full Stack AI Engineer roles in India, Australia, New Zealand and across Europe.",
];

export const capabilities = [
  {
    icon: 'agents',
    title: 'Agentic AI Systems',
    short: 'Agentic systems',
    text: 'Multi-step agent pipelines that automate real business workflows, from document intake to final report.',
    tools: ['Claude API', 'Claude Agent SDK', 'MCP servers', 'Prompt engineering'],
  },
  {
    icon: 'vision',
    title: 'Document Intelligence & Vision',
    short: 'Document AI',
    text: "Vision-language and OCR pipelines that read invoices, receipts, and forms, extract structured data, and flag what doesn't match.",
    tools: ['Vision-language models', 'OCR', 'Structured extraction', 'Python', 'FastAPI'],
  },
  {
    icon: 'deploy',
    title: 'Local & Cloud Model Deployment',
    short: 'Local + cloud',
    text: 'AI that runs where the data has to stay. On-premise models for privacy-sensitive work, cloud options when cost, latency, and scale call for them.',
    tools: ['Local model hosting', 'Cloud deployment', 'Cost & latency trade-offs'],
  },
  {
    icon: 'stack',
    title: 'Full Stack Production Engineering',
    short: 'Full stack',
    text: 'The APIs, backends, interfaces, and security that turn an AI feature into a product people can use.',
    tools: ['Node.js', 'NestJS', 'React', 'Next.js', 'PostgreSQL', 'MongoDB', 'AWS', 'GCP'],
  },
];

export type Project = {
  slug: string;
  code: string;
  client: string;
  status: string;
  kicker: string;
  title: string;
  oneLiner: string;
  metric: { value: string; label: string };
  stack: string[];
  problem: string;
  built: string;
  result: string;
};

export const featured: Project[] = [
  {
    slug: 'fraud-detection',
    code: 'EXP-01',
    client: 'Software-industry client',
    status: 'Delivered',
    kicker: 'Document AI · Computer Vision',
    title: 'AI Document Fraud Detection',
    oneLiner:
      'A fully local vision-language system that checks receipts and invoices against what users claimed, with 98% accuracy.',
    metric: { value: '98%', label: 'verification accuracy' },
    stack: ['Qwen2.5-VL', 'Python', 'FastAPI', 'On-premise inference'],
    problem:
      'A software-industry client was manually checking every receipt users uploaded against the values those users typed in. It was slow, error-prone, and easy to game.',
    built:
      'A Python and FastAPI service running a vision-language model entirely on local hardware. It reads each uploaded receipt or invoice, extracts the key values, compares them with what the user entered, and flags any mismatch for review.',
    result:
      '98% verification accuracy, replacing manual receipt checks. Because inference runs on-premise, sensitive financial documents never leave the client’s systems.',
  },
  {
    slug: 'underwriting-agents',
    code: 'EXP-02',
    client: 'Canadian insurer',
    status: 'Delivered · client opened further talks',
    kicker: 'Agentic AI · Insurance',
    title: 'Agent-Based Underwriting Assistant',
    oneLiner:
      'A 6-stage agent pipeline that automates commercial insurance underwriting, from submission intake to final report.',
    metric: { value: '6', label: 'agent stages, intake to report' },
    stack: ['Claude API', 'Node.js', 'Guidewire PolicyCenter', 'Genesys Cloud CX'],
    problem:
      'For a Canadian insurer, every commercial submission meant manual work: reading documents, checking compliance, comparing against similar risks, and writing up recommendations.',
    built:
      'A multi-step agent pipeline on the Claude API covering document extraction, compliance analysis, peer matching, market intelligence, coverage suggestions, and automated report generation. I also designed the integration architecture with Guidewire PolicyCenter (the system of record) and Genesys Cloud CX, and scoped a Claude-powered voice agent for inbound calls.',
    result:
      'The client praised the pipeline and opened discussions on further work together.',
  },
  {
    slug: 'mihwar',
    code: 'EXP-03',
    client: 'Own product',
    status: 'Live · 5 organisations',
    kicker: 'SaaS Product · Built solo',
    title: 'Mihwar: Business Operations Platform',
    oneLiner:
      'One app for shops, restaurants, schools, and NGOs to run billing, stock, fees, donations, staff, and accounts. Designed and built solo.',
    metric: { value: '5', label: 'organisations live, 3 paying' },
    stack: ['NestJS', 'React', 'TypeScript', 'PostgreSQL', 'GCP'],
    problem:
      'Small businesses, schools, and NGOs juggle separate tools for billing, stock, fees, donations, payroll, and accounts, and the numbers never agree.',
    built:
      'A multi-tenant SaaS platform where every organisation gets its own isolated workspace at its own subdomain. It covers retail and restaurant point of sale, made-to-order work, school fees, donations, staff and payroll, and double-entry accounts with GST reporting. It works on a phone, and a public API powers live online stores.',
    result:
      'Live at mihwar.cloud with five organisations: three paying businesses (a restaurant, a retailer, and an online seller) and two NGOs.',
  },
];

export const moreWork = [
  {
    kind: 'Engagement',
    state: 'ongoing',
    title: 'AI test automation for banking microservices',
    text: 'A Python-based automated testing framework for a Fortune 500 US bank’s production microservices, built with AI-assisted development. Ongoing since October 2026.',
    tags: ['Python', 'AI-assisted development', 'Microservices'],
  },
  {
    kind: 'Client',
    state: 'delivered',
    title: 'Voice-to-book writing assistant',
    text: 'For an aspiring author who could talk through a story for hours but found writing it down a chore. The author just talks; the system transcribes it and shapes the spoken material into structured, readable chapters.',
    tags: ['Speech-to-text', 'LLM', 'Long-form generation'],
  },
  {
    kind: 'Client',
    state: 'delivered',
    title: 'Automated agentic development',
    // TODO(asjad): confirm this description.
    text: 'Agent workflows that take a development task from brief to working code, with the agent planning, writing, and checking its own changes.',
    tags: ['Claude Agent SDK', 'MCP', 'Code generation'],
  },
  {
    kind: 'Enterprise',
    state: 'delivered',
    title: 'Enterprise backend & security hardening',
    text: 'Sole owner of a client-facing NestJS backend: refactored the legacy codebase, shipped 100+ REST APIs across 6+ modules, and cleared 500+ GitHub Advanced Security alerts in one week by replacing 30+ vulnerable packages.',
    tags: ['NestJS', 'TypeScript', 'AWS CloudWatch', 'GitHub Advanced Security'],
  },
];

export const experience = [
  {
    version: 'v3.1',
    when: 'Oct 2026 – Present',
    role: 'Client engagement: Fortune 500 US bank',
    org: 'via Quadrant Technologies',
    points: [
      'Building a Python-based automated testing framework for production microservices using AI-assisted development.',
    ],
  },
  {
    version: 'v3.0',
    when: 'Jan 2024 – Present',
    role: 'Software Engineer, AI & Full Stack',
    org: 'Quadrant Technologies, Hyderabad',
    points: [
      'Delivered 4+ client AI solutions on local and cloud models across insurance and software clients, contributing to contract retention.',
      'Built a local vision-language document fraud detection system with 98% accuracy.',
      'Engineered agentic pipelines on the Claude API with MCP integrations for document understanding and automated reporting.',
      'Authored the backend architecture for the company’s largest product.',
      'Shipped 100+ REST APIs and cleared 500+ security vulnerabilities in one week.',
      'Mentored 20+ engineers; received the Young Talent Award.',
    ],
  },
  {
    version: 'v2.0',
    when: 'Nov 2023 – Jan 2024',
    role: 'Software Engineer',
    org: '11 Solutions Pvt. Ltd., Hyderabad',
    points: [
      'Developed the company website in React and a client donation app with payment gateway integration on ASP.NET Core.',
    ],
  },
  {
    version: 'v1.0',
    when: '2023',
    role: 'B.Tech, Computer Science & Engineering',
    org: 'Osmania University, Hyderabad',
    points: [],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'AI / ML',
    items: ['LLM integration', 'Agentic workflows', 'Prompt engineering', 'Vision-language models', 'OCR', 'Document understanding', 'Structured data extraction', 'MCP servers', 'Local model deployment'],
  },
  {
    group: 'AI platforms & tools',
    items: ['Anthropic Claude API', 'Claude Agent SDK', 'OpenAI API', 'Claude Code', 'Cursor', 'GitHub Copilot', 'Gemini CLI'],
  },
  {
    group: 'Models',
    items: ['Qwen2.5-VL', 'Donut (CORD-v2)', 'Claude'],
  },
  {
    group: 'Backend',
    items: ['Python', 'FastAPI', 'Node.js', 'NestJS', 'Express.js', 'REST APIs', 'GraphQL', 'Microservices', 'ASP.NET Core'],
  },
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'CosmosDB', 'TypeORM', 'Schema design', 'Query optimisation'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS (S3, CloudWatch, Secrets Manager)', 'GCP', 'Azure', 'Docker', 'CI/CD', 'GitHub Actions'],
  },
  {
    group: 'Security',
    items: ['JWT', 'RBAC', 'OWASP Top 10', 'GitHub Advanced Security', 'Rate limiting', 'Dependency auditing'],
  },
];

export const credentials = [
  {
    kind: 'Certification',
    title: 'Anthropic Claude Certified Architect – Foundations',
    detail: 'CCA-F · Claude API, Claude Code, Agent SDK, and MCP',
  },
  {
    kind: 'Award',
    title: 'Rising Star Award',
    detail: '',
  },
  {
    kind: 'Award',
    title: 'Young Talent Award',
    detail: 'Quadrant Technologies · outstanding technical contributions and client impact',
  },
  { kind: 'Certification', title: 'Complete React Developer', detail: 'Certified' },
  {
    kind: 'Education',
    title: 'B.Tech, Computer Science & Engineering',
    detail: 'Osmania University, Hyderabad · 2023',
  },
];

export const pipelineStages = [
  { n: 1, title: 'Document extraction', text: 'Reads the submission pack: applications, loss runs, schedules.' },
  { n: 2, title: 'Compliance analysis', text: 'Checks the risk against underwriting rules and appetite.' },
  { n: 3, title: 'Peer matching', text: 'Finds comparable risks to anchor the assessment.' },
  { n: 4, title: 'Market intelligence', text: 'Adds market and industry context to the risk.' },
  { n: 5, title: 'Coverage suggestions', text: 'Proposes coverages and limits that fit the risk.' },
  { n: 6, title: 'Report generation', text: 'Writes the underwriter-ready report with its reasoning.' },
];

export const mihwarModules = [
  { title: 'Retail & POS', text: 'GST billing, barcodes, returns, batches and expiry, stock takes, loyalty, quotes.' },
  { title: 'Restaurant', text: 'Tables, kitchen tickets, multiple counters, kitchen printing, food costing.' },
  { title: 'Made to order', text: 'Orders for boutiques and tailors, staged work, time and cost tracking.' },
  { title: 'Service billing', text: 'Invoices, receipts against each invoice, overdue tracking, email delivery.' },
  { title: 'School', text: 'Admissions, fee cycles, attendance, teacher availability.' },
  { title: 'Donations', text: 'UPI/QR and Cashfree collections with receipts for donors.' },
  { title: 'Staff & payroll', text: 'Staff records and pay runs that post straight into the books.' },
  { title: 'Accounts', text: 'Double-entry ledger, GST returns, e-invoice data, Tally export.' },
  { title: 'Sell online', text: 'A public API with signed webhooks that powers live online stores.' },
];

export const contact = {
  heading: "Let's build something that ships.",
  line: "I'm open to Full Stack AI Engineer, AI Engineer and LLM Engineer roles in India, Australia, New Zealand and Europe, and to conversations about AI solutions for your business.",
  nz: "Open to relocating to Australia, New Zealand or anywhere in Europe. For roles outside India I'll need an employer-sponsored work visa; for New Zealand that's an Accredited Employer Work Visa, and I'll prepare and fund my own application on receiving an offer.",
};
