export interface CustomRoleProfile {
  searchSubtitle: string;
  seoTitleSuffix: string;
  metaDescription: string;
  overview: string;
  responsibilities: [string, string, string, string];
  qualifications: [string, string, string];
  deliverables: [string, string, string, string];
  success: string;
}

export const ROLE_PROFILES_PART_1: Record<string, CustomRoleProfile> = {
  // 1. Executive & Leadership Positions (8)
  'Chief Technology Officer (CTO)': {
    searchSubtitle: 'Enterprise Architecture, Engineering Org Scaling & Cloud Security Governance',
    seoTitleSuffix: 'Enterprise Architecture & Cloud',
    metaDescription:
      'Remote Chief Technology Officer (CTO) ($125k–$285k/yr) leading global engineering orgs, cloud architecture, DevSecOps and R&D strategy. Apply directly.',
    overview:
      'As Chief Technology Officer (CTO) at Zenith Global Innovation, you set the technical vision, multi-year architecture roadmap, and engineering operating standards for distributed global delivery. You partner directly with executive leadership and enterprise clients to align platform scalability, AI/data readiness, and cybersecurity resilience with commercial growth.\n\nThis executive mandate requires hands-on architectural judgment alongside organizational leadership across remote engineering, SRE, and product teams spanning North America, Europe, and Asia-Pacific. You will oversee cloud economics, technical due diligence, vendor governance, and reliable release velocity across mission-critical systems.',
    responsibilities: [
      'Author the multi-year technology and platform architecture roadmap spanning cloud infrastructure, API ecosystems, data pipelines, and Zero-Trust security controls.',
      'Lead, mentor, and scale distributed engineering VPs, architects, and DevOps leaders across time zones using clear engineering KPIs (DORA metrics, uptime SLAs, and delivery predictability).',
      'Direct build-vs-buy evaluations, enterprise vendor contracts, cloud FinOps optimization, and technical risk audits across multi-region deployments.',
      'Partner with C-suite stakeholders and enterprise client boards to translate technical capability into defensible market differentiation and compliant product launches.',
    ],
    qualifications: [
      '10+ years in progressive software engineering and technical leadership, including senior executive accountability (CTO, VP Engineering, or Chief Architect).',
      'Deep fluency across cloud-native architectures (AWS/GCP/Azure), distributed systems, SOC 2 / ISO 27001 security posture, and modern CI/CD governance.',
      'Executive communication mastery capable of aligning engineering roadmaps with board-level P&L, compliance, and customer retention goals.',
    ],
    deliverables: ['Multi-Year Tech Roadmap', 'DORA & SLA Governance', 'Cloud FinOps & Security', 'Executive Board Advisory'],
    success:
      'Success in your first 12 months means establishing resilient 99.95%+ platform reliability, accelerating cross-team engineering throughput, and institutionalizing secure architectural standards across every global engagement.',
  },
  'Chief Marketing Officer (CMO)': {
    searchSubtitle: 'Global Demand Generation, Brand Architecture & Multi-Region Revenue Marketing',
    seoTitleSuffix: 'Global Brand & Demand Gen',
    metaDescription:
      'Remote Chief Marketing Officer (CMO) ($125k–$285k/yr) driving global demand generation, B2B brand positioning, pipeline attribution and growth.',
    overview:
      'As Chief Marketing Officer (CMO), you architect Zenith Global Innovation’s global brand equity, full-funnel demand generation engine, and commercial market positioning across North America, EMEA, and APAC. You own pipeline velocity, CAC/LTV efficiency, and executive communications that differentiate enterprise talent and digital solutions worldwide.\n\nWorking closely with revenue leadership and creative directors across remote hubs, you unite product marketing, paid acquisition, organic search, and partner co-marketing into a disciplined, attribution-driven growth organization.',
    responsibilities: [
      'Build and oversee annual global marketing budgets, regional campaign mixes, and multi-touch attribution models tied directly to qualified pipeline and closed revenue.',
      'Refine enterprise brand positioning, messaging matrices, category narratives, and executive thought leadership across digital and partner channels.',
      'Lead distributed directors across performance marketing, brand/creative, SEO/content, and lifecycle automation to hit quarterly MQL/SQL conversion targets.',
      'Collaborate closely with Sales and Business Development leadership on ABM plays, enterprise pitch collateral, and international market entry campaigns.',
    ],
    qualifications: [
      '10+ years of senior B2B or international enterprise marketing experience, with proven ownership of multi-million-dollar demand generation budgets.',
      'Track record scaling organic acquisition, account-based marketing (ABM), CRM/MAP attribution (HubSpot/Marketo/Salesforce), and global brand launches.',
      'Strong analytical command of unit economics (CAC payback, pipeline velocity, channel ROI) combined with high-craft editorial and brand judgment.',
    ],
    deliverables: ['Full-Funnel Pipeline Growth', 'ABM & Enterprise Positioning', 'Multi-Touch Attribution', 'Global Brand Governance'],
    success:
      'Success means establishing repeatable, capital-efficient pipeline growth, lifting brand search demand across target regions, and aligning marketing and sales around shared revenue accountability.',
  },
  'Chief Operations Officer (COO)': {
    searchSubtitle: 'Global Service Delivery, Distributed Workforce Operations & P&L Execution',
    seoTitleSuffix: 'Global Ops & P&L Execution',
    metaDescription:
      'Remote Chief Operations Officer (COO) ($125k–$285k/yr) overseeing international service delivery, cross-functional SOPs, margin efficiency and scale.',
    overview:
      'As Chief Operations Officer (COO), you serve as the operational backbone translating Zenith Global Innovation’s corporate strategy into repeatable global execution. You govern multi-timezone service delivery, resource utilization, cross-department workflows, and operational margin across client engagements.\n\nYou will align Operations, HR, Finance, and Client Delivery leadership around transparent SLAs, scalable SOPs, and risk controls—ensuring high-volume remote teams operate smoothly without bureaucratic friction.',
    responsibilities: [
      'Establish company-wide OKRs, quarterly operating cadences, Capacity/Utilization dashboards, and margin accountability across global delivery units.',
      'Standardize end-to-end onboarding, quality assurance, SLA compliance, and escalation protocols across New York, London, Singapore, and Toronto operations.',
      'Partner with Finance and HR leadership on workforce planning, vendor procurement, cross-border compliance, and unit-cost optimization.',
      'Identify operational bottlenecks early and lead cross-functional process automation initiatives that elevate client retention and internal velocity.',
    ],
    qualifications: [
      '10+ years leading complex multi-region operations, global staffing, B2B professional services, or high-growth distributed enterprises.',
      'Proven mastery of P&L management, operational analytics, SLA governance, and change execution across remote matrixed teams.',
      'Decisive executive leadership grounded in clarity, measurable accountability, and collaborative stakeholder trust.',
    ],
    deliverables: ['Global OKR Cadence', 'Margin & Utilization KPIs', 'Cross-Region SLA SOPs', 'Operational Automation'],
    success:
      'Success looks like measurable SLA attainment above 98%, healthier operating margins through streamlined workflows, and seamless operational coordination across all global hubs.',
  },
  'Director of Digital Transformation': {
    searchSubtitle: 'Enterprise Modernization, Workflow Automation & Cloud Operating Models',
    seoTitleSuffix: 'Enterprise Modernization',
    metaDescription:
      'Remote Director of Digital Transformation ($125k–$285k/yr) leading cloud modernization, workflow automation, ERP/CRM integration and change execution.',
    overview:
      'The Director of Digital Transformation leads end-to-end modernization programs that replace legacy manual workflows with integrated cloud, data, and automation platforms. You partner with client executives and internal technical architects to design practical roadmaps that deliver measurable ROI without disrupting live operations.\n\nOperating across remote cross-functional pods, you bridge business strategy and systems engineering—guiding legacy migration, ERP/CRM consolidation, AI-assisted workflow design, and enterprise user adoption.',
    responsibilities: [
      'Conduct digital maturity diagnostics across client operating units, pinpointing high-ROI automation, cloud migration, and data integration priorities.',
      'Author phased transformation charters covering architecture scope, budget phasing, risk mitigation, cybersecurity gates, and executive KPIs.',
      'Direct cross-disciplinary teams of business analysts, cloud engineers, and change consultants from pilot proof-of-value through enterprise rollout.',
      'Track adoption metrics, cycle-time reductions, and cost-savings realization, presenting clear executive steering briefings to client leadership.',
    ],
    qualifications: [
      '8+ years leading enterprise digital transformation, systems modernization, or management-and-technology consulting engagements.',
      'Broad fluency across cloud ecosystems, ERP/CRM platforms, API integration patterns, workflow automation, and Agile/hybrid program governance.',
      'Strong executive facilitation skills able to win stakeholder buy-in and sustain momentum through complex organizational transitions.',
    ],
    deliverables: ['Maturity Diagnostics', 'Modernization Roadmaps', 'Process Automation ROI', 'Executive Steering Governance'],
    success:
      'Success means shipping transformation milestones on schedule and budget while achieving documented adoption rates and quantifiable operational efficiency gains.',
  },
  'Vice President of Business Development': {
    searchSubtitle: 'Enterprise Partnerships, International Market Expansion & Strategic Deal Making',
    seoTitleSuffix: 'Enterprise Growth & Partnerships',
    metaDescription:
      'Remote VP of Business Development ($125k–$285k/yr) building Fortune-level partnerships, enterprise pipeline and international B2B revenue expansion.',
    overview:
      'As Vice President of Business Development, you spearhead Zenith Global Innovation’s commercial expansion into new enterprise accounts, strategic channel alliances, and multi-year staffing and consulting partnerships worldwide. You build executive C-suite relationships and structure high-value commercial agreements.\n\nYou will own strategic outbound territory planning, enterprise RFP leadership, partner ecosystem co-selling, and commercial deal negotiation across North America, Europe, and APAC.',
    responsibilities: [
      'Develop and execute international enterprise acquisition strategies targeting high-growth technology, financial services, and global corporate accounts.',
      'Originate, structure, and negotiate multi-year MSAs, strategic staffing retainers, and co-delivery channel alliances with C-level buyers.',
      'Forecast quarterly bookings and weighted pipeline rigorously in CRM, partnering with delivery heads to scope feasible, high-margin solutions.',
      'Represent Zenith in executive roundtables, partner briefings, and high-stakes enterprise pitch presentations across global markets.',
    ],
    qualifications: [
      '8–10+ years exceeding enterprise B2B revenue, strategic partnerships, or staffing/consulting business development quotas ($2M+ annual deal portfolios).',
      'Deep network and consultative selling experience with VP/C-suite decision-makers in technology, finance, or professional services.',
      'Sharp commercial acumen covering multi-year pricing models, MSA negotiation, and long-cycle enterprise deal orchestration.',
    ],
    deliverables: ['Enterprise MSA Origination', 'Channel Partner Alliances', 'Pipeline & Bookings Forecast', 'Executive Pitch Leadership'],
    success:
      'Success means consistently hitting net-new ARR/retainer targets, expanding flagship enterprise partnerships, and establishing repeatable regional commercial channels.',
  },
  'Senior Project Manager': {
    searchSubtitle: 'Enterprise Delivery Governance, Cross-Functional Sprints & Risk Control',
    seoTitleSuffix: 'Enterprise Delivery & PMO',
    metaDescription:
      'Remote Senior Project Manager ($125k–$285k/yr) orchestrating complex enterprise programs, Agile/hybrid schedules, budgets, dependencies and delivery SLAs.',
    overview:
      'As Senior Project Manager, you orchestrate complex, multi-workstream remote initiatives from charter through production handoff across distributed engineering, product, operations, and client teams. You enforce schedule discipline, budget transparency, and proactive dependency management.\n\nIdeal for a seasoned delivery leader equally fluent in Agile sprints, hybrid PMO governance, and executive risk communication, this role keeps global stakeholders aligned and projects shipping predictably.',
    responsibilities: [
      'Build integrated project plans in Jira, Asana, or MS Project capturing critical paths, resource allocations, milestones, and acceptance gates.',
      'Run crisp weekly steering committees, sprint ceremonies, and executive status readouts highlighting RAG status, burn rates, and blocker resolutions.',
      'Maintain live RAID logs (Risks, Assumptions, Issues, Dependencies), driving root-cause mitigation before timeline slippage occurs.',
      'Coordinate scope change controls, vendor handoffs, and UAT sign-offs across time-zone-distributed client and internal delivery pods.',
    ],
    qualifications: [
      '6+ years leading complex enterprise software, cloud, or business transformation projects across distributed international teams.',
      'Hands-on command of Agile/Scrum and structured PMO frameworks (PMP, PRINCE2, CSM, or equivalent practical mastery).',
      'Exceptional stakeholder diplomacy, clear executive writing, and relentless follow-through across fast-moving multi-vendor initiatives.',
    ],
    deliverables: ['Integrated Critical-Path Plans', 'RAID & Mitigation Controls', 'Budget & Burn Reporting', 'Steering Committee Readouts'],
    success:
      'Success means achieving >95% on-time, on-budget milestone delivery with zero surprise escalations and high client confidence in execution rigor.',
  },
  'Product Strategy Lead': {
    searchSubtitle: 'Portfolio Roadmaps, Market Validation, Pricing & Commercial Product Bets',
    seoTitleSuffix: 'Product Roadmap & Market Strategy',
    metaDescription:
      'Remote Product Strategy Lead ($125k–$285k/yr) owning market validation, competitive positioning, pricing models and multi-product portfolio roadmaps.',
    overview:
      'As Product Strategy Lead, you define where Zenith and client product portfolios play and win. Combining primary customer discovery, competitive market intelligence, and unit-economics modeling, you guide executive investment toward high-margin digital products and service offerings.\n\nYou partner daily with CTO/Engineering, Design, Marketing, and Revenue leaders to prioritize high-leverage bets, craft packaging and pricing structures, and track post-launch adoption KPIs.',
    responsibilities: [
      'Synthesize customer interviews, win/loss data, and TAM/SAM sizing into concrete product strategy memos and quarterly portfolio priorities.',
      'Own outcome-driven multi-quarter roadmaps balancing core platform reliability, enterprise expansion features, and new AI/automation capabilities.',
      'Design tiered packaging, monetization hypotheses, and ROI business cases with Finance and Sales Operations leadership.',
      'Establish North Star metrics, cohort activation funnels, and post-launch review gates ensuring every release moves business KPIs.',
    ],
    qualifications: [
      '7+ years across strategic product management, B2B SaaS product strategy, or technology management consulting.',
      'Demonstrated rigor translating qualitative user insight and quantitative product analytics (Amplitude/Mixpanel/SQL) into commercial decisions.',
      'Outstanding executive storytelling capable of aligning engineering, design, and commercial teams around sharp trade-offs.',
    ],
    deliverables: ['Portfolio Strategy Memos', 'Outcome-Based Roadmaps', 'Packaging & Pricing Models', 'North Star Adoption KPIs'],
    success:
      'Success means sharpening portfolio focus, launching well-validated capabilities that lift customer adoption and NRR, and eliminating low-impact roadmap thrash.',
  },
  'Change Management Consultant': {
    searchSubtitle: 'Organizational Readiness, Stakeholder Adoption & Transformation Communications',
    seoTitleSuffix: 'ADKAR & Org Readiness',
    metaDescription:
      'Remote Change Management Consultant ($125k–$285k/yr) guiding organizational readiness, ADKAR adoption programs and executive change communications.',
    overview:
      'As Change Management Consultant, you ensure strategic technology, restructuring, and operating-model shifts are genuinely adopted by the people executing them. You assess cultural impact, coach leaders, design role-based enablement programs, and measure readiness across international teams.\n\nWorking alongside Transformation Directors and HR Business Partners, you turn technical go-lives into sustained behavioral adoption using structured frameworks such as Prosci ADKAR.',
    responsibilities: [
      'Conduct stakeholder impact assessments, change readiness surveys, and organizational risk heatmaps ahead of major system or process rollouts.',
      'Design and execute multi-channel change communication plans, sponsor toolkits, and champion networks across distributed global teams.',
      'Build role-based training curricula, office-hour coaching sessions, and self-service enablement guides tailored to frontline workflows.',
      'Track adoption telemetry, helpdesk ticket volume trends, and post-go-live sentiment to sustain behavioral change past launch.',
    ],
    qualifications: [
      '6+ years leading organizational change management (OCM) on enterprise cloud, ERP/CRM, or distributed workforce transformations.',
      'Deep familiarity with Prosci ADKAR, Kotter, or similar structured change methodologies and adult learning enablement design.',
      'High emotional intelligence, cross-cultural fluency, and executive coaching credibility with VP/Director sponsors.',
    ],
    deliverables: ['Stakeholder Impact Heatmaps', 'ADKAR Adoption Roadmaps', 'Executive Sponsor Toolkits', 'Enablement & Sentiment KPIs'],
    success:
      'Success means hitting target user adoption and proficiency benchmarks within 60 days of go-live while keeping productivity dip and resistance minimal.',
  },

  // 2. Senior Technical Roles (10)
  'Senior Full Stack Developer': {
    searchSubtitle: 'TypeScript, React, Node.js/Python APIs, PostgreSQL & Cloud Production Engineering',
    seoTitleSuffix: 'TypeScript, React & Node.js',
    metaDescription:
      'Remote Senior Full Stack Developer ($115k–$225k/yr) building scalable TypeScript/React web apps, distributed REST/GraphQL APIs and cloud databases.',
    overview:
      'As Senior Full Stack Developer, you design, build, test, and ship end-to-end production web applications across modern React/TypeScript frontends and resilient Node.js, Python, or Go backend services. You own features from architectural RFC through automated CI/CD rollout and observability.\n\nOperating inside a high-ownership remote engineering pod, you write clean, maintainable code, mentor mid-level engineers through thoughtful PR reviews, and optimize API latency, database queries, and frontend Core Web Vitals.',
    responsibilities: [
      'Architect and deliver accessible, responsive React / Next.js / TypeScript interfaces paired with strongly typed state management and clean UI component libraries.',
      'Build fault-tolerant REST and GraphQL APIs, authentication/RBAC layers, webhook processors, and async background queues backed by PostgreSQL and Redis.',
      'Write comprehensive unit, integration, and end-to-end tests (Vitest/Jest/Playwright) alongside structured OpenTelemetry logging and error monitoring.',
      'Partner asynchronously with Product, Design, and DevOps peers on technical specs, query indexing optimization, and zero-downtime production releases.',
    ],
    qualifications: [
      '5+ years of production full-stack engineering using modern TypeScript, React, Node.js (or Python/Go), and relational/NoSQL databases.',
      'Solid grasp of web security fundamentals (OWASP Top 10, OAuth/JWT, CSRF/XSS prevention), REST API design, and SQL query tuning.',
      'Strong remote engineering habits—clear RFC writing, thorough code reviews, and autonomous problem ownership across time zones.',
    ],
    deliverables: ['React & TypeScript Frontends', 'Scalable Backend APIs', 'PostgreSQL & Redis Tuning', 'Automated Test & CI Coverage'],
    success:
      'Success means shipping reliable, low-defect features consistently, maintaining sub-200ms p95 API latency, and raising codebase quality for the entire engineering pod.',
  },
  'Lead Software Architect': {
    searchSubtitle: 'Distributed Systems Design, Domain Boundaries, Microservices & Technical Standards',
    seoTitleSuffix: 'Distributed Systems & APIs',
    metaDescription:
      'Remote Lead Software Architect ($115k–$225k/yr) defining distributed system blueprints, API governance, scalability standards and RFC reviews.',
    overview:
      'As Lead Software Architect, you establish the technical blueprints, service boundaries, data contracts, and non-functional standards that allow distributed product teams to scale safely. You untangle complex architectural bottlenecks, evaluate trade-offs cleanly, and guide multi-team system integration.\n\nRather than working in an ivory tower, you partner directly with staff/senior engineers through Architecture Decision Records (ADRs), reference implementations, security threat models, and high-leverage debugging.',
    responsibilities: [
      'Author clear Architecture Decision Records (ADRs) and C4 system diagrams defining domain boundaries, event-driven messaging, and API contracts.',
      'Guide horizontal scalability, multi-region resilience, caching strategies, and database sharding/partitioning patterns for high-throughput workloads.',
      'Lead architectural design reviews and security threat modeling across distributed engineering pods before major initiatives enter build.',
      'Eliminate systemic tech debt by introducing shared SDKs, schema registries, observability standards, and clean strangler-fig migration paths.',
    ],
    qualifications: [
      '8+ years building and architecting high-scale distributed backend and cloud web platforms across multiple technology stacks.',
      'Deep expertise in event-driven architectures (Kafka/SQS/PubSub), distributed consensus/idempotency, PostgreSQL internals, and API security.',
      'Proven ability to influence engineers without friction through clear documentation, pragmatic trade-off analysis, and prototyping.',
    ],
    deliverables: ['ADR & C4 Blueprints', 'Event & API Governance', 'Threat Modeling Reviews', 'High-Scale Migration Plans'],
    success:
      'Success means enabling autonomous teams to ship faster without breaking cross-service contracts, cutting systemic incidents, and future-proofing core platform scalability.',
  },
  'Senior DevOps Engineer': {
    searchSubtitle: 'Terraform IaC, Kubernetes, CI/CD Pipelines, Observability & SRE Reliability',
    seoTitleSuffix: 'Terraform, Kubernetes & SRE',
    metaDescription:
      'Remote Senior DevOps Engineer ($115k–$225k/yr) automating Terraform IaC, Kubernetes clusters, zero-downtime CI/CD and 24/7 observability.',
    overview:
      'As Senior DevOps Engineer, you build and harden the automated cloud delivery pipelines, Infrastructure-as-Code modules, and observability stack powering global engineering teams. Your mission is making production deployments fast, auditable, self-healing, and secure by default.\n\nYou collaborate across backend and security engineers to automate Kubernetes orchestration, secrets management, disaster recovery drills, and SLO alerting across multi-cloud environments.',
    responsibilities: [
      'Author modular Terraform / OpenTofu Infrastructure-as-Code provisioning VPC networking, Kubernetes (EKS/GKE), managed databases, and IAM least-privilege policies.',
      'Optimize CI/CD workflows (GitHub Actions, GitLab CI, ArgoCD) supporting canary/blue-green rollouts, automated rollbacks, and container vulnerability scanning.',
      'Operate unified telemetry pipelines (Prometheus, Grafana, Datadog, OpenTelemetry) enforcing actionable SLOs, error budgets, and low-noise on-call runbooks.',
      'Conduct chaos/failover testing, cloud FinOps right-sizing, and automated backup-restore verification supporting SOC 2 compliance audits.',
    ],
    qualifications: [
      '5+ years in production DevOps, Platform Engineering, or SRE roles running containerized workloads on AWS, GCP, or Azure.',
      'Strong hands-on mastery of Terraform, Docker/Kubernetes, Linux internals, Bash/Python/Go automation, and modern CI/CD security.',
      'Calm, methodical incident-response discipline and clear post-mortem writing in remote on-call environments.',
    ],
    deliverables: ['Modular Terraform IaC', 'Canary CI/CD Pipelines', 'SLO & Telemetry Dashboards', 'Cloud Security & FinOps'],
    success:
      'Success means cutting deploy lead times below 15 minutes, sustaining 99.95%+ availability, and eliminating manual infrastructure drift across all environments.',
  },
  'Principal Cloud Engineer': {
    searchSubtitle: 'Multi-Cloud Architecture, AWS/GCP Landing Zones, Networking & Cost Resilience',
    seoTitleSuffix: 'Multi-Cloud & Landing Zones',
    metaDescription:
      'Remote Principal Cloud Engineer ($115k–$225k/yr) designing enterprise AWS/GCP landing zones, multi-region networking and cloud cost optimization.',
    overview:
      'As Principal Cloud Engineer, you architect enterprise-grade multi-account cloud foundations across AWS, Google Cloud, and Azure capable of supporting regulated, latency-sensitive global workloads. You solve the hardest infrastructure challenges around networking, zero-trust identity, data residency, and multi-region failover.\n\nWorking closely with the CTO and enterprise clients, you set organization-wide cloud guardrails, lead complex datacenter-to-cloud migrations, and trim wasteful cloud spend without compromising resilience.',
    responsibilities: [
      'Architect enterprise Cloud Landing Zones covering multi-account governance, Transit Gateway / VPC peering, DNS/CDN routing, and regional data residency.',
      'Design active-active and warm-standby multi-region disaster recovery topologies with verified RTO/RPO benchmarks.',
      'Lead FinOps governance—auditing compute, storage, egress, and reservation commitments to achieve 20–35% cloud spend efficiency.',
      'Partner with Security and Compliance leads to enforce automated CSPM policy-as-code (OPA/SCPs), KMS encryption, and workload identity federation.',
    ],
    qualifications: [
      '8+ years architecting and operating large-scale production cloud platforms (AWS Solutions Architect Pro / GCP Cloud Architect caliber).',
      'Expert command of cloud networking (BGP, VPN, PrivateLink, Zero-Trust service mesh), IAM federation, and large-scale migration tooling.',
      'Track record delivering clear cloud reference architectures and mentoring senior DevOps and platform engineers.',
    ],
    deliverables: ['Enterprise Landing Zones', 'Multi-Region DR Topologies', 'Policy-as-Code Guardrails', 'FinOps Spend Efficiency'],
    success:
      'Success means delivering compliant, self-service multi-cloud foundations that let product teams deploy safely while achieving measurable reductions in unit infrastructure cost.',
  },
  'Senior Cybersecurity Analyst': {
    searchSubtitle: 'SIEM Threat Hunting, Incident Response, Vulnerability Triage & Cloud Security',
    seoTitleSuffix: 'SIEM, Threat Hunting & SOC',
    metaDescription:
      'Remote Senior Cybersecurity Analyst ($115k–$225k/yr) leading SIEM threat detection, incident response, vulnerability triage and SOC 2 controls.',
    overview:
      'As Senior Cybersecurity Analyst, you safeguard Zenith and client cloud infrastructure, endpoints, and candidate/customer data from evolving threats. You operate continuous detection-and-response workflows, triage vulnerabilities by exploitability risk, and drive rapid containment.\n\nYou will bridge technical security operations with compliance governance—tuning SIEM/EDR detections, partnering with developers on remediation SLAs, and leading tabletop incident exercises.',
    responsibilities: [
      'Monitor, tune, and investigate alerts across SIEM, CloudTrail/GCP Audit Logs, EDR, and IAM telemetry to detect anomalous lateral movement or credential abuse.',
      'Lead end-to-end incident response triage, forensic timeline reconstruction, root-cause eradication, and executive post-incident reporting.',
      'Run continuous vulnerability scanning, SAST/DAST/dependency triage, and penetration-test remediation tracking across cloud and web assets.',
      'Maintain security control evidence, phishing-defense simulations, and technical hardening benchmarks for SOC 2, ISO 27001, and GDPR audits.',
    ],
    qualifications: [
      '5+ years in Blue Team SOC operations, incident response, cloud security monitoring, or application/vulnerability security.',
      'Practical proficiency with SIEM rules, cloud IAM/network security, MITRE ATT&CK threat mapping, and security automation scripting.',
      'Industry credentials such as CISSP, CISM, GCIH, CySA+, or equivalent verifiable security engineering depth.',
    ],
    deliverables: ['SIEM Detection Rules', 'Incident Containment & Forensics', 'Vulnerability SLA Triage', 'SOC 2 / ISO Evidence'],
    success:
      'Success means cutting Mean Time to Detect (MTTD) and Mean Time to Respond (MTTR) substantially while maintaining zero unmitigated critical exposures.',
  },
  'Lead Data Scientist': {
    searchSubtitle: 'Predictive Modeling, Causal Experimentation, Forecasting & Executive Analytics',
    seoTitleSuffix: 'Predictive Modeling & Experimentation',
    metaDescription:
      'Remote Lead Data Scientist ($115k–$225k/yr) building predictive ML models, A/B experimentation frameworks and revenue forecasting pipelines.',
    overview:
      'As Lead Data Scientist, you convert fragmented operational, talent, and customer datasets into predictive models and rigorous causal experiments that guide executive decisions. From churn propensity and demand forecasting to matching/ranking algorithms, you connect statistical rigor directly to P&L impact.\n\nYou mentor analysts and data scientists, standardize experimentation playbooks, and partner closely with ML Engineering and Business Intelligence teams to move validated notebooks into production.',
    responsibilities: [
      'Design, validate, and deploy statistical and machine learning models (churn prediction, LTV estimation, demand forecasting, talent-role ranking) in Python and SQL.',
      'Architect trustworthy A/B and quasi-experimental frameworks (power calculations, CUPED, sequential testing) preventing false-positive product launches.',
      'Translate ambiguous business questions into clean feature stores, reproducible model evaluations, and interactive executive decision readouts.',
      'Establish peer-review standards for statistical methodology, model drift monitoring, and ethical bias auditing across predictive workflows.',
    ],
    qualifications: [
      '6+ years applied data science in SaaS, marketplace, fintech, or global operations environments.',
      'Expert fluency in Python (pandas, scikit-learn, XGBoost/LightGBM, PyTorch), advanced SQL, Bayesian/frequentist inference, and causal modeling.',
      'Proven ability to explain nuanced confidence intervals and model trade-offs clearly to non-technical VPs and C-suite leaders.',
    ],
    deliverables: ['Forecasting & Propensity Models', 'Causal A/B Frameworks', 'Feature Engineering Specs', 'Drift & Bias Governance'],
    success:
      'Success means putting high-accuracy models into production decision loops that measurably improve conversion, retention, or operational forecasting precision.',
  },
  'Senior Machine Learning Engineer': {
    searchSubtitle: 'Production MLOps, LLM/RAG Pipelines, Feature Stores & Low-Latency Inference',
    seoTitleSuffix: 'Production MLOps & AI Systems',
    metaDescription:
      'Remote Senior Machine Learning Engineer ($115k–$225k/yr) building production ML/LLM pipelines, vector search, model serving and MLOps telemetry.',
    overview:
      'As Senior Machine Learning Engineer, you bridge experimental data science and resilient production software—architecting scalable training pipelines, low-latency model serving endpoints, and evaluated LLM/RAG workflows. You ensure models perform accurately under real-world traffic and cost budgets.\n\nWorking alongside Data Scientists and Platform Engineers, you automate feature ingestion, evaluation harnesses, quantized/GPU inference scaling, and continuous drift rollback.',
    responsibilities: [
      'Productionize classical ML, ranking, and generative AI/RAG architectures behind containerized microservices with strict p95 latency and token-cost budgets.',
      'Build automated training, evaluation, and CI/CD pipelines (MLflow, Weights & Biases, Vertex AI / SageMaker, Airflow/Prefect) with versioned datasets.',
      'Design online/offline feature pipelines and hybrid vector/lexical retrieval indexes ensuring training-serving consistency.',
      'Implement automated evaluation harnesses, hallucination/safety guardrails, shadow deployments, and real-time latency and accuracy alerting.',
    ],
    qualifications: [
      '5+ years engineering production ML systems, distributed Python services, and modern MLOps tooling at scale.',
      'Strong command of PyTorch/JAX/scikit-learn, Docker/Kubernetes GPU/CPU serving, vector databases, and software engineering testing discipline.',
      'Pragmatic engineering mindset focused on measurable model lift, reliability, and inference cost efficiency.',
    ],
    deliverables: ['Low-Latency Model Serving', 'Automated Training CI/CD', 'Online Feature & RAG Stores', 'Eval & Drift Guardrails'],
    success:
      'Success means shrinking idea-to-production ML cycles from months to weeks while hitting production accuracy, uptime, and inference unit-cost targets.',
  },
  'Blockchain Solutions Architect': {
    searchSubtitle: 'Smart Contract Architecture, EVM/Layer-2 Security, Custody & Web3 Integration',
    seoTitleSuffix: 'Smart Contracts & Web3 Systems',
    metaDescription:
      'Remote Blockchain Solutions Architect ($115k–$225k/yr) designing secure smart contracts, Layer-2 enterprise integrations, audits and custody flows.',
    overview:
      'As Blockchain Solutions Architect, you design secure, audit-ready distributed ledger architectures, smart contract systems, and enterprise Web2-to-Web3 integration bridges. You advise technical leadership on chain selection, tokenomics/settlement mechanics, cryptographic key custody, and regulatory auditability.\n\nWith security and gas/throughput pragmatism front and center, you lead protocol specification, invariant testing, third-party audit remediation, and off-chain indexing pipelines.',
    responsibilities: [
      'Architect modular smart-contract systems (Solidity/Rust across EVM, Layer-2 rollups, or enterprise permissioned ledgers) with upgradeability and access controls.',
      'Design secure off-chain indexers, RPC failover nodes, MPC/multi-sig treasury custody integrations, and deterministic Web2 API bridges.',
      'Lead threat modeling, formal/fuzz testing (Foundry/Hardhat), and remediation cycles alongside external blockchain security auditors.',
      'Produce crisp architectural specifications explaining finality assumptions, gas economics, and compliance/AML observability for enterprise stakeholders.',
    ],
    qualifications: [
      '5+ years architecting production smart contracts, cryptographic protocols, or enterprise distributed-ledger infrastructure.',
      'Deep expertise in EVM internals, reentrancy/MEV/oracle security patterns, Foundry/Hardhat testing suites, and Node/Go/Rust off-chain services.',
      'Zero-compromise security mindset with shipped audited contracts or enterprise settlement integrations in production.',
    ],
    deliverables: ['Audited Contract Specs', 'MPC Custody & RPC Bridges', 'Fuzz & Invariant Test Suites', 'L2 Gas & Finality Architecture'],
    success:
      'Success means shipping battle-tested, clean-audit decentralized architectures with zero critical vulnerabilities and seamless enterprise backend integration.',
  },
  'Senior Database Administrator': {
    searchSubtitle: 'PostgreSQL/MySQL High Availability, Query Tuning, Replication & Zero-Loss Backup',
    seoTitleSuffix: 'PostgreSQL HA & Query Tuning',
    metaDescription:
      'Remote Senior Database Administrator ($115k–$225k/yr) managing PostgreSQL/MySQL high availability, index optimization, replication and disaster recovery.',
    overview:
      'As Senior Database Administrator (DBA), you own the performance, availability, integrity, and security of mission-critical relational and analytical databases supporting global applications. You eliminate lock contention, optimize multi-million-row queries, and guarantee zero-data-loss failover readiness.\n\nCollaborating daily with application engineers and SREs, you steer zero-downtime schema migrations, connection pooling, replication topologies, and automated Point-in-Time Recovery (PITR) testing.',
    responsibilities: [
      'Manage HA database clusters (PostgreSQL, MySQL, RDS/Cloud SQL, Redis) including read replicas, PgBouncer pooling, and automated failover orchestration.',
      'Diagnose and resolve slow queries, deadlocks, index bloat, and vacuum/wal bottlenecks using EXPLAIN ANALYZE and pg_stat_statements telemetry.',
      'Review and safely orchestrate zero-downtime DDL schema migrations, table partitioning, and archival policies across high-concurrency workloads.',
      'Own backup verification, PITR recovery drills, row-level encryption, PII masking, and least-privilege role auditing for compliance.',
    ],
    qualifications: [
      '5+ years hands-on production DBA experience managing high-transaction PostgreSQL and/or MySQL clusters in cloud environments.',
      'Deep command of B-tree/GIN/BRIN indexing strategies, MVCC concurrency internals, WAL replication, and automated backup scripting.',
      'Proactive collaboration style mentoring developers on efficient ORM and raw SQL query patterns.',
    ],
    deliverables: ['HA Replication & Failover', 'Query & Index Optimization', 'Zero-Downtime Migrations', 'Verified PITR Backups'],
    success:
      'Success means maintaining 99.99% database availability, slashing p99 query latency, and passing scheduled disaster-recovery drills without data loss.',
  },
  'Principal UX/UI Designer': {
    searchSubtitle: 'Enterprise Design Systems, User Research, Accessibility & Product Prototyping',
    seoTitleSuffix: 'Design Systems & Product UX',
    metaDescription:
      'Remote Principal UX/UI Designer ($115k–$225k/yr) crafting enterprise design systems, Figma prototypes, usability research and WCAG-compliant UX.',
    overview:
      'As Principal UX/UI Designer, you define the visual clarity, interaction architecture, and multi-product design system powering Zenith and enterprise client web applications. You turn complex workflows—like candidate portals, executive dashboards, and multi-step onboarding—into effortless, high-trust experiences.\n\nPartnering closely with Product Strategy and Frontend Engineering, you lead user research, build tokenized Figma libraries, enforce WCAG AA accessibility, and raise design craft across teams.',
    responsibilities: [
      'Conduct moderated usability testing, workflow shadowing, and funnel diagnostics to pinpoint friction across conversion and enterprise tools.',
      'Architect and maintain a scalable tokenized Figma design system paired cleanly with React component specifications and interaction states.',
      'Deliver end-to-end UX flows, wireframes, responsive high-fidelity UI, and interactive prototypes covering edge cases and empty/error states.',
      'Partner directly with frontend engineers in design QA reviews ensuring pixel precision, motion restraint, and WCAG 2.1 AA accessibility compliance.',
    ],
    qualifications: [
      '7+ years designing complex B2B SaaS, web platforms, or enterprise portals with a strong portfolio demonstrating measurable UX outcomes.',
      'Mastery of Figma variables/auto-layout, tokenized design systems, responsive grid ergonomics, and accessibility standards.',
      'Systems-thinking mindset able to articulate clear UX rationale to product leaders and engineers asynchronously.',
    ],
    deliverables: ['Tokenized Figma Systems', 'Usability Test Synthesis', 'High-Craft Interactive Flows', 'WCAG AA Design QA'],
    success:
      'Success means boosting task-completion rates, cutting UI development rework through clean design tokens, and setting a cohesive, trusted visual standard.',
  },

  // 3. Marketing & Creative Leadership (8)
  'Senior Digital Marketing Manager': {
    searchSubtitle: 'Paid Acquisition, Funnel Conversion, Multi-Channel ROAS & Performance Analytics',
    seoTitleSuffix: 'Paid Acquisition & ROAS',
    metaDescription:
      'Remote Senior Digital Marketing Manager ($95k–$185k/yr) scaling paid search, LinkedIn/Meta campaigns, landing conversion and multi-channel ROAS.',
    overview:
      'As Senior Digital Marketing Manager, you plan, launch, and optimize full-funnel digital acquisition programs across Google Search, LinkedIn, Meta, and programmatic B2B channels. You own campaign ROI, CPA efficiency, creative testing velocity, and landing-page conversion optimization.\n\nWorking closely with Content, SEO, and Sales Operations, you diagnose funnel drop-offs daily using GA4 and CRM revenue data to scale winning channels profitably.',
    responsibilities: [
      'Manage monthly paid media budgets across Google Ads, LinkedIn Campaign Manager, and Meta, optimizing bids, audiences, and CPA/ROAS targets.',
      'Run structured A/B experiments on ad creative, value-proposition hooks, lead forms, and dedicated conversion landing pages.',
      'Build weekly channel-performance and cohort-CAC dashboards linking ad spend through CRM pipeline stages in HubSpot/Salesforce and GA4.',
      'Coordinate retargeting sequences and audience suppression rules with Marketing Automation to maximize qualified pipeline yield.',
    ],
    qualifications: [
      '5+ years driving measurable B2B or high-consideration digital acquisition with direct accountability for six-figure+ ad spend.',
      'Hands-on fluency in Google Ads, LinkedIn Ads, GA4 attribution, UTM governance, and landing-page CRO tooling.',
      'Data-first operator who spots diminishing returns quickly and reallocates budget toward highest-LTV cohorts.',
    ],
    deliverables: ['Paid Search & Social Scale', 'Landing Page CRO Tests', 'Pipeline ROAS Dashboards', 'ABM Audience Targeting'],
    success:
      'Success means growing qualified lead volume sustainably while lowering blended cost per SQL and maintaining crisp attribution hygiene.',
  },
  'Brand Strategy Director': {
    searchSubtitle: 'Corporate Positioning, Messaging Architecture, Verbal Identity & Market Equity',
    seoTitleSuffix: 'Positioning & Brand Equity',
    metaDescription:
      'Remote Brand Strategy Director ($95k–$185k/yr) shaping corporate positioning, messaging frameworks, visual guidelines and global brand trust.',
    overview:
      'As Brand Strategy Director, you define how Zenith Global Innovation and partner brands are understood, remembered, and trusted across international markets. You build cohesive positioning architectures, tone-of-voice systems, and executive narrative frameworks that turn credibility into competitive moat.\n\nYou partner across Creative, PR/Communications, Product Marketing, and Executive Leadership to ensure every customer and candidate touchpoint speaks with unified authority.',
    responsibilities: [
      'Lead brand perception audits, competitive category mapping, and buyer-persona research to sharpen core brand positioning and value pillars.',
      'Author comprehensive brand books, messaging hierarchies, and editorial voice guidelines used by internal teams and regional agencies.',
      'Direct strategic brand campaigns, employer-brand narratives, and flagship trust/accreditation storytelling across global markets.',
      'Establish brand health KPIs—aided/unaided recall, branded search lift, and message consistency audits across web, social, and sales decks.',
    ],
    qualifications: [
      '7+ years in brand strategy, agency strategic planning, or senior corporate brand leadership for international B2B or service enterprises.',
      'Portfolio proving successful rebrands, category-defining messaging architectures, and measurable brand-equity growth.',
      'Sharp conceptual clarity, persuasive executive writing, and collaborative creative leadership across distributed teams.',
    ],
    deliverables: ['Positioning Architecture', 'Messaging & Voice Guides', 'Brand Health Benchmarking', 'Employer Brand Strategy'],
    success:
      'Success means increasing branded search and direct traffic, eliminating fragmented messaging across regions, and commanding immediate credibility with enterprise buyers.',
  },
  'Senior Content Strategist': {
    searchSubtitle: 'B2B Editorial Roadmaps, Topic Clusters, Thought Leadership & Funnel Content',
    seoTitleSuffix: 'Editorial & Funnel Content',
    metaDescription:
      'Remote Senior Content Strategist ($95k–$185k/yr) building B2B editorial roadmaps, SEO topic clusters, whitepapers and conversion-focused content.',
    overview:
      'As Senior Content Strategist, you design the editorial engine that attracts organic search traffic, educates senior buyers, and nurtures prospects into pipeline. You map buyer questions across every funnel stage into authoritative long-form guides, research reports, case studies, and executive thought leadership.\n\nWorking hand-in-hand with SEO, Brand, and Subject-Matter Experts, you uphold rigorous editorial standards while tracking assisted conversions and organic pipeline contribution.',
    responsibilities: [
      'Develop quarterly multi-format editorial calendars aligned to high-intent keyword clusters, product launches, and sales enablement gaps.',
      'Write and edit flagship research briefs, executive whitepapers, customer case studies, and authoritative cornerstones with original industry insight.',
      'Partner with SEO and Growth teams on content briefs, internal-linking architecture, and historical content refreshes that recapture rankings.',
      'Measure organic traffic quality, engagement depth, newsletter signups, and content-assisted SQL attribution.',
    ],
    qualifications: [
      '5+ years leading B2B content strategy or senior editorial programs in technology, consulting, HR/staffing, or finance.',
      'Exceptional long-form writing, editing, and SME interviewing skills paired with practical SEO content-modeling fluency.',
      'Track record publishing content libraries that rank competitively and measurably influence pipeline velocity.',
    ],
    deliverables: ['Editorial & Cluster Plans', 'Executive Whitepapers', 'Case Study Production', 'Content Attribution KPIs'],
    success:
      'Success means compounding non-branded organic traffic, lifting reader-to-lead conversion rates, and equipping commercial teams with persuasive proof assets.',
  },
  'Creative Director': {
    searchSubtitle: 'Visual Storytelling, Campaign Art Direction, Video/Motion & Brand Craft',
    seoTitleSuffix: 'Art Direction & Campaign Craft',
    metaDescription:
      'Remote Creative Director ($95k–$185k/yr) leading global campaign art direction, visual storytelling, video production and multidisciplinary design teams.',
    overview:
      'As Creative Director, you set the visual and conceptual bar across campaigns, digital experiences, motion/video storytelling, and executive brand collateral. You transform strategic briefs into memorable creative platforms that cut through crowded feeds and elevate brand trust.\n\nYou direct a distributed roster of designers, copywriters, video editors, and freelance specialists—balancing bold creative ideas with fast, disciplined production delivery.',
    responsibilities: [
      'Conceive and art-direct integrated multi-channel campaign concepts across digital display, social video, web landing experiences, and event collateral.',
      'Lead weekly creative critiques, establish visual quality standards, and mentor senior designers, illustrators, and copywriters across time zones.',
      'Partner with CMO and Growth leads to test creative variations systematically and iterate concepts using live engagement and CTR metrics.',
      'Manage external creative vendors, motion studios, and photography/illustration production within quarterly budget and timeline commitments.',
    ],
    qualifications: [
      '8+ years in agency or in-house creative leadership with a standout portfolio spanning digital campaigns, brand identity, and art direction.',
      'Deep fluency across visual hierarchy, typography, motion storytelling, and modern creative collaboration workflows (Figma/Adobe CC).',
      'Inspiring creative mentor who elevates both high-concept campaigns and everyday performance marketing assets.',
    ],
    deliverables: ['Integrated Campaign Concepts', 'Creative Critique & QA', 'Video & Motion Direction', 'External Studio Management'],
    success:
      'Success means elevating visual brand distinction globally while improving ad engagement, landing clarity, and creative production throughput.',
  },
  'Senior SEO Specialist': {
    searchSubtitle: 'Technical SEO, Schema.org Architecture, Core Web Vitals & Organic Growth',
    seoTitleSuffix: 'Technical SEO & Schema',
    metaDescription:
      'Remote Senior SEO Specialist ($95k–$185k/yr) mastering technical SEO, Schema.org JSON-LD, crawl optimization, link authority and non-branded rank growth.',
    overview:
      'As Senior SEO Specialist, you own technical site health, search architecture, structured data fidelity, and organic ranking strategy across high-value commercial and career pages. You ensure search engines crawl, index, and understand every page cleanly—from XML sitemaps and canonical graphs to Core Web Vitals.\n\nBeyond technical audits, you lead search-intent keyword research, programmatic/landing optimization, and ethical authority-building campaigns that grow non-branded organic clicks.',
    responsibilities: [
      'Conduct deep technical audits in Google Search Console, Screaming Frog, and log analyzers—resolving crawl budget waste, canonical conflicts, and indexing gaps.',
      'Architect and validate Schema.org JSON-LD (JobPosting, Organization, FAQPage, Article) maximizing Rich Results eligibility and CTR.',
      'Lead competitive keyword gap analysis, SERP intent clustering, and on-page optimization across high-value service and vacancy pages.',
      'Drive digital PR and authority link-acquisition programs alongside developers to optimize INP, LCP, CLS, and SSR rendering performance.',
    ],
    qualifications: [
      '5+ years dedicated technical and strategic SEO experience delivering verifiable non-branded organic growth on medium-to-large domains.',
      'Advanced command of Google Search Console, Schema.org/JSON-LD debugging, HTTP headers, SSR/SPA crawl behavior, and Ahrefs/Semrush.',
      'Analytical rigor tying search visibility directly to qualified organic conversions rather than vanity keyword counts.',
    ],
    deliverables: ['GSC & Crawl Health Audits', 'JSON-LD Rich Results', 'Intent Keyword Blueprints', 'Core Web Vitals Optimization'],
    success:
      'Success means achieving near-100% indexation of priority URLs, expanding Rich Results coverage, and compounding qualified non-branded organic traffic.',
  },
  'Marketing Automation Lead': {
    searchSubtitle: 'CRM Lifecycle Flows, HubSpot/Marketo Ops, Lead Scoring & Attribution Routing',
    seoTitleSuffix: 'CRM Lifecycle & RevOps',
    metaDescription:
      'Remote Marketing Automation Lead ($95k–$185k/yr) architecting HubSpot/Marketo nurture flows, lead scoring, CRM routing and deliverability.',
    overview:
      'As Marketing Automation Lead, you architect the lifecycle messaging infrastructure, lead-scoring logic, and CRM data hygiene connecting Marketing and Sales. You build automated, personalized email and behavioral journeys that nurture candidates and B2B buyers without manual toil.\n\nYou oversee database segmentation, email deliverability (SPF/DKIM/DMARC), webhook integrations, and closed-loop attribution reporting across global regions.',
    responsibilities: [
      'Build multi-branch nurture workflows, transactional triggers, and re-engagement sequences in HubSpot, Marketo, or Customer.io.',
      'Design behavioral + firmographic lead-scoring models and instant SLA-backed CRM routing rules connecting directly to Sales Operations.',
      'Safeguard global email sender reputation via SPF/DKIM/DMARC governance, list hygiene automation, and inbox-placement monitoring.',
      'Maintain clean API/webhook syncs across web forms, CRM objects, and BI warehouses ensuring trustworthy funnel conversion metrics.',
    ],
    qualifications: [
      '5+ years managing enterprise marketing automation and RevOps tech stacks (HubSpot, Marketo, Salesforce, Zapier/API webhooks).',
      'Strong command of relational segmentation, dynamic Liquid/Handlebars personalization, A/B lifecycle testing, and GDPR/CAN-SPAM compliance.',
      'Detail-obsessed systems thinker who prevents broken syncs and turns lifecycle data into higher SQL conversion rates.',
    ],
    deliverables: ['Behavioral Nurture Flows', 'Lead Scoring & Routing', 'SPF/DKIM Deliverability', 'Closed-Loop CRM Sync'],
    success:
      'Success means maintaining >99% inbox deliverability, boosting email-influenced conversions, and keeping CRM lead routing instantaneous and clean.',
  },
  'Senior Growth Hacker': {
    searchSubtitle: 'Rapid Experimentation, Acquisition Loops, Activation CRO & Viral Mechanics',
    seoTitleSuffix: 'Experimentation & Acquisition',
    metaDescription:
      'Remote Senior Growth Hacker ($95k–$185k/yr) shipping high-velocity growth experiments, onboarding optimization, referral loops and funnel analytics.',
    overview:
      'As Senior Growth Hacker, you apply disciplined scientific experimentation across acquisition, activation, and referral loops to unlock step-function growth. You spot untapped leverage across onboarding flows, interactive calculators/tools, referral mechanics, and unconventional distribution channels.\n\nWorking autonomously alongside engineering and marketing peers, you design rapid weekly hypotheses, ship lean MVPs/tests, and double down ruthlessly on validated conversion winners.',
    responsibilities: [
      'Run a high-cadence experimentation backlog (ICE/RICE prioritized) shipping 4–8 validated growth tests monthly across acquisition and activation.',
      'Diagnose user drop-offs using event funnels and session recordings, redesigning sign-up, application, and onboarding flows to lift completion.',
      'Architect scalable growth loops including referral incentives, shareable micro-tools, programmatic landing templates, and partner distribution hooks.',
      'Quantify incremental lift cleanly via holdout/split tests and document repeatable playbooks from winning experiments.',
    ],
    qualifications: [
      '5+ years in product-led growth or high-velocity growth marketing with documented experiment win rates and funnel lift metrics.',
      'Cross-functional agility combining SQL/analytics fluency, lightweight web prototyping/CRO tools, copywriting, and paid/organic distribution sense.',
      'Bias for empirical speed—testing hypotheses in days instead of debating decks for months.',
    ],
    deliverables: ['High-Velocity Test Backlog', 'Activation Funnel CRO', 'Referral & Viral Loops', 'Statistical Lift Reports'],
    success:
      'Success means lifting end-to-end funnel conversion rates measurably every quarter through compounding, documented experiment wins.',
  },
  'E-commerce Strategy Manager': {
    searchSubtitle: 'Digital Storefront P&L, Merchandising, Checkout CRO & Marketplace Growth',
    seoTitleSuffix: 'Digital Commerce & CRO',
    metaDescription:
      'Remote E-commerce Strategy Manager ($95k–$185k/yr) optimizing D2C/B2B storefronts, merchandising, AOV growth, checkout conversion and marketplaces.',
    overview:
      'As E-commerce Strategy Manager, you drive top-line GMV, conversion rate, Average Order Value (AOV), and repeat purchase velocity across digital storefronts and global marketplaces. You connect merchandising strategy, pricing/bundling tests, and frictionless checkout UX.\n\nCollaborating with Growth, Inventory/Ops, and Web Engineering, you audit category performance weekly and deploy retention and cross-sell mechanics that expand customer lifetime value.',
    responsibilities: [
      'Own storefront merchandising, category architecture, site-search tuning, and promotional calendars aligned to seasonal demand and margin targets.',
      'Optimize checkout UX, payment-method localization, cart recovery flows, and post-purchase upsells to maximize revenue per session.',
      'Develop bundling, subscription/replenishment, and loyalty pricing strategies increasing AOV and 90-day repeat purchase rates.',
      'Coordinate multi-market marketplace expansion, feed hygiene, and inventory forecasting across regional fulfillment partners.',
    ],
    qualifications: [
      '5+ years managing high-volume D2C or B2B e-commerce P&Ls across platforms such as Shopify Plus, Magento, or headless commerce stacks.',
      'Strong analytical fluency in unit margin, cohort LTV, checkout funnel diagnostics, and ERP/OMS integration workflows.',
      'Commercial operator combining visual merchandising instinct with disciplined conversion-rate testing.',
    ],
    deliverables: ['Storefront & Search CRO', 'AOV & Bundling Strategy', 'Checkout Recovery Flows', 'Marketplace Feed Scaling'],
    success:
      'Success means compounding revenue per visitor, elevating checkout completion above industry benchmarks, and growing repeat buyer contribution.',
  },

  // 4. Finance & Business Intelligence (8)
  'Senior Financial Analyst': {
    searchSubtitle: '3-Statement Modeling, Variance Analysis, Unit Economics & Executive Reporting',
    seoTitleSuffix: 'Modeling & Corporate Finance',
    metaDescription:
      'Remote Senior Financial Analyst ($105k–$195k/yr) owning 3-statement financial models, budget-vs-actual variance, unit economics and board packs.',
    overview:
      'As Senior Financial Analyst, you build the financial models, margin analyses, and forward projections that guide capital allocation across Zenith and enterprise client portfolios. You turn raw general-ledger and operational telemetry into clear executive insights.\n\nPartnering closely with department heads and FP&A Leadership, you oversee monthly close variance reviews, headcount/capacity cost modeling, pricing profitability studies, and board-ready financial packages.',
    responsibilities: [
      'Build and maintain dynamic 3-statement financial models (P&L, Balance Sheet, Cash Flow) supporting scenario sensitivity and annual operating plans.',
      'Lead monthly Budget-vs-Actual (BvA) variance analyses with budget owners, surfacing margin drivers, cost overruns, and corrective actions.',
      'Model product/client gross margins, customer payback periods, regional FX impacts, and hiring capacity ROI.',
      'Prepare crisp monthly financial packs, KPI scorecards, and ad-hoc commercial deal evaluations for senior executive leadership.',
    ],
    qualifications: [
      '5+ years in corporate finance, FP&A, investment banking, or Big 4 transaction advisory.',
      'Mastery of Excel/Google Sheets financial modeling best practices, SQL/BI querying, and ERP/accounting systems (NetSuite/QuickBooks/Xero).',
      'Strong business partnering skill—communicating financial trade-offs simply to operational and commercial stakeholders.',
    ],
    deliverables: ['3-Statement Operating Models', 'Monthly BvA Variance Packs', 'Client & Margin Economics', 'Executive KPI Scorecards'],
    success:
      'Success means tightening forecast accuracy within ±3%, accelerating monthly close insights, and sharpening margin discipline across every business unit.',
  },
  'Business Intelligence Manager': {
    searchSubtitle: 'Data Warehouse Modeling, dbt/SQL Pipelines, Looker/Power BI & Self-Serve KPIs',
    seoTitleSuffix: 'BI Dashboards & Data Modeling',
    metaDescription:
      'Remote Business Intelligence Manager ($105k–$195k/yr) building single-source-of-truth dbt warehouses, Power BI/Looker suites and KPI governance.',
    overview:
      'As Business Intelligence Manager, you transform scattered CRM, finance, application, and operational databases into a single, trusted analytics layer. You own metric definitions, semantic data models, and self-service executive dashboards used daily across the business.\n\nYou mentor BI analysts, establish dbt/SQL testing discipline, and eliminate conflicting spreadsheet numbers so leadership can trust every conversion, revenue, and operational SLA metric.',
    responsibilities: [
      'Architect clean Kimball/dimensional data models (Snowflake/BigQuery + dbt) unifying finance, recruitment pipeline, and marketing attribution data.',
      'Build and govern high-adoption executive dashboards in Looker, Power BI, or Tableau with documented metric definitions and row-level security.',
      'Establish automated data-quality tests, freshness alerts, and SLA monitoring preventing silent dashboard breakages.',
      'Partner with department leaders on self-serve analytics training and deep-dive commercial/operational investigations.',
    ],
    qualifications: [
      '5+ years leading Business Intelligence or Analytics Engineering teams using modern cloud warehouses and BI platforms.',
      'Expert command of SQL optimization, dbt modular modeling, dimensional schema design, and executive data visualization craft.',
      'Strong stakeholder alignment skill turning vague metric requests into standardized, company-wide KPI definitions.',
    ],
    deliverables: ['Certified dbt Data Models', 'Executive BI Suites', 'KPI Dictionary & Governance', 'Data Quality Monitoring'],
    success:
      'Success means achieving high daily dashboard adoption across leadership with zero conflicting KPIs and automated trust in every board metric.',
  },
  'Senior Investment Analyst': {
    searchSubtitle: 'Valuation Modeling, Due Diligence, Sector Thesis Research & Portfolio Memos',
    seoTitleSuffix: 'Valuation & Due Diligence',
    metaDescription:
      'Remote Senior Investment Analyst ($105k–$195k/yr) conducting DCF/comps valuation, commercial due diligence, market mapping and investment memos.',
    overview:
      'As Senior Investment Analyst, you perform institutional-grade financial analysis, sector thesis research, and commercial due diligence on strategic investments, M&A targets, and growth capital allocations. Your work equips investment committees with objective upside/downside clarity.\n\nFrom primary industry interviews and cohort data room audits to DCF, LBO, and public/transaction comps modeling, you synthesize complex diligence findings into concise, conviction-backed investment memoranda.',
    responsibilities: [
      'Build granular DCF, trading/precedent comps, and scenario return sensitivity models evaluating prospective investments and strategic acquisitions.',
      'Execute end-to-end commercial due diligence—auditing unit cohorts, customer concentration, pricing power, and competitive moats.',
      'Maintain live sector market maps, macro/capital-market trackers, and quarterly portfolio company KPI performance reviews.',
      'Author structured investment committee memos articulating thesis drivers, structural risks, and concrete diligence conditions.',
    ],
    qualifications: [
      '5+ years in private equity, venture/growth equity, investment banking, corporate development, or institutional asset management.',
      'Rigorous valuation modeling precision, accounting mastery, and track record dissecting SaaS/tech or services unit cohorts.',
      'Progress toward or holding CFA designation or equivalent graduate finance training is strongly valued.',
    ],
    deliverables: ['DCF & Comps Models', 'Commercial Diligence Audits', 'Investment Committee Memos', 'Portfolio KPI Tracking'],
    success:
      'Success means surfacing decisive diligence insights early, protecting capital from hidden structural risks, and underwriting high-conviction opportunities accurately.',
  },
  'Risk Management Consultant': {
    searchSubtitle: 'Enterprise Risk Frameworks, Operational Controls, Stress Testing & Mitigation',
    seoTitleSuffix: 'Enterprise Risk & Controls',
    metaDescription:
      'Remote Risk Management Consultant ($105k–$195k/yr) designing enterprise risk registers, third-party vendor controls, stress tests and mitigation plans.',
    overview:
      'As Risk Management Consultant, you help Zenith and enterprise clients identify, quantify, and mitigate financial, operational, cyber, and third-party vendor risks before they disrupt business continuity. You build practical governance frameworks balanced with commercial agility.\n\nWorking closely with executive leadership, legal, and operations, you establish live risk registers, key risk indicators (KRIs), scenario stress tests, and business-continuity playbooks.',
    responsibilities: [
      'Facilitate enterprise risk assessments across strategic, operational, third-party vendor, FX/liquidity, and cyber-resilience domains.',
      'Design quantitative risk scoring matrices, Key Risk Indicators (KRIs), and escalation thresholds integrated into executive governance packs.',
      'Conduct vendor due-diligence reviews and stress-test business continuity / disaster recovery plans across remote global operations.',
      'Recommend pragmatic internal controls and insurance/hedging mitigations tracked through remediation sign-off.',
    ],
    qualifications: [
      '5+ years in enterprise risk management (ERM), Big 4 risk advisory, financial risk, or operational control consulting.',
      'Deep familiarity with ISO 31000, COSO ERM frameworks, third-party risk management (TPRM), and operational resilience standards.',
      'Clear executive communication style framing risk quantitatively in business impact rather than abstract compliance jargon.',
    ],
    deliverables: ['Enterprise Risk Registers', 'KRI & Threshold Dashboards', 'Vendor TPRM Audits', 'Continuity Stress Testing'],
    success:
      'Success means closing material operational blind spots proactively and giving leadership reliable early-warning visibility across global risk exposures.',
  },
  'Senior Compliance Officer': {
    searchSubtitle: 'Multi-Jurisdiction Regulatory Compliance, AML/KYC, Policy & Audit Readiness',
    seoTitleSuffix: 'Regulatory Compliance & AML',
    metaDescription:
      'Remote Senior Compliance Officer ($105k–$195k/yr) overseeing multi-region regulatory compliance, policy governance, AML/KYC checks and audit controls.',
    overview:
      'As Senior Compliance Officer, you safeguard corporate integrity across international labor, financial, privacy, and industry regulations spanning US, UK, EU, Singapore, and Canadian operations. You translate statutory rules into clear, enforceable operational policies and monitoring controls.\n\nYou oversee compliance training, third-party due diligence, regulatory change tracking, and external audit responses while maintaining responsive escalation channels.',
    responsibilities: [
      'Maintain corporate compliance policies covering anti-bribery/FCPA, AML/KYC vendor verification, cross-border contractor classification, and data privacy.',
      'Track regulatory updates across key operating jurisdictions and translate legal changes into updated SOPs and control checklists.',
      'Manage internal compliance monitoring, incident/whistleblower triage investigations, and regulator/partner compliance questionnaires.',
      'Design annual mandatory employee/contractor compliance training modules and track 100% completion records for external audits.',
    ],
    qualifications: [
      '5+ years in corporate compliance, regulatory governance, financial/HR compliance, or legal-risk operations.',
      'Strong command of international regulatory frameworks (GDPR, AML/KYC, US/UK employment & anti-corruption standards).',
      'High ethical backbone, thorough documentation habits, and calm investigative rigor.',
    ],
    deliverables: ['Policy & SOP Library', 'Regulatory Horizon Scans', 'Vendor & KYC Verification', 'Audit Response Packs'],
    success:
      'Success means passing partner and statutory compliance audits cleanly with zero material findings and seamless regional regulatory adherence.',
  },
  'Treasury Manager': {
    searchSubtitle: 'Global Cash Liquidity, Multi-Currency FX, Banking Ops & Working Capital',
    seoTitleSuffix: 'Global Liquidity & FX Ops',
    metaDescription:
      'Remote Treasury Manager ($105k–$195k/yr) managing multi-currency liquidity forecasting, banking partners, FX hedging and international payout rails.',
    overview:
      'As Treasury Manager, you manage global cash visibility, multi-currency banking infrastructure, working-capital efficiency, and foreign-exchange exposure across North American, European, and APAC entities. You ensure international payroll, contractor disbursements, and vendor settlements clear reliably and cost-effectively.\n\nCollaborating closely with Finance Leadership and Accounting, you optimize idle cash yields, negotiate banking fees, and maintain tight treasury payment controls.',
    responsibilities: [
      'Own daily global cash positioning and rolling 13-week direct cash-flow forecasts across USD, GBP, EUR, SGD, and CAD accounts.',
      'Manage international banking relationships, payment rails (ACH, SEPA, FAST, SWIFT), and FX conversion/hedging execution minimizing spread leakage.',
      'Enforce dual-authorization treasury payment controls, bank-account entitlement audits, and fraud-prevention protocols.',
      'Partner with Accounting and FP&A on working-capital optimization, intercompany funding flows, and short-term liquidity yield strategies.',
    ],
    qualifications: [
      '5+ years in corporate treasury, international cash management, or multi-currency corporate finance.',
      'Deep expertise in 13-week cash forecasting, global banking/FX operations, TMS/ERP banking integrations, and treasury internal controls.',
      'CTP (Certified Treasury Professional) credential or equivalent international corporate treasury track record preferred.',
    ],
    deliverables: ['13-Week Liquidity Forecasts', 'Multi-Currency FX Control', 'Global Banking Fee Optimization', 'Treasury Approval Controls'],
    success:
      'Success means achieving >98% cash-forecast accuracy, cutting international FX/wire fees substantially, and ensuring uninterrupted on-time global settlements.',
  },
  'Financial Planning & Analysis Lead': {
    searchSubtitle: 'Annual Operating Plans, Rolling Forecasts, Strategic Scenario Modeling & Board KPIs',
    seoTitleSuffix: 'FP&A & Operating Plans',
    metaDescription:
      'Remote FP&A Lead ($105k–$195k/yr) directing annual budgets, rolling forecasts, executive board reporting and strategic SaaS/services financial modeling.',
    overview:
      'As Financial Planning & Analysis (FP&A) Lead, you run the company-wide planning cadence—uniting department leaders around disciplined annual operating plans, rolling quarterly re-forecasts, and forward-looking strategic modeling.\n\nActing as a strategic co-pilot to the CFO/COO and functional VPs, you turn financial trends into clear capital-allocation decisions, headcount pacing guardrails, and investor/board-grade reporting.',
    responsibilities: [
      'Lead annual bottom-up budgeting and monthly/quarterly rolling forecast cycles across revenue, COGS, headcount, and OpEx.',
      'Partner directly with GTM, Engineering, and Operations VPs to manage department budgets, ROI business cases, and hiring trade-offs.',
      'Build executive board decks, investor reporting packages, and long-range (3–5 year) strategic financial scenario models.',
      'Modernize FP&A tooling (Adaptive, Anaplan, Pigment, or structured BI-connected models) automating actuals ingestion and variance drill-downs.',
    ],
    qualifications: [
      '6+ years progressive FP&A experience, including leading annual budgeting and executive/board reporting cadences.',
      'Advanced financial modeling mastery, GAAP/IFRS fluency, and strong command of planning platforms and SQL/BI data.',
      'Proactive executive partner who challenges assumptions constructively and sharpens company-wide ROI.',
    ],
    deliverables: ['Annual Operating Plan', 'Rolling Quarterly Forecasts', 'Board & Executive Packs', 'Department Headcount Pacing'],
    success:
      'Success means delivering predictable quarterly financial performance, shortening planning cycles, and empowering functional leaders with real-time margin clarity.',
  },
  'Senior Tax Consultant': {
    searchSubtitle: 'Cross-Border Corporate Tax, Transfer Pricing, Indirect Tax & Filing Strategy',
    seoTitleSuffix: 'International Tax Advisory',
    metaDescription:
      'Remote Senior Tax Consultant ($105k–$195k/yr) advising on cross-border corporate tax compliance, transfer pricing, VAT/GST and entity structuring.',
    overview:
      'As Senior Tax Consultant, you navigate complex cross-border corporate tax, indirect tax (Sales Tax/VAT/GST), withholding obligations, and contractor/permanent-establishment considerations across North America, Europe, and APAC.\n\nYou partner closely with Finance, Legal, and external CPA/tax counsel to optimize effective tax rate efficiency, maintain clean transfer-pricing documentation, and guarantee timely statutory compliance.',
    responsibilities: [
      'Manage multi-jurisdiction corporate income, payroll, and indirect tax compliance calendars alongside regional external tax advisors.',
      'Assess permanent-establishment (PE) risk, withholding tax treaties, and cross-border remote workforce tax implications proactively.',
      'Support transfer-pricing documentation, R&D tax credit substantiation, and quarterly GAAP/IFRS tax provision workpapers.',
      'Advise commercial and treasury teams on contract structure tax impacts ahead of new country expansions or enterprise deals.',
    ],
    qualifications: [
      '5+ years in corporate international tax, Big 4 tax consulting, or multi-entity global accounting.',
      'Strong technical grounding in cross-border tax treaties, US/UK/international corporate & indirect tax rules, and tax provisioning.',
      'CPA, EA, CTA, or equivalent recognized tax/accounting credential strongly valued.',
    ],
    deliverables: ['Multi-Region Tax Calendars', 'PE & Treaty Risk Memos', 'Transfer Pricing Workpapers', 'Indirect Tax Governance'],
    success:
      'Success means achieving 100% on-time statutory filings, preventing unexpected PE/withholding penalties, and identifying legitimate global tax efficiencies.',
  },

  // 5. Operations & HR Leadership (8)
  'Senior Operations Manager': {
    searchSubtitle: 'Multi-Team Delivery Workflows, SLA Attainment, Capacity Planning & Quality Control',
    seoTitleSuffix: 'Delivery Ops & Capacity',
    metaDescription:
      'Remote Senior Operations Manager ($90k–$175k/yr) optimizing multi-team delivery workflows, capacity planning, QA audits and client SLA attainment.',
    overview:
      'As Senior Operations Manager, you keep day-to-day global delivery operations running like clockwork. You manage cross-regional team capacity, standardize operating procedures, troubleshoot service escalations, and drive continuous operational quality across client accounts.\n\nReporting to executive operations leadership, you coach team leads, automate repetitive manual handoffs, and maintain clear real-time visibility into turnaround times and productivity KPIs.',
    responsibilities: [
      'Manage daily/weekly workload balancing, coverage schedules, and capacity utilization across distributed international delivery teams.',
      'Author, refine, and audit operational SOPs ensuring repeatable quality standards, fast onboarding, and zero dropped client handoffs.',
      'Monitor live SLA turnaround metrics, QA error rates, and customer satisfaction scores, intervening rapidly when queues back up.',
      'Lead cross-functional tooling improvements (CRM, ticketing, project trackers) reducing administrative friction across teams.',
    ],
    qualifications: [
      '5+ years managing multi-team service operations, B2B shared services, or distributed remote delivery teams.',
      'Strong operational analytics habits—comfortable building capacity models, SLA dashboards, and root-cause corrective plans.',
      'Hands-on people leadership balancing high accountability with empathetic coaching.',
    ],
    deliverables: ['Capacity & Coverage Models', 'Audited Operational SOPs', 'Live SLA & QA Scorecards', 'Workflow Friction Removal'],
    success:
      'Success means sustaining >97% SLA compliance, raising team utilization smoothly without burnout, and visibly elevating client delivery satisfaction.',
  },
  'Director of Remote Workforce Management': {
    searchSubtitle: 'Distributed Operating Models, Time-Zone Orchestration, Async Culture & Productivity',
    seoTitleSuffix: 'Distributed Workforce Strategy',
    metaDescription:
      'Remote Director of Remote Workforce Management ($90k–$175k/yr) scaling asynchronous operations, distributed staffing productivity and global governance.',
    overview:
      'As Director of Remote Workforce Management, you architect the operating playbook that makes 100% distributed, multi-continent teams outperform co-located offices. You standardize asynchronous communication norms, follow-the-sun shift coverage, remote performance accountability, and cross-border onboarding.\n\nYou partner closely with Operations, HR, and IT Security to monitor remote workforce health, compliance, and productivity across 30+ countries.',
    responsibilities: [
      'Design global remote workforce operating policies—covering async documentation standards, meeting hygiene, time-zone overlap windows, and SLA norms.',
      'Build multi-timezone scheduling, follow-the-sun handoff protocols, and real-time workforce adherence tracking across global delivery pods.',
      'Partner with IT and Compliance on remote workstation security readiness, EOR/contractor onboarding flows, and regional labor alignment.',
      'Track distributed productivity, turnover drivers, and manager enablement scores, coaching leaders on outcome-based remote management.',
    ],
    qualifications: [
      '7+ years leading distributed operations, global WFM, or remote-first workforce strategy at scale across multiple continents.',
      'Deep expertise in Workforce Management (WFM) forecasting, async collaboration tooling, and cross-border remote labor practices.',
      'Clear strategic communicator adept at turning distributed complexity into calm operational cadence.',
    ],
    deliverables: ['Async Operating Playbooks', 'Follow-the-Sun Scheduling', 'Global Remote Onboarding', 'Productivity & Retention KPIs'],
    success:
      'Success means eliminating time-zone bottlenecks, boosting distributed manager effectiveness, and improving retention across remote hubs worldwide.',
  },
  'Senior HR Business Partner': {
    searchSubtitle: 'Strategic Talent Advisory, Performance Calibration, Org Design & Employee Relations',
    seoTitleSuffix: 'People Strategy & HRBP',
    metaDescription:
      'Remote Senior HR Business Partner ($90k–$175k/yr) advising executives on org design, performance calibration, retention and international ER.',
    overview:
      'As Senior HR Business Partner (HRBP), you serve as the trusted people advisor to functional VPs and global directors. You align workforce structure, leadership coaching, performance cycles, succession planning, and sensitive employee-relations resolutions with strategic business goals.\n\nOperating across international hubs, you diagnose organizational friction early, champion equitable compensation calibration, and help leaders scale high-performing distributed teams.',
    responsibilities: [
      'Partner with department executives on quarterly headcount planning, org-design restructuring, role leveling, and succession pipelines.',
      'Facilitate company-wide performance review cycles, merit/promotion calibrations, and targeted executive leadership coaching.',
      'Advise managers and handle complex, sensitive employee relations cases, PIPs, and policy investigations with fairness and regional compliance.',
      'Synthesize attrition, eNPS, and engagement analytics into proactive retention interventions tailored by department and region.',
    ],
    qualifications: [
      '6+ years progressive HR Business Partner experience supporting global, remote, or fast-scaling technology/professional teams.',
      'Strong working knowledge of international employment practices (US, UK, EU, APAC/Canada) and executive coaching frameworks.',
      'High discretion, sound judgment under ambiguity, and ability to balance employee advocacy with commercial business needs.',
    ],
    deliverables: ['Headcount & Org Blueprints', 'Calibration & Succession Cycles', 'Compliant ER Resolutions', 'Department Retention Plans'],
    success:
      'Success means lifting leadership bench strength, cutting regrettable attrition across key divisions, and driving equitable, high-trust performance culture.',
  },
  'Talent Acquisition Lead': {
    searchSubtitle: 'Full-Cycle Executive/Tech Recruiting, Sourcing Pipelines, ATS Ops & Employer Brand',
    seoTitleSuffix: 'Global Recruiting & Sourcing',
    metaDescription:
      'Remote Talent Acquisition Lead ($90k–$175k/yr) scaling global sourcing pipelines, structured interviewing, ATS workflows and offer conversion.',
    overview:
      'As Talent Acquisition Lead, you own the end-to-end global recruiting engine—from strategic passive-candidate sourcing and structured competency scorecards to offer negotiation and candidate experience. You ensure every Zenith hire meets rigorous vetting standards without dragging out time-to-fill.\n\nYou oversee ATS pipeline analytics, calibrate recruiters and hiring managers across time zones, and keep candidates informed reliably within our 3–5 business day review commitment.',
    responsibilities: [
      'Design and optimize structured recruiting workflows, intake calibrations, rubric-based interview scorecards, and SLA tracking across all open requisitions.',
      'Lead proactive multi-channel sourcing strategies (LinkedIn Recruiter, GitHub/boolean sourcing, talent communities, referral programs) for hard-to-fill roles.',
      'Track and tighten core funnel metrics—pass-through rates, time-to-fill, source quality, candidate NPS, and offer acceptance rates.',
      'Train hiring managers on bias-free structured interviewing and manage competitive compensation offer positioning with HR/Finance.',
    ],
    qualifications: [
      '5+ years leading full-cycle international technical, executive, or corporate recruiting across multiple regions.',
      'Hands-on mastery of modern ATS platforms, boolean/passive sourcing, structured scorecard design, and recruitment funnel analytics.',
      'Candidate-centric operator obsessive about transparent communication, quality of hire, and hiring-manager alignment.',
    ],
    deliverables: ['Structured Interview Scorecards', 'Global Sourcing Pipelines', 'Funnel & Time-to-Fill KPIs', 'High-Touch Offer Closing'],
    success:
      'Success means beating target time-to-fill SLAs across senior requisitions while sustaining >90% offer acceptance and high 1-year hire quality.',
  },
  'Organizational Development Consultant': {
    searchSubtitle: 'Org Architecture, Leadership Capability, Culture Diagnostics & Team Effectiveness',
    seoTitleSuffix: 'Org Design & Culture',
    metaDescription:
      'Remote Organizational Development Consultant ($90k–$175k/yr) leading org diagnostics, leadership architecture, competency models and culture change.',
    overview:
      'As Organizational Development (OD) Consultant, you evaluate how structure, leadership habits, decision rights, and incentives shape organizational performance—and redesign them for scale. You partner with C-suite and HR leaders on structural transformations, leadership assessments, and competency frameworks.\n\nUsing empirical organizational diagnostics and structured facilitation, you eliminate siloed bottlenecks and build resilient, high-trust remote culture across global teams.',
    responsibilities: [
      'Conduct organizational health diagnostics, span-of-control audits, and decision-rights mapping across scaling departments.',
      'Design company-wide role leveling, career architecture, and behavioral leadership competency frameworks.',
      'Facilitate executive team effectiveness offsites, conflict alignment workshops, and post-merger or structural integration plans.',
      'Partner with People Analytics to link OD interventions directly to manager effectiveness scores, team velocity, and retention.',
    ],
    qualifications: [
      '6+ years in Organizational Development, I/O Psychology, or Human Capital consulting for distributed or enterprise organizations.',
      'Proven mastery of org-design frameworks, leadership psychometric/360 diagnostics, and executive facilitation.',
      'Insightful systems thinker who translates human dynamics into clear, practical structural interventions.',
    ],
    deliverables: ['Org Health & Span Audits', 'Career & Leveling Frameworks', 'Executive Alignment Workshops', 'Decision-Rights Charters'],
    success:
      'Success means clarifying cross-functional ownership, accelerating leadership readiness, and lifting measurable organizational health scores.',
  },
  'Senior Learning & Development Specialist': {
    searchSubtitle: 'Corporate Academies, Onboarding Curricula, Leadership Training & LMS Analytics',
    seoTitleSuffix: 'L&D Curricula & Enablement',
    metaDescription:
      'Remote Senior L&D Specialist ($90k–$175k/yr) building global remote onboarding academies, leadership programs, LMS tracks and skill ROI metrics.',
    overview:
      'As Senior Learning & Development (L&D) Specialist, you design scalable learning ecosystems that accelerate employee ramp time, sharpen leadership capability, and close emerging technical and commercial skill gaps across global remote teams.\n\nYou blend instructional design rigor with modern asynchronous micro-learning, live cohort workshops, and Kirkpatrick learning-impact measurement.',
    responsibilities: [
      'Conduct annual company-wide skills-gap analyses with functional leaders to prioritize technical, commercial, and manager academies.',
      'Design engaging blended learning tracks (async LMS modules, job aids, live virtual simulations) slashing new-hire time-to-productivity.',
      'Deliver and curate flagship Manager Effectiveness programs equipping leaders to coach, delegate, and evaluate remote staff fairly.',
      'Measure training completion, knowledge transfer, and downstream performance/promotion lift using structured L&D analytics.',
    ],
    qualifications: [
      '5+ years in instructional design, corporate L&D program management, or distributed enterprise enablement.',
      'Fluency with modern LMS/authoring platforms (Articulate 360, Rise, TalentLMS/Docebo) and adult-learning measurement frameworks.',
      'Engaging facilitator capable of keeping virtual cohorts interactive and directly tied to daily job realities.',
    ],
    deliverables: ['Skills-Gap Blueprints', 'Async Onboarding Academies', 'Manager Enablement Tracks', 'Learning Impact Metrics'],
    success:
      'Success means reducing new-hire ramp time by 25%+ and earning consistently high satisfaction and behavioral application scores across programs.',
  },
  'Employee Experience Manager': {
    searchSubtitle: 'Lifecycle Engagement, Pulse Listening, Recognition Programs & Remote Wellbeing',
    seoTitleSuffix: 'Engagement & Lifecycle UX',
    metaDescription:
      'Remote Employee Experience Manager ($90k–$175k/yr) shaping distributed onboarding moments, eNPS pulse listening, recognition and retention programs.',
    overview:
      'As Employee Experience Manager, you treat the internal employee journey with the rigor of a flagship product—crafting cohesive milestones from offer-signed pre-boarding through career growth, recognition, and alumni transitions across 30+ countries.\n\nYou run structured listening programs (eNPS and lifecycle pulses), partner with regional leads on inclusive remote rituals, and translate candid employee feedback into concrete workplace improvements.',
    responsibilities: [
      'Own continuous employee listening architecture—running onboarding, quarterly pulse, and exit surveys to spot friction across regions.',
      'Design high-touch distributed onboarding experiences, virtual cultural rituals, and peer-recognition programs driving belonging across time zones.',
      'Audit and simplify internal HR self-service touchpoints, benefit communications, and milestone celebrations worldwide.',
      'Track eNPS, belonging indices, and 90-day retention metrics, driving action-planning follow-through with department managers.',
    ],
    qualifications: [
      '5+ years in Employee Experience, Internal Culture/Engagement, or People Operations inside remote-first or international companies.',
      'Strong survey-design analytics, program project management, and empathetic cross-cultural communication fluency.',
      'Creative, execution-focused builder who turns survey insights into visible policy and ritual upgrades.',
    ],
    deliverables: ['eNPS & Pulse Listening', 'Day-1 to Day-90 Journeys', 'Global Recognition Programs', 'Manager Action Toolkits'],
    success:
      'Success means lifting eNPS and 90-day onboarding satisfaction scores while lowering early-tenure voluntary turnover.',
  },
  'Workforce Analytics Lead': {
    searchSubtitle: 'People Analytics, Attrition Modeling, Comp Equity Audits & Headcount Forecasting',
    seoTitleSuffix: 'People Analytics & Modeling',
    metaDescription:
      'Remote Workforce Analytics Lead ($90k–$175k/yr) delivering attrition prediction, pay-equity audits, recruiting funnel analytics and headcount models.',
    overview:
      'As Workforce Analytics Lead, you bring rigorous statistical and BI discipline to talent strategy—answering critical questions around hiring efficiency, regrettable turnover drivers, compensation parity, and organizational span health.\n\nPartnering with HR Leadership, Finance, and Talent Acquisition, you build privacy-compliant executive dashboards and predictive workforce models that optimize global talent investment.',
    responsibilities: [
      'Unify HRIS, ATS, engagement, and performance datasets to power live executive People Analytics dashboards across global regions.',
      'Conduct statistical pay-equity audits, promotion-velocity analyses, and adverse-impact checks safeguarding fair compensation.',
      'Build predictive attrition models and headcount/hiring-capacity forecasts tied directly into annual FP&A budgets.',
      'Enforce strict PII anonymization, aggregation thresholds, and GDPR privacy safeguards across all workforce reporting.',
    ],
    qualifications: [
      '5+ years in People Analytics, Workforce Planning, or Data Science/BI within mid-to-large international organizations.',
      'Strong command of SQL, Python/R statistical modeling, HRIS/ATS schemas (Workday/BambooHR/Greenhouse), and BI visualization.',
      'High ethical stewardship over sensitive employee data paired with compelling executive insight storytelling.',
    ],
    deliverables: ['People KPI Dashboards', 'Pay Equity & Parity Audits', 'Attrition Risk Modeling', 'Headcount Plan Analytics'],
    success:
      'Success means enabling proactive retention and equitable comp decisions backed by trusted, privacy-safe workforce intelligence.',
  },

  // 6. Specialized Consulting Roles (8)
  'Senior Management Consultant': {
    searchSubtitle: 'Corporate Strategy, Operating Model Turnaround, Market Entry & C-Suite Advisory',
    seoTitleSuffix: 'Corporate Strategy Advisory',
    metaDescription:
      'Remote Senior Management Consultant ($110k–$250k/yr) advising C-suite clients on corporate strategy, market entry, P&L turnaround and execution.',
    overview:
      'As Senior Management Consultant, you advise enterprise executives on their highest-stakes strategic, commercial, and operational challenges—structuring ambiguous problems quickly, validating hypotheses with hard market data, and guiding pragmatic implementation.\n\nOperating across diverse international client engagements on flexible remote contract terms, you lead client workstreams, deliver board-ready strategy decks, and drive measurable P&L and operating-model gains.',
    responsibilities: [
      'Structure complex executive problems using MECE issue trees, commercial market sizing, and granular operational/financial diagnostics.',
      'Lead client interviews, competitive benchmarking, and capability gap analyses translating findings into prioritized strategic options.',
      'Author crisp C-suite steering decks, investment business cases, and 100-day value-creation implementation roadmaps.',
      'Coach client workstream owners through execution governance, milestone tracking, and quantified value realization.',
    ],
    qualifications: [
      '6+ years in top-tier management consulting or internal corporate strategy leading multi-workstream client engagements.',
      'Exceptional structured problem-solving, financial/market modeling, and pyramid-principle executive slide & memo writing.',
      'Adaptable consultant presence winning immediate executive trust across industries in remote engagements.',
    ],
    deliverables: ['MECE Diagnostic Frameworks', 'C-Suite Strategy Decks', 'Commercial Value Cases', '100-Day Execution Plans'],
    success:
      'Success means delivering crystal-clear strategic recommendations that client boards approve and executing measurable revenue or margin lift.',
  },
  'Digital Transformation Consultant': {
    searchSubtitle: 'Tech Stack Audits, Cloud/AI Workflow Redesign, Vendor Selection & Implementation',
    seoTitleSuffix: 'Cloud & Workflow Redesign',
    metaDescription:
      'Remote Digital Transformation Consultant ($110k–$250k/yr) guiding tech stack rationalization, cloud/AI workflows, vendor RFPs and rollout ROI.',
    overview:
      'As Digital Transformation Consultant, you help client organizations modernize fragmented legacy processes into connected digital workflows. From mapping current-state tech debt and running objective vendor RFPs to orchestrating API/ERP rollouts, you keep transformations anchored in business value.\n\nYou partner closely with client IT, Operations, and Finance stakeholders across remote workstreams so technology investments pay back quickly in cycle speed and customer experience.',
    responsibilities: [
      'Map current-state systems, manual spreadsheet bottlenecks, and data silos across sales, finance, and service delivery functions.',
      'Author target-state digital blueprints, build-vs-buy RFPs, vendor evaluation scorecards, and phased TCO/ROI models.',
      'Guide cross-functional pilot deployments integrating CRM, ERP, low-code automation, and AI-assisted service workflows.',
      'Establish governance KPIs tracking user adoption, error reduction, and operational cost-to-serve improvements post-launch.',
    ],
    qualifications: [
      '5+ years in technology/digital consulting, enterprise architecture advisory, or systems-integration delivery.',
      'Broad cross-platform fluency spanning modern SaaS/cloud stacks, REST APIs, RPA/workflow automation, and Agile rollout management.',
      'Clear communicator fluent with both C-suite budget holders and hands-on engineering teams.',
    ],
    deliverables: ['Tech Stack Rationalization', 'Vendor RFP Scorecards', 'Target-State Blueprints', 'Automation ROI Tracking'],
    success:
      'Success means retiring redundant legacy tools, cutting manual process hours sharply, and delivering smooth, budget-disciplined modernizations.',
  },
  'Process Improvement Specialist': {
    searchSubtitle: 'Lean Six Sigma, BPMN Workflow Mapping, Bottleneck Elimination & Automation',
    seoTitleSuffix: 'Lean Six Sigma & BPMN',
    metaDescription:
      'Remote Process Improvement Specialist ($110k–$250k/yr) eliminating operational waste via Lean Six Sigma, BPMN mapping and workflow redesign.',
    overview:
      'As Process Improvement Specialist, you diagnose hidden operational friction, rework loops, and cycle-time delays—redesigning core business workflows using Lean, Six Sigma, and modern workflow automation. You turn chaotic ad-hoc operations into predictable, measurable systems.\n\nWorking directly with frontline operators and executive sponsors, you baseline process telemetry, run root-cause Kaizen sprints, and embed control plans so gains stick permanently.',
    responsibilities: [
      'Conduct time-motion, value-stream, and BPMN 2.0 workflow mapping to expose handoff delays, defect rates, and unnecessary approval loops.',
      'Lead root-cause statistical analyses (Fishbone, Pareto, 5-Whys, SPC control charts) sizing cost-of-poor-quality savings.',
      'Redesign streamlined SOPs and partner with Systems/Ops engineers to automate repetitive validation, routing, and reporting steps.',
      'Train operational supervisors on daily visual management and ongoing KPI control charts sustaining 6-month post-project gains.',
    ],
    qualifications: [
      '5+ years leading Lean Six Sigma, operational excellence (OpEx), or business process re-engineering engagements.',
      'Lean Six Sigma Black Belt / Green Belt certification or equivalent quantitative continuous-improvement track record.',
      'Pragmatic collaborator who earns frontline buy-in rather than imposing theoretical processes.',
    ],
    deliverables: ['Value-Stream & BPMN Maps', 'Root-Cause Waste Audits', 'Streamlined SOP Controls', 'Cycle-Time Reduction KPIs'],
    success:
      'Success means cutting end-to-end process cycle times and defect rates by 25–40% while improving frontline clarity and throughput.',
  },
  'Senior Business Analyst': {
    searchSubtitle: 'Requirements Engineering, User Stories, Acceptance Criteria & Data Gap Analysis',
    seoTitleSuffix: 'Requirements & Systems Analysis',
    metaDescription:
      'Remote Senior Business Analyst ($110k–$250k/yr) translating stakeholder goals into crisp BRDs, Jira epics, process flows and UAT sign-offs.',
    overview:
      'As Senior Business Analyst, you bridge business stakeholders and engineering/delivery teams—eliminating ambiguity before a single line of code or configuration is built. You uncover edge cases, document crystal-clear functional requirements, model data flows, and guide User Acceptance Testing (UAT).\n\nYour precision across Jira epics, acceptance criteria, and stakeholder workshops prevents costly scope creep and keeps distributed technical releases predictable.',
    responsibilities: [
      'Facilitate discovery workshops with business sponsors, operations leads, and end users to elicit and challenge true functional requirements.',
      'Produce unambiguous BRDs, process state diagrams, API/data field mappings, and Gherkin-style acceptance criteria inside Jira and Confluence.',
      'Analyze SQL/operational datasets to validate business rules, edge cases, and legacy-to-new data migration mapping.',
      'Coordinate UAT test plans, triage defect severity with QA and engineers, and secure formal stakeholder release sign-offs.',
    ],
    qualifications: [
      '5+ years as a Senior Business Analyst or Technical Product Analyst on enterprise software, ERP/CRM, or data-platform programs.',
      'Strong fluency in SQL querying, BPMN/UML flow modeling, Jira backlog grooming, and structured UAT governance.',
      'Relentless attention to edge cases paired with clear, diplomatic cross-functional communication.',
    ],
    deliverables: ['BRDs & User Story Epics', 'Data & API Field Mappings', 'BPMN Edge-Case Diagrams', 'UAT Plans & Sign-Offs'],
    success:
      'Success means slashing requirement rework defects by 50%+ and ensuring engineering sprints ship exactly what business users need.',
  },
  'IT Strategy Consultant': {
    searchSubtitle: 'CIO Advisory, Enterprise IT Governance, Modernization Portfolio & FinOps',
    seoTitleSuffix: 'CIO Advisory & IT Governance',
    metaDescription:
      'Remote IT Strategy Consultant ($110k–$250k/yr) advising CIOs on technology portfolios, IT operating models, security posture and vendor strategy.',
    overview:
      'As IT Strategy Consultant, you partner with CIOs, CTOs, and enterprise leaders to align IT spending, architecture standards, cybersecurity investment, and organizational operating models with business priorities. You cut through vendor hype with objective capability and TCO benchmarks.\n\nFrom portfolio rationalization and cloud-exit/adoption economics to ITIL/Agile service operating models, you build actionable IT roadmaps that raise reliability while optimizing total cost of ownership.',
    responsibilities: [
      'Benchmark client IT capability maturity, application-portfolio TCO, and technical debt against industry peer cohorts.',
      'Design IT target operating models (product-vs-project funding, platform teams, sourcing mix, and ITIL/SRE governance).',
      'Lead strategic vendor assessments, license rationalization reviews, and multi-year CapEx/OpEx technology investment roadmaps.',
      'Present objective risk-adjusted IT board recommendations reconciling innovation velocity with regulatory and cyber resilience.',
    ],
    qualifications: [
      '6+ years in IT strategy consulting, CIO office advisory, or enterprise IT architecture leadership.',
      'Broad command of enterprise infrastructure, SaaS/ERP landscapes, FinOps, cybersecurity governance (NIST/ISO), and sourcing models.',
      'Executive advisory polish translating complex IT trade-offs into crisp financial and risk narratives.',
    ],
    deliverables: ['App Portfolio TCO Audits', 'Target IT Operating Models', 'Vendor & Sourcing Plans', 'CIO Board Roadmaps'],
    success:
      'Success means eliminating redundant IT spend while accelerating high-value digital initiatives and strengthening enterprise governance.',
  },
  'Customer Experience Consultant': {
    searchSubtitle: 'Journey Mapping, Voice-of-Customer (VoC), Service Blueprints & NPS Lift',
    seoTitleSuffix: 'Journey Mapping & VoC',
    metaDescription:
      'Remote Customer Experience Consultant ($110k–$250k/yr) redesigning omnichannel customer journeys, VoC programs, service blueprints and NPS retention.',
    overview:
      'As Customer Experience (CX) Consultant, you uncover where customers experience friction across marketing, onboarding, support, and renewal—and redesign end-to-end service blueprints that turn detractors into promoters. You connect Voice-of-Customer (VoC) sentiment directly to revenue retention.\n\nCollaborating across Product, Support, Sales, and Ops, you quantify how fixing top journey pain points reduces support cost-to-serve and lifts NPS, CSAT, and Customer Effort Score (CES).',
    responsibilities: [
      'Map end-to-end omnichannel customer journeys and backstage service blueprints exposing handoff breaks, wait times, and expectation gaps.',
      'Design closed-loop Voice-of-Customer (NPS, CSAT, CES) listening frameworks tying verbatim themes to operational root causes.',
      'Redesign proactive onboarding, self-service knowledge bases, and escalation recovery playbooks reducing customer effort.',
      'Quantify the commercial ROI of CX investments through churn reduction, support-ticket deflection, and expansion propensity modeling.',
    ],
    qualifications: [
      '5+ years in Customer Experience consulting, Service Design, or CX transformation leadership across B2B or high-touch service brands.',
      'Proven command of journey mapping, Qualtrics/Medallia/VoC text analytics, service-blueprint workshops, and retention ROI modeling.',
      'Empathetic customer advocate skilled at mobilizing operations, product, and support leaders around unified service standards.',
    ],
    deliverables: ['End-to-End Journey Maps', 'Closed-Loop VoC Programs', 'Service Recovery Blueprints', 'NPS & Deflection ROI'],
    success:
      'Success means lifting NPS/CSAT scores measurably, lowering repeat support contact rates, and strengthening customer renewal loyalty.',
  },
  'Supply Chain Optimization Expert': {
    searchSubtitle: 'S&OP Forecasting, Inventory Modeling, Procurement Flows & Logistics Resilience',
    seoTitleSuffix: 'S&OP, Inventory & Logistics',
    metaDescription:
      'Remote Supply Chain Optimization Expert ($110k–$250k/yr) optimizing S&OP demand planning, safety-stock modeling, freight routing and supplier risk.',
    overview:
      'As Supply Chain Optimization Expert, you help global enterprises balance inventory capital efficiency, fulfillment speed, and multi-tier supplier resilience. You optimize Sales & Operations Planning (S&OP), safety-stock algorithms, carrier/lane economics, and single-source supply risk.\n\nLeveraging ERP telemetry and quantitative network modeling, you eliminate costly stockouts and working-capital tie-ups across international procurement and logistics networks.',
    responsibilities: [
      'Redesign monthly S&OP demand-supply balancing cadences incorporating statistical demand forecasting, lead-time variability, and supplier capacity.',
      'Optimize multi-echelon safety stock, reorder points, and SKU rationalization—freeing trapped working capital without hurting OTIF fulfillment.',
      'Analyze freight, customs, and 3PL lane spend to consolidate carriers, re-route bottlenecks, and build dual-sourcing contingency buffers.',
      'Implement live supply-chain control-tower KPIs tracking On-Time In-Full (OTIF), cash-to-cash cycle, and supplier defect rates.',
    ],
    qualifications: [
      '6+ years in supply chain strategy consulting, global S&OP planning, or network/inventory optimization.',
      'Strong quantitative command of inventory optimization math, ERP/WMS/TMS workflows (SAP/NetSuite/Kinaxis), and SQL/Python/Excel solver modeling.',
      'APICS CSCP / CPIM credential or proven international multi-node logistics turnaround track record preferred.',
    ],
    deliverables: ['S&OP Cadence Redesign', 'Safety-Stock Optimization', '3PL & Carrier Economics', 'Supplier Dual-Sourcing Plans'],
    success:
      'Success means raising OTIF fulfillment above 98% while freeing 15–25% of excess working capital tied up in suboptimal inventory.',
  },
  'Senior Data Privacy Consultant': {
    searchSubtitle: 'GDPR/CCPA Governance, DPIA Assessments, RoPA Mapping & Cross-Border Transfers',
    seoTitleSuffix: 'GDPR, CCPA & Privacy Ops',
    metaDescription:
      'Remote Senior Data Privacy Consultant ($110k–$250k/yr) leading GDPR/UK GDPR/CCPA programs, DPIAs, SCC transfers and privacy-by-design controls.',
    overview:
      'As Senior Data Privacy Consultant, you architect practical privacy governance programs helping global organizations comply with GDPR, UK GDPR, CCPA/CPRA, LGPD, and international transfer frameworks without stalling product velocity. You turn statutory privacy obligations into repeatable engineering and operational workflows.\n\nWorking closely with Legal, InfoSec, Product, and HR, you lead Data Protection Impact Assessments (DPIAs), maintain Records of Processing Activities (RoPA), and streamline Data Subject Access Request (DSAR) automation.',
    responsibilities: [
      'Maintain enterprise Records of Processing Activities (RoPA), data-flow lineage maps, and retention/deletion schedules across cloud and SaaS systems.',
      'Conduct thorough Data Protection Impact Assessments (DPIAs) and AI-privacy reviews embedding Privacy-by-Design into new features early.',
      'Review international cross-border data transfer mechanisms (SCCs, UK IDTA, DPF) and vendor Data Processing Agreements (DPAs).',
      'Build automated DSAR fulfillment playbooks, consent/cookie governance controls, and breach-notification readiness drills.',
    ],
    qualifications: [
      '5+ years in global data privacy consulting, privacy operations, or privacy engineering across US/EU/APAC regimes.',
      'Deep practical command of GDPR, CCPA/CPRA, data mapping platforms (OneTrust/TrustArc), and cloud data retention architectures.',
      'IAPP certifications (CIPP/E, CIPP/US, CIPM, or CIPT) strongly valued.',
    ],
    deliverables: ['RoPA & Data Lineage Maps', 'DPIA & AI Privacy Reviews', 'SCC & Vendor DPA Audits', 'Automated DSAR Playbooks'],
    success:
      'Success means achieving audit-ready global privacy compliance, 100% on-time DSAR SLA closure, and frictionless privacy sign-offs across product teams.',
  },
};
