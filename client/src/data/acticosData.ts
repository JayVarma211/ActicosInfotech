export type PageRoute =
  | { type: 'home' }
  | { type: 'vertical'; id: 'development' | 'creative' | 'marketing' | 'events' }
  | { type: 'company'; id: 'about' | 'certificates' | 'contact' | 'team' | 'careers' }
  | { type: 'newsroom' }
  | { type: 'demo'; topic?: string }
  | { type: 'admin' };

export interface VerticalItem {
  id: 'development' | 'creative' | 'marketing' | 'events';
  index: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  metricValue: string;
  metricLabel: string;
  deliverables: string[];
  heroSummary: string;
  modules: {
    index: string;
    title: string;
    description: string;
    spec: string;
  }[];
  stack: string[];
  caseStudy: {
    client: string;
    challenge: string;
    solution: string;
    resultMetric: string;
    resultLabel: string;
  };
}

export interface CapabilityItem {
  id: string;
  vertical: string;
  title: string;
  description: string;
  outcome: string;
}

export interface PlatformModule {
  id: string;
  category: 'Messaging' | 'AI Products';
  title: string;
  summary: string;
  latencyOrSpec: string;
  capabilities: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  summary: string;
  checkpoint: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  department: 'Management' | 'Development' | 'Creative' | 'Marketing' | 'Digital';
  bio: string;
  initials: string;
  photo?: string;
  focus?: string;
}

export interface InboxScenario {
  id: string;
  label: string;
  customerName: string;
  initials: string;
  channelMeta: string;
  priority: string;
  inboundMessage: string;
  inboundTime: string;
  failoverBanner: string;
  draftReply: string;
  draftTime: string;
  systemNote: string;
  steps: { label: string; detail: string }[];
  actionLabel: string;
  sentConfirmation: string;
}

export interface JobRole {
  id: string;
  title: string;
  department: 'Engineering' | 'Design' | 'Growth';
  location: string;
  type: string;
  summary: string;
  requirements: string[];
}

export interface NewsArticle {
  id: string;
  category: 'Product' | 'AI Suite' | 'Company';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
}

export const HERO_STUDIO_IMAGE = '/src/assets/images/acticos_hero_studio_1796113749351.jpg';

