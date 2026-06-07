export const portfolioStats = [
  { value: '11', label: 'Live hosted demo systems' },
  { value: '1', label: 'Reusable modular base architecture' },
  { value: '∞', label: 'Possible sector applications' },
  { value: '4 months', label: 'AI-assisted build journey so far' }
];

export const skillHighlights = [
  'Rapid idea-to-prototype development',
  'Parallel build management across multiple products',
  'Reusable dashboard + installable PWA architecture',
  'Demo Mode / Live Mode product pathway',
  'AI-assisted system design, refactoring, validation and product explanation',
  'Strong reverse-engineering, pattern recognition and systems thinking'
];

const BASE = 'https://base44.app/api/apps/6a2491bc7960218e9f644583/files/mp/public/6a2491bc7960218e9f644583/';

export const projects = [
  {
    id: 'base-core',
    name: '4P3X Intelligent AI™ Base Core',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Reusable refactorable base project',
    category: 'Core Architecture',
    url: 'https://basev0.vercel.app/',
    isLive: true,
    status: 'Live Deployed Product',
    screenshots: [
      BASE + 'c3eaf13f8_base-core-home.png',
      BASE + '03a8a1676_base-core-dashboard.png',
    ],
    summary: 'The central reusable modular base that can be refactored into dashboards, PWAs, AI-guided tools and sector-specific product variants.',
    whyItMatters: 'This is the foundation of the 4P3X Verse™: one controlled base architecture designed to reduce rebuild time, preserve structure and support repeatable product creation.',
    tech: ['React / frontend architecture', 'Reusable components', 'Config-driven content', 'PWA-ready structure', 'Demo/live mode pathway'],
    canBecome: ['Sector-specific SaaS products', 'Client portals', 'Training platforms', 'AI-assisted dashboards', 'Operational command systems']
  },
  {
    id: 'therapylink',
    name: 'TherapyLink™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Care / therapy support platform demo',
    category: 'Health, Wellbeing & Support',
    url: 'https://therapylinkos.vercel.app/4p3x_carelink/ap3x/demo/index.html',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + '6dfbcf3df_therapylink-home.png',
      BASE + '3cfc0141c_therapylink-dashboard.png',
    ],
    summary: 'A therapy-support dashboard and patient/client PWA concept for guided support, check-ins, resources, progress visibility and backend-ready care workflows.',
    whyItMatters: 'Shows how the base architecture can support sensitive support workflows while remaining advisory, structured and human-supervised.',
    tech: ['Dashboard + PWA', 'Check-in flows', 'Progress tracking', 'Demo/live switching', 'Backend-ready sync planning'],
    canBecome: ['Private therapist portal', 'Coaching support app', 'Client progress tracker', 'Clinic support companion']
  },
  {
    id: 'autoskill',
    name: 'AutoSkill OS™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Training / workforce learning platform demo',
    category: 'Learning & Training',
    url: 'https://autoskillos.vercel.app/ap3x/demo/index.html',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + '841c6a733_autoskill-home.png',
      BASE + 'de0d2024c_autoskill-dashboard.png',
    ],
    summary: 'A modular training, onboarding and skills-development system with employee PWA pathways, progress tracking and configurable training content.',
    whyItMatters: 'Demonstrates how the same base can become a workplace learning system for staff onboarding, compliance training or role-specific development.',
    tech: ['Learning pathways', 'Employee PWA', 'Progress logic', 'Certificate-ready structure', 'Configurable lessons'],
    canBecome: ['Company onboarding system', 'Manufacturing training app', 'Compliance learning portal', 'Skills academy']
  },
  {
    id: 'big-v-fleet',
    name: "Big V's Best Routes Fleet OS™",
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Fleet / route safety platform demo',
    category: 'Fleet, Transport & Legal Routing',
    url: 'https://bigvsfleetos.vercel.app/',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + 'fdc5016f0_bigv-home.png',
      BASE + 'be6bb4d65_bigv-dashboard.png',
    ],
    summary: 'A fleet navigation and compliance concept focused on safer vehicle-specific routing, driver PWAs, controller workflows and advisory compliance intelligence.',
    whyItMatters: 'Shows how route planning can be treated as a safety-critical workflow rather than a generic map app, with attention to vehicle profile, bridge risks, legal suitability and route confidence.',
    tech: ['Fleet dashboard', 'Driver PWA', 'Route profile logic', 'Map-ready architecture', 'Compliance AI advisory layer'],
    canBecome: ['Fleet safety platform', 'Bridge-strike prevention tool', 'HGV routing assistant', 'Council/contractor route compliance product']
  },
  {
    id: 'responselink',
    name: 'ResponseLink OS™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Community welfare and response coordination demo',
    category: 'Community Support & Welfare',
    url: 'https://responselinkosv1.vercel.app/',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + '2d3688791_responselink-home.png',
      BASE + '636db2cbe_responselink-dashboard.png',
    ],
    summary: 'A command dashboard, responder PWA and service-user PWA concept for welfare visits, outreach tasks, check-ins, escalation visibility and evidence capture.',
    whyItMatters: 'Demonstrates the base architecture transforming from fleet-style coordination into a human welfare and community response system.',
    tech: ['Command dashboard', 'Responder PWA', 'Service-user PWA', 'Risk flags', 'Evidence/report structure'],
    canBecome: ['Charity outreach platform', 'Council welfare visit system', 'Housing support workflow', 'Volunteer coordination tool']
  },
  {
    id: 'careerlink',
    name: 'CareerLink OS™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Career support and employability platform demo',
    category: 'Career & Employability',
    url: 'https://4p3xaiclos.vercel.app/',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + '4e0237e23_careerlink-home.png',
      BASE + 'fd6410439_careerlink-dashboard.png',
    ],
    summary: 'A career-support platform concept for job pathways, skills evidence, personal development, coaching and user-facing guided support.',
    whyItMatters: 'Shows how modular dashboards and PWAs can support employability, personal development and structured progression for users and organisations.',
    tech: ['Career dashboard', 'Guided pathways', 'User PWA', 'Progress evidence', 'AI explanation layer'],
    canBecome: ['Job coach platform', 'College employability portal', 'Supported employment system', 'CV/skills evidence builder']
  },
  {
    id: 'burnout-recovery',
    name: 'Burnout Recovery OS™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Burnout & wellbeing recovery platform demo',
    category: 'Wellbeing & Recovery',
    url: 'https://burnoutrecoveryos.vercel.app/',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + 'dc9a7f50a_burnout-home.png',
      BASE + 'c2108d810_burnout-dashboard.png',
      BASE + 'abccbad9c_burnout-pwa.png',
    ],
    summary: 'A full-stack AI-powered burnout recovery platform with a Clinician Intelligence OS for practitioners and a Patient PWA for participants. Clinicians monitor patient risk, track weekly anxiety trends and manage check-ins from a live command dashboard. Patients log mood, complete recovery sessions, access breathing exercises and journal — all with an embedded 4P3X AI advisory layer and zero-backend PWA architecture.',
    whyItMatters: 'Demonstrates how the 4P3X base can power a dual-interface health product — a professional-grade clinician dashboard alongside a consumer-grade patient PWA — with live demo data, risk scoring, AI guidance and full mobile-first delivery.',
    tech: ['Clinician Intelligence OS', 'Patient PWA', 'Risk scoring', 'Mood & anxiety tracking', 'AI advisory layer', 'Check-in engine', 'Weekly trend analytics', 'Offline-capable PWA'],
    canBecome: ['NHS-ready mental health tool', 'Corporate wellbeing platform', 'Therapist practice management system', 'Employee burnout monitoring product', 'Recovery coaching platform']
  },
  {
    id: 'four-paws',
    name: 'Four Paws Training and Enrichment Academy™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Pet training LMS demo',
    category: 'Education & Training',
    url: 'https://fourpawsdemo.vercel.app/ap3x/demo/index.html#deploy',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + 'd45209ef1_fourpaws-home.png',
      BASE + 'a2220b8d8_fourpaws-dashboard.png',
    ],
    summary: 'A pet-training academy concept with course modules, lesson delivery, quizzes, progress tracking and certificate-ready learning flows.',
    whyItMatters: 'Demonstrates the architecture operating as a local training business product with course delivery and learner progress systems.',
    tech: ['Course LMS', 'Lesson engine', 'Quiz gates', 'Learner progress', 'Certificate pathway'],
    canBecome: ['Dog trainer course platform', 'Local academy LMS', 'Pet-care education product', 'Multi-course membership system']
  },
  {
    id: 'quantum-compliance',
    name: 'Quantum Compliance OS™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Quantum-readiness compliance platform demo',
    category: 'Compliance, Risk & Evidence',
    url: 'https://4p3xaiqc.netlify.app/',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + '44753ea82_quantum-home.png',
      BASE + '8a18798cc_quantum-dashboard.png',
    ],
    summary: 'A defensive compliance and risk-readiness dashboard for explaining quantum-era security preparation, evidence capture, reporting and advisory workflows.',
    whyItMatters: 'Shows how the base architecture can support technical compliance products with scoring, risk visibility, client reporting and consultant-ready outputs.',
    tech: ['Compliance dashboard', 'Risk scoring', 'Evidence packs', 'Reports', 'Backend-ready provider config'],
    canBecome: ['SME cyber-readiness product', 'Consultancy compliance dashboard', 'Audit evidence system', 'Grant/compliance reporting tool']
  },
  {
    id: 'trustsheild',
    name: 'TrustSheild OS™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'Reputation crisis management platform demo',
    category: 'Reputation, Crisis & Monitoring',
    url: 'https://4p3xaitsos.netlify.app/#/welcome',
    status: 'Live Deployed Product',
    screenshots: [
      BASE + 'cb123542c_trustsheild-home.png',
      BASE + '07ca29e07_trustsheild-dashboard.png',
    ],
    summary: 'A reputation monitoring and crisis-response command system concept for tracking people, brands, companies or public-facing risk signals.',
    whyItMatters: 'Shows how the architecture can become an active monitoring, alerting and response product where organisations need fast visibility and structured action during reputation risk.',
    tech: ['Crisis dashboard', 'Monitoring config', 'PWA response flow', 'AI advisory layer', 'API-ready monitoring architecture'],
    canBecome: ['Brand reputation platform', 'PR crisis management tool', 'Public figure monitoring system', 'Corporate risk intelligence product']
  },
  ,
  {
    id: 'kyzel-clarity-ai',
    name: 'Kyzel Clarity AI™',
    tagline: 'Powered by 4P3X Intelligent AI™ · Created by Kyzel Kreates™',
    type: 'AI communication and project explanation assistant — live deployed product',
    category: 'AI Agent · Portfolio · Communication Support',
    url: 'https://4p3xkyzelclarityai.netlify.app/',
    status: 'Live Deployed Product',
    isLive: true,
    screenshots: [
      BASE + 'b0142bd08_kyzelclarity-home.png',
      BASE + '7866ca11c_kyzelclarity-askai.png',
      BASE + 'a88ababc7_kyzelclarity-pdf.png',
    ],
    summary: 'Kyzel Clarity AI™ helps translate complex system-based thinking, project architecture, and 4P3X Verse™ product logic into clear explanations for investors, employers, clients, funders, and non-technical audiences.',
    whyItMatters: 'Shows how AI can become a personal communication bridge — turning fast, connected, system-based thinking into structured language other people can understand. Demonstrates prompt engineering, modular AI architecture, knowledge-base design, and audience-aware explanation design.',
    tech: ['Local-first PWA', 'Embedded knowledge base', 'Voice AI layer', 'PDF generation agent', 'Audience-aware reasoning', 'AI provider settings', 'Multi-agent architecture', 'Offline-first design'],
    canBecome: ['Personal AI portfolio assistant', 'Neurodivergent communication support platform', 'Founder pitch assistant', 'Grant application support tool', 'Client onboarding assistant', 'Business knowledge-base assistant'],
    caseStudy: true,
  }
];
