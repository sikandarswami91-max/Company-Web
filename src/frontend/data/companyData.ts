export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: 'Engineering' | 'Cloud & Data' | 'Design & AI';
  summary: string;
  outcome: string;
  deliverables: string[];
  featured?: boolean;
  iconName: 'Code2' | 'Cloud' | 'Smartphone' | 'Layers' | 'BrainCircuit' | 'ShieldCheck';
}

export interface WhyChooseItem {
  id: string;
  index: string;
  title: string;
  description: string;
  metric: string;
  iconName: 'CheckCircle2' | 'Zap' | 'Lock' | 'Users';
}

export interface ExpertiseDomain {
  id: string;
  label: string;
  headline: string;
  description: string;
  benchmark: string;
  capabilities: {
    name: string;
    detail: string;
  }[];
  stack: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: 'FinTech' | 'AgriTech & Supply' | 'Healthcare' | 'Enterprise SaaS';
  year: string;
  image?: string;
  imageAlt: string;
  headlineMetric: string;
  secondaryMetric: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  touchpoint: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
  progressPercent: number;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  outcome: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  country: string;
  address: string;
  phone: string;
  timezone: string;
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    index: '01.',
    title: 'Enterprise Web & SaaS Engineering',
    category: 'Engineering',
    summary:
      'Resilient multi-tenant web applications, customer portals, and internal operations platforms built with modern TypeScript, React, and distributed backends.',
    outcome: 'Sub-200ms core workflows and 99.98% production availability.',
    deliverables: ['System Architecture', 'Multi-Tenant Portals', 'API Modernization'],
    featured: true,
    iconName: 'Code2',
  },
  {
    id: 'cloud-devops',
    index: '02.',
    title: 'Cloud Infrastructure & DevOps',
    category: 'Cloud & Data',
    summary:
      'Zero-downtime cloud migrations, automated Kubernetes pipelines, and FinOps cost optimization across AWS, Azure, and Google Cloud.',
    outcome: 'Average 34% reduction in monthly cloud infrastructure spend.',
    deliverables: ['CI/CD Automation', 'Kubernetes Clusters', 'Infrastructure as Code'],
    iconName: 'Cloud',
  },
  {
    id: 'mobile-platforms',
    index: '03.',
    title: 'Mobile & Field Applications',
    category: 'Engineering',
    summary:
      'Offline-first iOS, Android, and cross-platform mobile apps engineered for high-volume consumer commerce and distributed field teams.',
    outcome: '4.8+ app store satisfaction with offline sync resilience.',
    deliverables: ['Cross-Platform Apps', 'Offline Sync Engine', 'Biometric Auth'],
    iconName: 'Smartphone',
  },
  {
    id: 'product-ux',
    index: '04.',
    title: 'Product Strategy & UX Systems',
    category: 'Design & AI',
    summary:
      'Research-backed UX architecture, interactive prototypes, and unified component design systems that accelerate engineering velocity.',
    outcome: '2.4x faster feature rollout across multi-product teams.',
    deliverables: ['UX Discovery', 'Design Systems', 'WCAG Accessibility'],
    iconName: 'Layers',
  },
  {
    id: 'data-ai',
    index: '05.',
    title: 'Data Pipelines & Applied Intelligence',
    category: 'Design & AI',
    summary:
      'Real-time analytics warehouses, automated document workflows, and domain-tuned predictive models built on governed enterprise data.',
    outcome: 'Eliminates manual reporting cycles across finance and operations.',
    deliverables: ['Data Warehousing', 'Workflow Automation', 'Executive BI'],
    featured: true,
    iconName: 'BrainCircuit',
  },
  {
    id: 'qa-security',
    index: '06.',
    title: 'QA Automation & Security Hardening',
    category: 'Cloud & Data',
    summary:
      'End-to-end automated regression suites, load testing, and SOC 2 / ISO 27001 readiness audits embedded directly into your release cycle.',
    outcome: 'Zero critical release regressions across bi-weekly deployments.',
    deliverables: ['Automated E2E Suites', 'Load Benchmarking', 'Compliance Readiness'],
    iconName: 'ShieldCheck',
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'dedicated-pods',
    index: '01.',
    title: 'Senior Dedicated Engineering Pods',
    description:
      'Every engagement pairs principal architects, full-stack engineers, and product designers who stay on your codebase from architecture through scale.',
    metric: '92% senior & lead engineer ratio',
    iconName: 'Users',
  },
  {
    id: 'sprint-transparency',
    index: '02.',
    title: 'Predictable Two-Week Delivery',
    description:
      'Live staging builds, documented acceptance criteria, and weekly executive demos ensure stakeholders see working software every sprint.',
    metric: '98.4% on-time milestone completion',
    iconName: 'Zap',
  },
  {
    id: 'security-first',
    index: '03.',
    title: 'Compliance-Ready by Architecture',
    description:
      'Role-based access controls, encrypted data pipelines, and automated vulnerability scanning are built into sprint zero, never bolted on later.',
    metric: 'ISO 27001 & SOC 2 aligned workflows',
    iconName: 'Lock',
  },
  {
    id: 'ip-ownership',
    index: '04.',
    title: 'Full Source & Documentation Ownership',
    description:
      'You retain 100% intellectual property, clean repository history, Terraform modules, and onboarding playbooks for seamless internal handoff.',
    metric: 'Zero vendor lock-in guarantee',
    iconName: 'CheckCircle2',
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'cloud-devops',
    label: 'Cloud & DevOps',
    headline: 'High-availability cloud platforms built for predictable scale.',
    description:
      'We architect fault-tolerant distributed backends with automated deployment pipelines, observability dashboards, and strict cost governance.',
    benchmark: '99.98% uptime SLA across 40+ managed production clusters',
    capabilities: [
      {
        name: 'Multi-Region Cloud Architecture',
        detail: 'Active-active failover, zero-downtime database migrations, and automated disaster recovery.',
      },
      {
        name: 'Container Orchestration & GitOps',
        detail: 'Production Kubernetes deployments with canary rollouts and automated rollback gates.',
      },
      {
        name: 'Cloud FinOps & Telemetry',
        detail: 'Right-sized compute autoscaling, query tuning, and unified OpenTelemetry tracing.',
      },
      {
        name: 'Zero-Trust Perimeter Security',
        detail: 'IAM least-privilege policies, secret rotation, and automated SAST/DAST release checks.',
      },
    ],
    stack: ['AWS', 'Google Cloud', 'Kubernetes', 'Terraform', 'Docker', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'fullstack-web',
    label: 'Full-Stack Web',
    headline: 'Fast, accessible enterprise web applications users actually enjoy.',
    description:
      'From customer-facing SaaS suites to mission-critical operational workbenches, our interfaces balance dense data clarity with sub-second responsiveness.',
    benchmark: '98+ Lighthouse performance scores across production portals',
    capabilities: [
      {
        name: 'Composable Design Systems',
        detail: 'Accessible React and TypeScript component libraries with strict visual token governance.',
      },
      {
        name: 'High-Throughput API Gateways',
        detail: 'Type-safe REST and GraphQL services engineered to handle peak concurrent enterprise loads.',
      },
      {
        name: 'Real-Time Collaborative Views',
        detail: 'WebSocket event streams, optimistic UI state, and conflict-free live dashboards.',
      },
      {
        name: 'Legacy Monolith Modernization',
        detail: 'Incremental strangler-fig migrations that modernize old ERPs without halting operations.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Next.js', 'Node.js', 'Go', 'GraphQL', 'Tailwind CSS'],
  },
  {
    id: 'mobile-engineering',
    label: 'Mobile Platforms',
    headline: 'Field-ready mobile apps engineered for low-connectivity environments.',
    description:
      'Built for logistics teams, rural commerce networks, and consumer fintech—combining native hardware speed with dependable offline synchronization.',
    benchmark: '4.8★ average rating across 1.2M+ active monthly mobile users',
    capabilities: [
      {
        name: 'Offline-First Local Storage',
        detail: 'Encrypted local databases with deterministic background conflict resolution on reconnect.',
      },
      {
        name: 'Cross-Platform Code Sharing',
        detail: 'Shared business logic across iOS and Android without compromising native gesture fluidity.',
      },
      {
        name: 'Hardware & Peripheral Integrations',
        detail: 'Bluetooth thermal printing, barcode/QR scanning, and precision GPS geofencing.',
      },
      {
        name: 'Biometric & Passkey Security',
        detail: 'Hardware-backed authentication and encrypted session vaults for regulated workflows.',
      },
    ],
    stack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'SQLite', 'Firebase', 'GraphQL'],
  },
  {
    id: 'data-ai',
    label: 'Data & Applied AI',
    headline: 'Governed data pipelines and practical automation with measurable ROI.',
    description:
      'We turn fragmented spreadsheets and operational logs into real-time executive intelligence, automated triage, and reliable forecasting models.',
    benchmark: '18 hrs/week saved per operations team through automated reporting',
    capabilities: [
      {
        name: 'Unified Analytics Warehouses',
        detail: 'Automated ELT ingestion pipelines unifying CRM, billing, and telemetry into one source.',
      },
      {
        name: 'Document & Invoice Intelligence',
        detail: 'Structured extraction and validation workflows reducing manual back-office processing.',
      },
      {
        name: 'Semantic Enterprise Search',
        detail: 'Permission-aware knowledge retrieval across technical manuals, tickets, and policies.',
      },
      {
        name: 'Demand & Inventory Forecasting',
        detail: 'Explainable time-series models integrated directly into procurement dashboards.',
      },
    ],
    stack: ['Python', 'BigQuery', 'Snowflake', 'dbt', 'Apache Kafka', 'Vertex AI', 'PgVector'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'finbridge-treasury',
    title: 'Real-Time Treasury & Reconciliation Suite',
    client: 'FinBridge Capital',
    industry: 'FinTech',
    year: '2026',
    image: '/src/assets/images/portfolio_fintech_platform_1797252485583.jpg',
    imageAlt: 'FinBridge enterprise treasury analytics interface on a silver laptop',
    headlineMetric: '+142% Reconciliation Throughput',
    secondaryMetric: '99.99% Ledger Accuracy',
    summary:
      'Replaced fragmented spreadsheet closing cycles with a unified multi-currency treasury portal processing 480,000 daily transactions.',
    challenge:
      'FinBridge finance teams spent 6 business days every month manually matching settlement files across 14 banking partners.',
    solution:
      'Engineered an event-driven ingestion engine in Go and PostgreSQL paired with an interactive React exception-resolution workbench.',
    impact: [
      'Reduced month-end financial close from 6 days to 9 hours',
      'Automated 94% of cross-border settlement matching rules',
      'Passed independent SOC 2 Type II audit on first assessment',
    ],
  },
  {
    id: 'kisanflow-supply',
    title: 'Connected Agri-Logistics & Cold-Chain Hub',
    client: 'HarvestGrid Cooperative',
    industry: 'AgriTech & Supply',
    year: '2025',
    image: '/src/assets/images/portfolio_agritech_supply_1797252485922.jpg',
    imageAlt: 'Logistics coordinator reviewing live agricultural supply chain map on tablet',
    headlineMetric: '-31% Post-Harvest Spoilage',
    secondaryMetric: '22,000+ Growers Onboarded',
    summary:
      'Built an offline-capable field procurement app and dispatch command center connecting rural collection hubs to regional cold storage.',
    challenge:
      'Collection agents operated in low-bandwidth zones using paper receipts, causing delayed grower payouts and temperature blind spots.',
    solution:
      'Delivered an offline-sync Android field app integrated with IoT cold-chain sensors and instant UPI/bank payout disbursements.',
    impact: [
      'Cut grower settlement turnaround from 9 days to under 4 hours',
      'Tracked 1,400+ daily refrigerated truck dispatches in real time',
      'Supported 6 regional languages for frictionless field adoption',
    ],
  },
  {
    id: 'medisync-diagnostics',
    title: 'Clinical Trial Analytics & Lab Workflow Portal',
    client: 'Veritas BioDiagnostics',
    industry: 'Healthcare',
    year: '2026',
    image: '/src/assets/images/portfolio_healthcare_cloud_1797252487518.jpg',
    imageAlt: 'Clinical research workstation displaying modern diagnostic analytics charts',
    headlineMetric: '3.2x Faster Cohort Screening',
    secondaryMetric: 'HIPAA & ISO 27001 Compliant',
    summary:
      'Unified multi-site laboratory telemetry and patient cohort screening into a high-contrast, audit-logged clinical operations platform.',
    challenge:
      'Research coordinators manually exported CSVs across 18 partner labs, introducing latency and compliance audit risk.',
    solution:
      'Architected an encrypted cloud data lake with automated HL7/FHIR normalization and interactive cohort filtering dashboards.',
    impact: [
      'Consolidated 18 regional lab feeds into one sub-second dashboard',
      'Eliminated 100% of manual CSV spreadsheet transfers',
      'Achieved zero findings during external clinical data audit',
    ],
  },
  {
    id: 'nexaops-saas',
    title: 'Multi-Tenant Workforce & Talent Platform',
    client: 'Northstar Staffing Group',
    industry: 'Enterprise SaaS',
    year: '2025',
    imageAlt: 'Northstar Enterprise SaaS architectural talent matching and analytics blueprint',
    headlineMetric: '+68% Placement Velocity',
    secondaryMetric: '110K+ Monthly Active Profiles',
    summary:
      'Designed and built a high-volume recruitment marketplace and employer ATS with structured skill matching and automated interview scheduling.',
    challenge:
      'Legacy job-board software suffered 6-second search latency and required manual recruiter coordination for every technical screen.',
    solution:
      'Rebuilt the search core on indexed vector + relational queries and launched a streamlined self-serve employer hiring portal.',
    impact: [
      'Dropped candidate search latency from 6.1s to 110ms',
      'Increased qualified employer shortlists by 68% within 2 quarters',
      'Reduced infrastructure hosting cost by 38% via container tuning',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'discovery',
    step: '01',
    title: 'Discovery & Architecture',
    duration: 'Weeks 1–2',
    summary:
      'We audit existing workflows, interview key stakeholders, define measurable business KPIs, and finalize the technical blueprint.',
    deliverables: ['Technical Architecture RFC', 'Prioritized Feature Roadmap', 'Fixed Milestone Plan'],
    touchpoint: 'Architecture Sign-off Workshop',
  },
  {
    id: 'prototyping',
    step: '02',
    title: 'UX Prototyping & Design System',
    duration: 'Weeks 2–4',
    summary:
      'Before writing production backend code, we validate clickable user flows, information hierarchy, and accessible UI tokens with real users.',
    deliverables: ['Interactive Figma Flows', 'Component Token Library', 'Usability Validation'],
    touchpoint: 'Interactive Prototype Review',
  },
  {
    id: 'engineering',
    step: '03',
    title: 'Agile Sprint Engineering',
    duration: 'Sprints 1–N',
    summary:
      'Dedicated pods build frontend, APIs, and cloud infrastructure in transparent two-week increments deployed continuously to live staging.',
    deliverables: ['Production-Grade Codebase', 'Automated Unit & API Tests', 'Live Staging Previews'],
    touchpoint: 'Bi-Weekly Live Sprint Demo',
  },
  {
    id: 'hardening',
    step: '04',
    title: 'QA & Security Hardening',
    duration: 'Pre-Launch',
    summary:
      'Comprehensive cross-browser verification, load stress testing, penetration checks, and WCAG accessibility audits safeguard production readiness.',
    deliverables: ['Automated E2E Regression Suite', 'Performance Benchmark Report', 'Security Audit Checklist'],
    touchpoint: 'Go-Live Readiness Sign-Off',
  },
  {
    id: 'scale',
    step: '05',
    title: 'Launch & Managed Scale',
    duration: 'Ongoing',
    summary:
      'Blue-green production rollout with real-time observability, SLA-backed incident response, and iterative roadmap expansion.',
    deliverables: ['Zero-Downtime Cutover', '24/7 Telemetry Alerts', 'Team Handover & Training'],
    touchpoint: 'Quarterly Growth & FinOps Review',
  },
];

export const ACHIEVEMENT_STATS: StatItem[] = [
  {
    id: 'launches',
    value: 180,
    suffix: '+',
    label: 'Enterprise Platforms Launched',
    context: 'Delivered across 14 countries since 2018',
    progressPercent: 92,
  },
  {
    id: 'on-time',
    value: 98,
    suffix: '.4%',
    label: 'On-Time Sprint Delivery',
    context: 'Tracked across 420+ bi-weekly client milestones',
    progressPercent: 98,
  },
  {
    id: 'engineers',
    value: 65,
    suffix: '+',
    label: 'Full-Time Specialists',
    context: 'Architects, full-stack engineers, QA & UX leads',
    progressPercent: 86,
  },
  {
    id: 'retention',
    value: 94,
    suffix: '%',
    label: 'Multi-Year Client Retention',
    context: 'Clients extending partnerships beyond initial launch',
    progressPercent: 94,
  },
];

export const ABOUT_COUNTERS = [
  { id: 'years', value: 8, suffix: '+', label: 'Years in Production' },
  { id: 'hubs', value: 3, suffix: '', label: 'Global Delivery Hubs' },
  { id: 'specialists', value: 65, suffix: '+', label: 'Engineering Specialists' },
];

export const CLIENT_PARTNERS = [
  'FinBridge Capital',
  'HarvestGrid Cooperative',
  'Veritas BioDiagnostics',
  'Northstar Staffing',
  'Meridian Freight',
  'ClearLedger Systems',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'priya-nair',
    quote:
      'Before partnering with Bluecrest, our month-end reconciliation took six days of manual spreadsheet work. Their engineering pod architected a real-time Go and React treasury hub that cut closing time to nine hours and sailed through our SOC 2 audit.',
    name: 'Priya Nair',
    role: 'VP of Financial Operations',
    organization: 'FinBridge Capital',
    outcome: '6 days → 9 hours monthly close',
    initials: 'PN',
  },
  {
    id: 'david-kessler',
    quote:
      'Most agencies hand over slides and disappear after launch. Bluecrest embedded directly with our clinical lab leads, unified 18 regional data feeds, and trained our internal engineers during handoff so we owned every line of code.',
    name: 'Dr. David Kessler',
    role: 'Chief Digital Officer',
    organization: 'Veritas BioDiagnostics',
    outcome: '3.2x faster clinical cohort screening',
    initials: 'DK',
  },
  {
    id: 'arjun-deshmukh',
    quote:
      'Our field agents needed an app that worked reliably in zero-signal rural hubs. Bluecrest built an offline-first mobile platform that onboarded 22,000 growers and cut spoilage by 31% in the very first harvest season.',
    name: 'Arjun Deshmukh',
    role: 'Director of Supply Operations',
    organization: 'HarvestGrid Cooperative',
    outcome: '-31% post-harvest spoilage in 6 months',
    initials: 'AD',
  },
  {
    id: 'claire-bennett',
    quote:
      'Replacing a ten-year-old recruitment portal without disrupting live employer traffic felt risky. Bluecrest executed a phased rollout that cut search latency from 6 seconds to 110ms and lifted placement velocity by 68%.',
    name: 'Claire Bennett',
    role: 'Head of Product Engineering',
    organization: 'Northstar Staffing Group',
    outcome: '+68% employer placement velocity',
    initials: 'CB',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How quickly can a dedicated Bluecrest engineering team start?',
    answer:
      'For scoped discovery sprints, we kick off within 5 business days. Full product engineering pods (typically 1 technical lead, 2–3 senior engineers, and 1 UX designer) assemble and begin Sprint 1 within 2 weeks of contract alignment.',
  },
  {
    id: 'faq-2',
    question: 'Who owns the source code, cloud infrastructure, and intellectual property?',
    answer:
      'You retain 100% ownership of all source code, design tokens, Infrastructure-as-Code modules, and documentation from day one. All repositories are hosted inside your organization’s GitHub or GitLab workspace.',
  },
  {
    id: 'faq-3',
    question: 'Do you work on fixed-scope projects or ongoing dedicated retainers?',
    answer:
      'We offer both models depending on product maturity. Fixed-milestone engagements work best for clearly bounded MVPs, cloud migrations, or UI redesigns, while dedicated sprint pods suit evolving SaaS platforms and long-term roadmaps.',
  },
  {
    id: 'faq-4',
    question: 'How do you handle security, compliance, and regulated industry data?',
    answer:
      'Our engineering standards follow OWASP Top 10, ISO 27001, SOC 2, and HIPAA architectural guidelines. We enforce least-privilege IAM, automated dependency scanning, encrypted secrets management, and zero-production-data staging policies.',
  },
  {
    id: 'faq-5',
    question: 'Can your team modernize an existing legacy system without halting operations?',
    answer:
      'Yes. We use incremental strangler-fig migration patterns—standing up modern APIs and UI modules alongside your legacy ERP or database, migrating traffic module by module with zero operational downtime.',
  },
  {
    id: 'faq-6',
    question: 'What post-launch support and SLA options are available?',
    answer:
      'Every launch includes a 30-day hypercare warranty window. Afterward, clients can choose a flexible SLA maintenance tier covering 24/7 uptime monitoring, security patching, cloud FinOps reviews, and reserved enhancement hours.',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    country: 'India — Engineering Hub',
    address: 'Level 9, Prestige Meridian II, MG Road, Bengaluru 560001',
    phone: '+91 80 4128 9400',
    timezone: 'IST (UTC+5:30)',
  },
  {
    id: 'austin',
    city: 'Austin',
    country: 'United States — Americas HQ',
    address: '401 Congress Ave, Suite 1540, Austin, TX 78701',
    phone: '+1 (512) 555-0194',
    timezone: 'CST (UTC-6:00)',
  },
  {
    id: 'london',
    city: 'London',
    country: 'United Kingdom — EMEA Desk',
    address: '30 St Mary Axe, Level 14, London EC3A 8EP',
    phone: '+44 20 7946 0821',
    timezone: 'GMT (UTC+0:00)',
  },
];