export const VERTICALS: VerticalItem[] = [
  {
    id: 'development',
    index: '01',
    title: 'Development & Tech',
    tagline: 'Turning ideas into powerful digital solutions.',
    description:
      'We engineer custom web applications, mobile platforms, e-commerce storefronts, and intelligent API integrations built to handle real operational scale.',
    heroSummary:
      'From resilient full-stack web platforms and headless commerce storefronts to real-time WhatsApp, ERP, and AI workflow pipelines, our engineering team builds software that performs reliably under production load.',
    image: '/src/assets/images/vertical_dev_tech_1796113749559.jpg',
    imageAlt: 'Precision server blade and fiber optic engineering hardware',
    ctaLabel: 'Explore Development',
    metricValue: '38ms',
    metricLabel: 'Median API gateway response across production builds',
    deliverables: [
      'Website Development',
      'Web Application Development',
      'Mobile Application Development',
      'Custom Software Development',
      'SaaS Product Development',
      'E-commerce Development',
      'Maintenance & Technical Support',
    ],
    modules: [
      {
        index: '01',
        title: 'Website Development',
        description:
          'Responsive business websites with clear structure, fast loading and room to grow.',
        spec: 'Sub-1.2s Load & SEO Ready',
      },
      {
        index: '02',
        title: 'Web Application Development',
        description:
          'Custom portals, dashboards and internal tools built around the way your team works.',
        spec: 'Role-Based & Real-Time',
      },
      {
        index: '03',
        title: 'Mobile Application Development',
        description:
          'Native-quality iOS and Android experiences, from first release to ongoing updates.',
        spec: 'iOS & Android Production',
      },
      {
        index: '04',
        title: 'Custom Software Development',
        description:
          'Purpose-built software for workflows that off-the-shelf tools cannot handle.',
        spec: 'Tailored ERP & API Backbones',
      },
      {
        index: '05',
        title: 'SaaS Product Development',
        description:
          'From MVP architecture to multi-tenant platforms, with billing, roles and scale in mind.',
        spec: 'Multi-Tenant & Billing Ready',
      },
      {
        index: '06',
        title: 'E-commerce Development',
        description:
          'Storefronts, catalogues, checkout and payment flows designed to convert.',
        spec: 'WhatsApp & Courier Synced',
      },
      {
        index: '07',
        title: 'Maintenance & Technical Support',
        description:
          'Monitoring, updates, fixes and support after launch.',
        spec: '99.95% Uptime & SLA',
      },
    ],
    stack: ['TypeScript', 'React & Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'Cloud & CI/CD'],
    caseStudy: {
      client: 'Meridian Retail India',
      challenge:
        'Disconnected storefront checkout and manual WhatsApp order updates caused high support volume and delayed delivery confirmations.',
      solution:
        'Built a custom headless storefront integrated with Unified Inbox and automated 90-second WhatsApp-to-SMS courier alerts.',
      resultMetric: '+34%',
      resultLabel: 'Increase in repeat checkout conversion within 90 days',
    },
  },
  {
    id: 'creative',
    index: '02',
    title: 'Design & Creative',
    tagline: 'Creative thinking. Meaningful experiences.',
    description:
      'We craft brand identities, product interfaces, motion graphics, and short-form visual narratives that hold attention and stay memorable across every touchpoint.',
    heroSummary:
      'Every visual system we build balances unmistakable brand character with functional clarity—spanning product UI/UX, typography systems, packaging, motion direction, and high-retention short-form video.',
    image: '/src/assets/images/vertical_design_creative_1796113750716.jpg',
    imageAlt: 'Editorial design studio typography specimens and precision compass on travertine',
    ctaLabel: 'Explore Creative',
    metricValue: '2.8x',
    metricLabel: 'Average checkout completion lift post-UX overhaul',
    deliverables: [
      'Brand Identity & Logo Design',
      'UI/UX Design',
      'Website & App Design',
      'Graphic Design',
      'Social Media Creatives',
      'Motion Graphics',
      'Video Editing',
      'Product & Promotional Videos',
      'Presentation Design',
      'Marketing Collateral',
      'Creative Campaign Development',
    ],
    modules: [
      {
        index: '01',
        title: 'Brand Identity & Logo Design',
        description:
          'Logo, colour, typography and usage rules that make the brand consistent.',
        spec: 'Full Vector & Brand Book',
      },
      {
        index: '02',
        title: 'UI/UX Design',
        description:
          'Research, flows, wireframes and interfaces designed around real user tasks.',
        spec: 'WCAG AA Contrast Verified',
      },
      {
        index: '03',
        title: 'Website & App Design',
        description:
          'High-fidelity layouts and design systems ready for development.',
        spec: 'Tokenized Figma Systems',
      },
      {
        index: '04',
        title: 'Graphic Design',
        description:
          'Campaign, print and digital assets that stay on brand.',
        spec: 'Print & Digital Ready',
      },
      {
        index: '05',
        title: 'Social Media Creatives',
        description:
          'Post and story creative built for each platform and audience.',
        spec: 'Platform-Native Formats',
      },
      {
        index: '06',
        title: 'Motion Graphics',
        description:
          'Animated explainers, titles and brand motion for digital channels.',
        spec: '60fps Motion Systems',
      },
      {
        index: '07',
        title: 'Video Editing',
        description:
          'Clean, paced edits for brand, product and social content.',
        spec: '4.2x Avg Watch-Through',
      },
      {
        index: '08',
        title: 'Product & Promotional Videos',
        description:
          'Script-to-screen videos that explain the offer and drive action.',
        spec: 'Commercial Production',
      },
      {
        index: '09',
        title: 'Presentation Design',
        description:
          'Clear, visual decks for sales, investors and internal teams.',
        spec: 'Executive Pitch Systems',
      },
      {
        index: '10',
        title: 'Marketing Collateral',
        description:
          'Brochures, one-pagers, case studies and sales material.',
        spec: 'Sales Enablement Kit',
      },
      {
        index: '11',
        title: 'Creative Campaign Development',
        description:
          'Campaign concepts and messaging carried across channels and formats.',
        spec: 'Omnichannel Rollout',
      },
    ],
    stack: ['Figma Design Systems', 'Motion Direction', 'Editorial Typography', 'Commercial Video', 'Brand Guidelines'],
    caseStudy: {
      client: 'Vastra Collective',
      challenge:
        'High mobile cart abandonment due to cluttered product pages and inconsistent campaign visuals across social channels.',
      solution:
        'Redesigned the end-to-end mobile UX system and launched a unified seasonal motion reel language.',
      resultMetric: '2.8x',
      resultLabel: 'Lift in mobile checkout completion rate post-redesign',
    },
  },
  {
    id: 'marketing',
    index: '03',
    title: 'Marketing & Media',
    tagline: 'Making brands visible. Building meaningful connections.',
    description:
      'We connect audience research, social media production, performance campaigns, and lifecycle WhatsApp & Email automation into one continuous revenue loop.',
    heroSummary:
      'Instead of vanity impressions, our Marketing & Media vertical connects creative storytelling directly to CRM attribution—combining organic content rhythm, paid media precision, and automated lifecycle nurturing.',
    image: '/src/assets/images/vertical_marketing_media_1796113751078.jpg',
    imageAlt: 'Commercial cinema production rig under dramatic studio lighting',
    ctaLabel: 'Explore Marketing',
    metricValue: '+142%',
    metricLabel: 'Qualified inbound pipeline growth over 6 months',
    deliverables: [
      'Social Media Management',
      'Instagram & Facebook Marketing',
      'YouTube Marketing',
      'Brand Identity & Graphic Design',
      'Video Editing & Reels',
      'Meta & Google Ads',
      'Lead Generation',
      'SEO & Local SEO',
      'Website & E-commerce Development',
      'Influencer Marketing',
      'Email & WhatsApp Marketing',
      'Marketing Consulting',
    ],
    modules: [
      {
        index: '01',
        title: 'Social Media Management',
        description:
          'Plan, publish and manage social channels with a consistent content calendar.',
        spec: '3.4x Organic Reach Lift',
      },
      {
        index: '02',
        title: 'Instagram & Facebook Marketing',
        description:
          'Platform-specific content, community management and paid boosts.',
        spec: 'Community & Paid Boosts',
      },
      {
        index: '03',
        title: 'YouTube Marketing',
        description:
          'Channel strategy, video content and optimisation for discovery.',
        spec: 'Search & Watch Retention',
      },
      {
        index: '04',
        title: 'Brand Identity & Graphic Design',
        description:
          'Keep campaign design aligned with the brand system.',
        spec: 'On-Brand Visual Kits',
      },
      {
        index: '05',
        title: 'Video Editing & Reels',
        description:
          'Short-form edits and reels built for social performance.',
        spec: '4.2x Avg Watch-Through',
      },
      {
        index: '06',
        title: 'Meta & Google Ads',
        description:
          'Campaign setup, targeting and optimisation across Meta and Google.',
        spec: 'Full-Funnel ROAS Tracked',
      },
      {
        index: '07',
        title: 'Lead Generation',
        description:
          'Landing pages, forms and funnels that turn attention into enquiries.',
        spec: 'CRM & Calendar Synced',
      },
      {
        index: '08',
        title: 'SEO & Local SEO',
        description:
          'Technical fixes, content and local listings to improve organic visibility.',
        spec: 'Search Intent Mapped',
      },
      {
        index: '09',
        title: 'Website & E-commerce Development',
        description:
          'Landing pages and stores built for campaigns and conversion.',
        spec: 'Conversion Engineered',
      },
      {
        index: '10',
        title: 'Influencer Marketing',
        description:
          'Creator selection, briefs and coordination for influencer collaborations.',
        spec: 'End-to-End Creator Ops',
      },
      {
        index: '11',
        title: 'Email & WhatsApp Marketing',
        description:
          'Lifecycle campaigns and broadcast messaging with clear opt-in discipline.',
        spec: '68% Avg Read Rate',
      },
      {
        index: '12',
        title: 'Marketing Consulting',
        description:
          'Audits, strategy and channel planning for in-house teams.',
        spec: 'Executive Advisory',
      },
    ],
    stack: ['Meta & Google Ads', 'WhatsApp & Email Lifecycle', 'YouTube & Reels', 'Technical & Local SEO', 'GA4 & Server Tracking'],
    caseStudy: {
      client: 'Kinetix B2B Logistics',
      challenge:
        'Over-reliance on cold outbound sales with slow lead follow-up and low brand recall among enterprise supply-chain buyers.',
      solution:
        'Launched an integrated LinkedIn media funnel wired directly into automated WhatsApp qualification and calendar booking.',
      resultMetric: '+142%',
      resultLabel: 'Growth in qualified enterprise pipeline across 6 months',
    },
  },
  {
    id: 'events',
    index: '04',
    title: 'Event Management',
    tagline: 'Creating experiences. Bringing people together.',
    description:
      'From executive summits and product launches to multi-city activations, we coordinate stage production, attendee tech, and live media coverage end to end.',
    heroSummary:
      'We treat live events as high-impact brand and conversion moments—blending architectural stage production with seamless QR registration, WhatsApp attendee concierges, and real-time media capture.',
    image: '/src/assets/images/vertical_event_stage_1796113751744.jpg',
    imageAlt: 'Architectural conference auditorium stage illuminated for a keynote event',
    ctaLabel: 'Explore Events',
    metricValue: '12,400+',
    metricLabel: 'Attendees managed across corporate launches and summits',
    deliverables: [
      'Event Strategy & Concept',
      'Corporate Events',
      'Product Launches',
      'Conferences & Seminars',
      'Exhibitions & Trade Shows',
      'Brand Activations',
      'Virtual & Hybrid Events',
      'Event Production',
      'Stage, AV & Lighting',
      'Venue & Vendor Management',
      'On-ground Execution',
      'Post-event Reporting',
    ],
    modules: [
      {
        index: '01',
        title: 'Event Strategy & Concept',
        description:
          'Define the objective, audience, format and creative idea.',
        spec: 'Format & Creative Brief',
      },
      {
        index: '02',
        title: 'Corporate Events',
        description:
          'Company milestones, town halls, conferences and employee experiences.',
        spec: 'Executive & Team Events',
      },
      {
        index: '03',
        title: 'Product Launches',
        description:
          'Launch events that introduce the product clearly and create momentum.',
        spec: 'Press & Media Momentum',
      },
      {
        index: '04',
        title: 'Conferences & Seminars',
        description:
          'Agenda, speakers, delegate experience and production.',
        spec: 'Multi-Track Ready',
      },
      {
        index: '05',
        title: 'Exhibitions & Trade Shows',
        description:
          'Booth design, collateral and on-ground coordination.',
        spec: 'Custom Pavilions',
      },
      {
        index: '06',
        title: 'Brand Activations',
        description:
          'Experiential activations that put the brand in front of people.',
        spec: 'High-Footfall Engagement',
      },
      {
        index: '07',
        title: 'Virtual & Hybrid Events',
        description:
          'Streaming, registration and audience engagement across locations.',
        spec: 'Multi-Cam Live Stream',
      },
      {
        index: '08',
        title: 'Event Production',
        description:
          'End-to-end production planning, schedules and show flow.',
        spec: 'Turnkey Run-of-Show',
      },
      {
        index: '09',
        title: 'Stage, AV & Lighting',
        description:
          'Stage, sound, lighting and visual production.',
        spec: 'Broadcast-Grade AV',
      },
      {
        index: '10',
        title: 'Venue & Vendor Management',
        description:
          'Venue sourcing, contracts and vendor coordination.',
        spec: 'Unified Vendor Desk',
      },
      {
        index: '11',
        title: 'On-ground Execution',
        description:
          'Setup, staffing and real-time event operations.',
        spec: '< 4s QR Check-In',
      },
      {
        index: '12',
        title: 'Post-event Reporting',
        description:
          'Attendance, reach, feedback and outcome reporting.',
        spec: 'Attribution & Analytics',
      },
    ],
    stack: ['Stage, AV & LED', 'QR Check-In Tech', 'WhatsApp Event Bot', 'Multi-Cam Live Stream', 'Venue & Vendor Ops'],
    caseStudy: {
      client: 'FinEdge Annual Conclave',
      challenge:
        'Managing 2,500+ delegates across 3 concurrent keynote tracks without registration bottlenecks or post-event drop-off.',
      solution:
        'Delivered full stage production paired with a WhatsApp QR pass concierge and automated post-session feedback collection.',
      resultMetric: '98.4%',
      resultLabel: 'On-time check-in completion before opening keynote',
    },
  },
];

export const CROSS_VERTICAL_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'social-media',
    vertical: 'Marketing & Media',
    title: 'Social Media Marketing',
    description:
      'Plan, produce, and manage social channels with a disciplined editorial calendar built around audience retention.',
    outcome: '3.4x organic engagement growth in 90 days',
  },
  {
    id: 'email-whatsapp',
    vertical: 'Marketing & Media',
    title: 'Email & WhatsApp Marketing',
    description:
      'Orchestrate lifecycle email and WhatsApp Business journeys that keep customers informed and moving toward conversion.',
    outcome: '68% average campaign read rate',
  },
  {
    id: 'video-reels',
    vertical: 'Design & Creative',
    title: 'Video Editing & Reels',
    description:
      'Short-form video, product reels, and crisp motion edits engineered to make campaigns unmistakable in crowded feeds.',
    outcome: '4.2x average watch-through completion',
  },
  {
    id: 'ecommerce',
    vertical: 'Development & Tech',
    title: 'E-commerce Development',
    description:
      'High-speed storefronts, structured product catalogues, and frictionless checkout flows integrated directly with logistics.',
    outcome: 'Sub-1.2s storefront First Contentful Paint',
  },
];

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'unified-inbox',
    category: 'Messaging',
    title: 'Unified Inbox',
    summary:
      'One chronological customer record consolidating WhatsApp, SMS, RCS, Email, and Instagram threads for support and sales teams.',
    latencyOrSpec: 'Single Customer Record',
    capabilities: ['Cross-channel thread stitching', 'SLA breach alerts', 'AI-assisted draft approvals'],
  },
  {
    id: 'whatsapp-api',
    category: 'Messaging',
    title: 'WhatsApp Business API',
    summary:
      'Verified business messaging with interactive template buttons, catalogue sync, and automated delivery notifications.',
    latencyOrSpec: '99.95% Delivery SLA',
    capabilities: ['Approved template management', 'Order & courier webhooks', 'Zero-drop webhook retries'],
  },
  {
    id: 'sms-rcs',
    category: 'Messaging',
    title: 'SMS & RCS Failover',
    summary:
      'Automatic channel switching from WhatsApp to rich RCS or carrier-grade SMS whenever a time-sensitive message remains unread.',
    latencyOrSpec: '90s Auto-Failover',
    capabilities: ['Configurable unread timers', 'Rich RCS carousels', 'Regional DLT compliance'],
  },
  {
    id: 'supportix',
    category: 'AI Products',
    title: 'Supportix',
    summary:
      'Context-aware customer support automation that resolves routine order, billing, and policy queries with clean human handover.',
    latencyOrSpec: '74% First-Touch Resolution',
    capabilities: ['Full conversation context transfer', 'Order lookup integrations', 'Tone-aligned draft review'],
  },
  {
    id: 'voicex',
    category: 'AI Products',
    title: 'VoiceX',
    summary:
      'Conversational Voice AI for inbound appointment scheduling, delivery confirmations, and multilingual call triage.',
    latencyOrSpec: '< 450ms Voice Turn',
    capabilities: ['Natural turn-taking', 'Live CRM screen-pop', 'Instant call transcript sync'],
  },
  {
    id: 'filegpt',
    category: 'AI Products',
    title: 'FileGPT',
    summary:
      'Private document intelligence allowing teams to query SOPs, technical manuals, and compliance archives with citation precision.',
    latencyOrSpec: 'Source-Cited Answers',
    capabilities: ['PDF, DOCX & CSV indexing', 'Role-based document access', 'Zero external model training'],
  },
];

export const INBOX_SCENARIOS: InboxScenario[] = [
  {
    id: 'failover',
    label: 'WhatsApp -> SMS',
    customerName: 'Ananya Mehta',
    initials: 'AM',
    channelMeta: 'WhatsApp · Order #48213',
    priority: 'Priority',
    inboundMessage: 'Hi, my order has not arrived yet. It was meant to be here yesterday.',
    inboundTime: '10:42 AM · Customer',
    failoverBanner: 'Unread 90s · WhatsApp to SMS failover armed',
    draftReply:
      'Hi Ananya — your parcel is out for delivery and scheduled to arrive by 6:00 PM today. Here is your live courier link.',
    draftTime: '10:43 AM · Acticos AI Draft',
    systemNote: 'Courier API verified · Dispatch ETA 6:00 PM IST',
    steps: [
      { label: 'Intent detected', detail: 'Delivery status inquiry' },
      { label: 'Channel selected', detail: 'WhatsApp with SMS fallback' },
      { label: 'Reply drafted', detail: 'Grounded in Courier API' },
      { label: 'Approval state', detail: 'Ready for one-click send' },
    ],
    actionLabel: 'Approve & Send',
    sentConfirmation: 'Delivered via WhatsApp · SMS failover disarmed at 10:43 AM',
  },
  {
    id: 'supportix',
    label: 'Supportix Triage',
    customerName: 'Vikram Kulkarni',
    initials: 'VK',
    channelMeta: 'Instagram DM · Ticket #9041',
    priority: 'VIP Account',
    inboundMessage: 'Need to update the GST billing address on invoice INV-2026-884 before month close.',
    inboundTime: '11:15 AM · Customer',
    failoverBanner: 'Supportix policy matched · Accounting webhook ready',
    draftReply:
      'Hi Vikram — I have updated the GSTIN on invoice INV-2026-884 and regenerated the PDF. A copy has been sent to your finance email.',
    draftTime: '11:15 AM · Supportix Draft',
    systemNote: 'ERP Invoice API synced · PDF regenerated',
    steps: [
      { label: 'Intent detected', detail: 'Billing GST modification' },
      { label: 'Record matched', detail: 'Invoice INV-2026-884' },
      { label: 'ERP action staged', detail: 'Tax profile validated' },
      { label: 'Smart handover', detail: 'Finance lead notified' },
    ],
    actionLabel: 'Execute & Send',
    sentConfirmation: 'Invoice updated and dispatched to finance@kulkarnigroup.in',
  },
  {
    id: 'voicex',
    label: 'VoiceX Call',
    customerName: 'Neha Sharma',
    initials: 'NS',
    channelMeta: 'VoiceX Inbound · Call #3319',
    priority: 'Callback',
    inboundMessage: 'Transcript: "Looking to book an enterprise walkthrough for 45 support seats next Tuesday."',
    inboundTime: '12:04 PM · VoiceX Summary',
    failoverBanner: 'Calendar slot held · Tuesday 3:00 PM IST',
    draftReply:
      'Hi Neha — thank you for speaking with our desk. Your 30-minute platform walkthrough is confirmed for Tuesday at 3:00 PM IST.',
    draftTime: '12:05 PM · WhatsApp Follow-Up',
    systemNote: 'Calendar invite staged · CRM deal created',
    steps: [
      { label: 'Voice transcript', detail: '45-seat enterprise inquiry' },
      { label: 'Calendar checked', detail: 'Tuesday 3:00 PM open' },
      { label: 'Follow-up drafted', detail: 'WhatsApp confirmation' },
      { label: 'Account assigned', detail: 'Routed to Solutions Team' },
    ],
    actionLabel: 'Confirm Slot',
    sentConfirmation: 'Calendar invite & WhatsApp confirmation sent to Neha Sharma',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Understand',
    summary: 'We audit your business goals, customer journeys, operational bottlenecks, and technical constraints.',
    checkpoint: 'Discovery brief & baseline metrics sign-off',
  },
  {
    index: '02',
    title: 'Strategize',
    summary: 'We map the architecture, creative direction, channel mix, and phased milestones before writing code.',
    checkpoint: 'Technical blueprint & scope roadmap',
  },
  {
    index: '03',
    title: 'Create',
    summary: 'Engineering, design, and content teams build in parallel with transparent weekly working checkpoints.',
    checkpoint: 'Staging build & creative review gates',
  },
  {
    index: '04',
    title: 'Deliver',
    summary: 'We ship to production with automated QA, performance budgets, analytics tracking, and team onboarding.',
    checkpoint: 'Production launch & SLA verification',
  },
  {
    index: '05',
    title: 'Evolve',
    summary: 'We monitor live conversion and operational metrics, refining campaigns and product features continuously.',
    checkpoint: 'Monthly growth & optimization review',
  },
];

export const WHY_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Multiple capabilities under one roof',
    description:
      'Access engineering, creative direction, AI communication workflows, and growth marketing through a single accountable team—eliminating agency handoff friction.',
    featured: true,
  },
  {
    index: '02',
    title: 'Solutions built around your operations',
    description:
      'Every product, storefront, and automation flow is tailored to your commercial model rather than forced into rigid templates.',
  },
  {
    index: '03',
    title: 'Automation with human precision',
    description:
      'We pair modern AI tools like Supportix and VoiceX with clear human escalation so customer experience stays fast and personal.',
  },
  {
    index: '04',
    title: 'End-to-end execution',
    description:
      'From initial architecture and brand positioning to production deployment and post-launch optimization, we own every phase.',
  },
  {
    index: '05',
    title: 'Built for long-term compounding',
    description:
      'We architect clean codebases, modular design systems, and durable customer communication channels that scale as you grow.',
    featured: true,
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Ganesh',
    role: 'Managing Partner',
    department: 'Management',
    bio: 'Business direction, strategic partnerships, and accountability across client engagements.',
    initials: 'GN',
    photo: '/src/assets/images/team_ganesh_lead_1796114860172.jpg',
    focus: 'Strategy · Client Governance',
  },
  {
    name: 'Shital',
    role: 'Operations Partner',
    department: 'Management',
    bio: 'Operations, people culture, and day-to-day coordination across all five practices.',
    initials: 'SH',
    photo: '/src/assets/images/team_shital_lead_1796114860305.jpg',
    focus: 'People · Delivery Operations',
  },
  {
    name: 'Riya Mehta',
    role: 'Operations Lead',
    department: 'Management',
    bio: 'Coordinates internal sprints, cross-vertical milestones, and client delivery schedules.',
    initials: 'RM',
    photo: '/src/assets/images/team_riya_ops_1796115051022.jpg',
    focus: 'Sprint Pacing · QA Gates',
  },
  {
    name: 'Kunal Shah',
    role: 'Finance Manager',
    department: 'Management',
    bio: 'Handles commercial structuring, compliance governance, and financial reporting.',
    initials: 'KS',
    photo: '/src/assets/images/team_kunal_finance_1796115051578.jpg',
    focus: 'Finance · LLP Compliance',
  },
  {
    name: 'Deepak',
    role: 'Engineering Lead',
    department: 'Development',
    bio: 'Technical architecture and end-to-end product delivery from specification to launch.',
    initials: 'DP',
    photo: '/src/assets/images/team_deepak_lead_1796114859794.jpg',
    focus: 'Systems Architecture · Cloud',
  },
  {
    name: 'Arjun Patel',
    role: 'Full-Stack Developer',
    department: 'Development',
    bio: 'Engineers web platforms and connects front-end interfaces with resilient backend services.',
    initials: 'AP',
    photo: '/src/assets/images/team_arjun_dev_1796115052555.jpg',
    focus: 'TypeScript · Node.js',
  },
  {
    name: 'Meera Joshi',
    role: 'Frontend Developer',
    department: 'Development',
    bio: 'Translates design systems into responsive, high-framerate, accessible interfaces.',
    initials: 'MJ',
    photo: '/src/assets/images/team_meera_frontend_1796115052558.jpg',
    focus: 'React · Motion & A11y',
  },
  {
    name: 'Rohan Desai',
    role: 'Backend Developer',
    department: 'Development',
    bio: 'Designs data schemas, webhook pipelines, and automated WhatsApp & SMS integrations.',
    initials: 'RD',
    photo: '/src/assets/images/team_rohan_backend_1796115053258.jpg',
    focus: 'PostgreSQL · Messaging APIs',
  },
  {
    name: 'Ananya Verma',
    role: 'Creative Director',
    department: 'Creative',
    bio: 'Leads brand identity systems, UI/UX direction, and editorial visual storytelling.',
    initials: 'AV',
    photo: '/src/assets/images/team_ananya_creative_1796114861534.jpg',
    focus: 'Brand Systems · Art Direction',
  },
  {
    name: 'Vivaan Bhatt',
    role: 'Content Lead',
    department: 'Marketing',
    bio: 'Plans and produces narrative content across brand, social, and campaign channels.',
    initials: 'VB',
    photo: '/src/assets/images/team_vivaan_marketing_1796114862214.jpg',
    focus: 'Editorial · Brand Narrative',
  },
  {
    name: 'Shon',
    role: 'Digital Lead',
    department: 'Digital',
    bio: 'Oversees digital products, growth performance, and conversion-focused online experiences.',
    initials: 'SH',
    photo: '/src/assets/images/team_shon_digital_1796114861659.jpg',
    focus: 'Digital Strategy · Growth',
  },
  {
    name: 'Kabir Malhotra',
    role: 'Performance Marketer',
    department: 'Digital',
    bio: 'Manages paid acquisition budgets, creative testing, and weekly ROAS reporting.',
    initials: 'KM',
    photo: '/src/assets/images/team_kabir_growth_1796115053624.jpg',
    focus: 'Paid Media · Funnel ROAS',
  },
  {
    name: 'Siddharth Nair',
    role: 'Motion & Video Lead',
    department: 'Creative',
    bio: 'Directs short-form reels, product launch films, and kinetic campaign graphics.',
    initials: 'SN',
    focus: 'Cinema · Short-Form Motion',
  },
  {
    name: 'Nandini Rao',
    role: 'Campaign Strategist',
    department: 'Marketing',
    bio: 'Coordinates lifecycle WhatsApp, email journeys, and multi-channel campaign execution.',
    initials: 'NR',
    focus: 'Lifecycle · CRM Automation',
  },
  {
    name: 'Tara Singh',
    role: 'SEO Specialist',
    department: 'Digital',
    bio: 'Architects technical search visibility, schema markup, and content hierarchy.',
    initials: 'TS',
    focus: 'Technical SEO · Intent Mapping',
  },
  {
    name: 'Dev Kulkarni',
    role: 'Analytics Specialist',
    department: 'Digital',
    bio: 'Builds server-side attribution pipelines and turns behavioral data into product decisions.',
    initials: 'DK',
    focus: 'Attribution · Product Analytics',
  },
];

export const JOB_ROLES: JobRole[] = [
  {
    id: 'fullstack',
    title: 'Senior Full-Stack Engineer',
    department: 'Engineering',
    location: 'Mumbai · Hybrid',
    type: 'Full-Time',
    summary:
      'Architect scalable TypeScript web platforms, high-throughput messaging webhooks, and Unified Inbox services.',
    requirements: [
      '3+ years building production React, TypeScript, and Node.js applications',
      'Experience designing REST/webhook APIs and relational database schemas',
      'Strong focus on clean UI performance and automated testing',
    ],
  },
  {
    id: 'product-designer',
    title: 'Product & Brand Designer',
    department: 'Design',
    location: 'Mumbai · Hybrid',
    type: 'Full-Time',
    summary:
      'Shape visual identity systems, responsive SaaS interfaces, and high-converting editorial landing experiences.',
    requirements: [
      'Strong portfolio across brand identity and component-driven UI systems',
      'Fluency in Figma auto-layout, typography hierarchy, and motion handoff',
      'Collaborative mindset working directly alongside frontend engineers',
    ],
  },
  {
    id: 'growth-lead',
    title: 'Performance & Lifecycle Growth Specialist',
    department: 'Growth',
    location: 'Mumbai · On-Site / Hybrid',
    type: 'Full-Time',
    summary:
      'Own paid acquisition funnels, WhatsApp & email retention workflows, and weekly revenue attribution reporting.',
    requirements: [
      'Proven track record managing Meta, Google, and B2B LinkedIn budgets',
      'Hands-on experience with CRM lifecycle automation and conversion tracking',
      'Analytical rigor with clear executive reporting habits',
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'failover-release',
    category: 'Product',
    date: 'November 2026',
    readTime: '3 min read',
    title: 'Introducing 90-Second WhatsApp-to-SMS Auto-Failover in Unified Inbox',
    excerpt:
      'Time-sensitive order, OTP, and delivery notifications now automatically fall back to carrier SMS or RCS whenever a WhatsApp message stays unread.',
    body: [
      'Customer communication fails most often in the gap between channels. When a parcel delivery alert or appointment reminder sits unread on WhatsApp due to patchy mobile data, businesses lose both visibility and trust.',
      'With our latest Unified Inbox release, teams can arm a configurable 90-second failover timer. If a WhatsApp message is not read within the threshold, Acticos automatically dispatches an approved DLT-compliant SMS or rich RCS fallback while keeping the entire thread inside one customer record.',
      'Early retail deployments have reduced missed delivery windows by 41% without adding manual work for support agents.',
    ],
  },
  {
    id: 'supportix-voicex',
    category: 'AI Suite',
    date: 'October 2026',
    readTime: '4 min read',
    title: 'Supportix & VoiceX Now Share One Connected Customer Context Layer',
    excerpt:
      'Inbound voice calls handled by VoiceX now sync transcripts, intent tags, and booked calendar slots directly into Supportix chat threads.',
    body: [
      'Customers rarely separate phone support from messaging support. Previously, calling a support desk forced teams to re-explain context that already existed in chat.',
      'By unifying VoiceX call intelligence with Supportix text triage, agents see every voice transcript alongside WhatsApp, Email, and Instagram messages—with instant AI-drafted follow-ups ready for one-click approval.',
    ],
  },
  {
    id: 'event-tech-expansion',
    category: 'Company',
    date: 'September 2026',
    readTime: '3 min read',
    title: 'Acticos Expands Integrated Event Management & Live Attendee Tech Practice',
    excerpt:
      'Combining architectural stage AV production with QR check-in workflows and WhatsApp attendee concierges for enterprise launches.',
    body: [
      'Corporate summits and product launches deserve the same technical reliability as digital software launches. Our expanded Event Management practice brings stage engineering, QR badge workflows, and real-time reel production together under one team.',
    ],
  },
];

export const LEGAL_DOCUMENTS: Record<string, { title: string; updated: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated November 2026',
    body: [
      'Acticos Infotech LLP collects only the contact and project inquiry details voluntarily submitted through our booking and consultation forms.',
      'We never sell client data to third-party brokers. All enterprise messaging and FileGPT document indexing runs under strict tenant isolation.',
      'For data access or deletion requests, contact hello@acticosinfotech.com.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Updated November 2026',
    body: [
      'All software, creative, marketing, and event engagements are governed by mutually executed Statements of Work specifying deliverables, timelines, and IP transfer terms.',
      'Platform SLAs for Unified Inbox, WhatsApp Business API, and AI Products are provided per enterprise subscription agreement.',
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'Updated November 2026',
    body: [
      'This site uses minimal essential session storage for interface state and respects browser Do Not Track preferences.',
      'No third-party cross-site advertising trackers are embedded on acticosinfotech.com.',
    ],
  },
};
