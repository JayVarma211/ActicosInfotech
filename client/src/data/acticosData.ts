import aartiDesvariyaPhoto from '../assets/Team Images/Aarti Desvariya.jpeg';
import ankitShahPhoto from '../assets/Team Images/ankit shah.png';
import ankitaChauhanPhoto from '../assets/Team Images/ankita chauhan.jpeg';
import chaayaKumariPhoto from '../assets/Team Images/chaaya kumari.jpg';
import dhanashreeGodkePhoto from '../assets/Team Images/Dhanashree Godke.jpeg';
import drNidhiPhoto from '../assets/Team Images/dr nidhi.png';
import ganeshSalkarPhoto from '../assets/Team Images/Ganesh Salkar.jpeg';
import hemaTiwariPhoto from '../assets/Team Images/hema tiwari.jpeg';
import jayVarmaPhoto from '../assets/Team Images/Jay Varma.jpeg';
import josephShettyPhoto from '../assets/Team Images/Joseph shetty.jpeg';
import kanchanGuptaPhoto from '../assets/Team Images/kanchan gupta.jpg';
import mahimaRedkarPhoto from '../assets/Team Images/mahima redkar.jpeg';
import mittalBharwadPhoto from '../assets/Team Images/mittal bharwad.jpg';
import poojaPalPhoto from '../assets/Team Images/pooja pal.jpeg';
import priyaTiwariPhoto from '../assets/Team Images/priya tiwari.jpeg';
import priyankShahPhoto from '../assets/Team Images/Priyank shah.jpeg';
import shagunDewadiaPhoto from '../assets/Team Images/Shagun Dewadia.jpeg';
import shonFernandesPhoto from '../assets/Team Images/Shon Fernandes.jpeg';
import varshaTambePhoto from '../assets/Team Images/varsha tambe.jpg';
import vinayPawarPhoto from '../assets/Team Images/Vinay Pawar.jpeg';

export type ServiceId =
  | 'digital-marketing'
  | 'social-media-creative'
  | 'media-production'
  | 'custom-crm-development'
  | 'erp-software-development'
  | 'business-automation-integrations'
  | 'website-web-app-development'
  | 'mobile-app-development'
  | 'crm-erp-automation'
  | 'software-development'
  | 'ai-cloud';

export type PageRoute =
  | { type: 'home' }
  | { type: 'vertical'; id: string }
  | { type: 'company'; id: 'about' | 'certificates' | 'contact' | 'team' | 'careers' }
  | { type: 'newsroom' }
  | { type: 'tools' }
  | { type: 'work' }
  | { type: 'demo'; topic?: string }
  | { type: 'admin' };

export interface ServiceGroup {
  id: string;
  label: string;
  tagline: string;
  items: string[];
}

export interface VerticalItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  metricValue: string;
  metricLabel: string;
  deliverables: string[];
  heroSummary: string;
  groups: ServiceGroup[];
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
  department: 'Management' | 'Development' | 'Digital and Creatives' | 'Marketing';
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
    id: 'digital-marketing',
    index: '01',
    title: 'Digital Marketing and Growth',
    shortTitle: 'Digital Marketing',
    tagline: 'Turn online reach into measurable leads and sales.',
    description:
      'Search visibility, paid campaigns, and lifecycle marketing run as one growth engine measured against qualified pipeline.',
    heroSummary:
      'We connect SEO, paid media, conversion optimisation, and lifecycle messaging into a single reporting loop, so every channel is judged on pipeline and revenue instead of vanity reach.',
    image: '/Images-new/digital%20marketing.png',
    imageAlt:
      'Laptop showing a digital marketing analytics dashboard with SEO, paid ads, and lead generation metrics',
    ctaLabel: 'Discuss Digital Marketing',
    metricValue: '3.4x',
    metricLabel: 'Average organic engagement growth within 90 days',
    deliverables: [
      'Search Engine Optimisation',
      'Search Engine Marketing',
      'Google & Meta Ads',
      'Lead Generation Campaigns',
      'Marketing Analytics',
    ],
    groups: [
      {
        id: 'search-visibility',
        label: 'Search & Visibility',
        tagline: 'Be found by the buyers already searching.',
        items: [
          'Search Engine Optimisation (SEO)',
          'Search Engine Marketing (SEM)',
          'Google Ads Management',
          'YouTube & LinkedIn Advertising',
          'Online Reputation Management',
        ],
      },
      {
        id: 'campaigns-conversion',
        label: 'Campaigns & Conversion',
        tagline: 'Paid media tuned to cost per qualified lead.',
        items: [
          'Meta Ads (Facebook & Instagram)',
          'Performance Marketing',
          'Lead Generation Campaigns',
          'Conversion Rate Optimisation',
          'Landing Page Optimisation',
        ],
      },
      {
        id: 'customer-engagement',
        label: 'Customer Engagement',
        tagline: 'Lifecycle messaging that keeps revenue warm.',
        items: [
          'Influencer & Affiliate Marketing',
          'Email Marketing',
          'WhatsApp & SMS Marketing',
          'Marketing Strategy & Consulting',
          'Marketing Analytics & Reporting',
        ],
      },
    ],
    stack: [
      'GA4 & Server-Side Tracking',
      'Meta & Google Ads',
      'Ahrefs & Search Console',
      'WhatsApp & Email Lifecycle',
      'Looker Studio Reporting',
    ],
    caseStudy: {
      client: 'Kinetix B2B Logistics',
      challenge:
        'Over-reliance on cold outbound with slow lead follow-up and weak brand recall among enterprise supply-chain buyers.',
      solution:
        'Launched an integrated LinkedIn and search funnel wired into automated WhatsApp qualification and calendar booking.',
      resultMetric: '+142%',
      resultLabel: 'Growth in qualified enterprise pipeline across six months',
    },
  },
  {
    id: 'social-media-creative',
    index: '02',
    title: 'Social Media Management & Creative Studio',
    shortTitle: 'Social & Creative',
    tagline: 'Build brand identity through engaging content and design.',
    description:
      'Editorial social management, content production, and brand design that make the business unmistakable in the feed.',
    heroSummary:
      'A full in-house studio for social channels, short-form video, photography, and brand systems — planned on a calendar, produced to a standard, and measured on engagement quality rather than posting volume.',
    image: '/Images-new/Social%20Media.png',
    imageAlt:
      'Phone showing a social media content grid with a camera and creative planning desk',
    ctaLabel: 'Discuss Social & Creative',
    metricValue: '68%',
    metricLabel: 'Average campaign read rate across email and WhatsApp',
    deliverables: [
      'Social Media Management',
      'Content Creation',
      'Graphic Design',
      'Branding & PR',
      'Motion Graphics',
    ],
    groups: [
      {
        id: 'social-management',
        label: 'Social Media Management',
        tagline: 'Channel strategy, calendars, and daily community care.',
        items: [
          'Instagram Management',
          'Facebook Management',
          'LinkedIn Management',
          'YouTube Channel Management',
          'X (Twitter) Management',
          'Pinterest Management',
          'Social Media Calendar',
          'Community Management',
          'Account Growth & Engagement',
        ],
      },
      {
        id: 'content-creation',
        label: 'Content Creation',
        tagline: 'Reels, films, photography, and motion built for the feed.',
        items: [
          'Reels & Shorts Creation',
          'Corporate Videos',
          'Promotional Videos',
          'Product Photography',
          'Event Photography',
          'Video Editing',
          'Motion Graphics',
          'Animation',
          'Podcast Production',
          'Script & Caption Writing',
        ],
      },
      {
        id: 'graphic-design',
        label: 'Graphic Design',
        tagline: 'One visual system across print, pack, and screen.',
        items: [
          'Logo Design',
          'Brand Identity',
          'Social Media Creatives',
          'Brochure & Catalogue Design',
          'Corporate Presentations',
          'Visiting Cards',
          'Packaging Design',
          'Advertisement Creatives',
        ],
      },
      {
        id: 'branding-pr',
        label: 'Branding & PR',
        tagline: 'Positioning and press that build recognition.',
        items: [
          'Corporate Branding',
          'Brand Positioning',
          'Personal Branding',
          'Influencer Collaboration',
          'Digital PR',
          'Press Releases',
          'Media Outreach',
        ],
      },
    ],
    stack: [
      'Editorial Calendars',
      'Reels & Short-Form Video',
      'Adobe Creative Suite',
      'Brand Guidelines',
      'Community Management',
    ],
    caseStudy: {
      client: 'Vastra Collective',
      challenge:
        'High mobile cart abandonment from cluttered product pages and inconsistent campaign visuals across social channels.',
      solution:
        'Redesigned the mobile UX system and launched a unified seasonal motion and content language across channels.',
      resultMetric: '2.8x',
      resultLabel: 'Lift in mobile checkout completion rate post-redesign',
    },
  },
  {
    id: 'media-production',
    index: '03',
    title: 'Media Production & Digital Broadcast',
    shortTitle: 'Media Production',
    tagline: 'Brand stories told through video and live digital media.',
    description:
      'Film, video, live broadcast, and post-production that turn brand stories into content people actually watch.',
    heroSummary:
      'From concept and script to shoot, live broadcast, and final cut, our media team produces brand films, product videos, event coverage, and streaming experiences built for every screen.',
    image: '/images/broadcasting.jpg',
    imageAlt: 'Live broadcast production setup with cameras, studio lighting, and video monitoring',
    ctaLabel: 'Discuss Media Production',
    metricValue: '3 in 1',
    metricLabel: 'Production, live broadcast, and post-production',
    deliverables: [
      'Film & Video Production',
      'Live Broadcasting',
      'Post-Production',
      'Motion Graphics & Animation',
      'Event & Studio Coverage',
    ],
    groups: [
      {
        id: 'production',
        label: 'Film & Video Production',
        tagline: 'Scripted, shot, and produced around your story.',
        items: [
          'Corporate Films',
          'Brand & Product Videos',
          'Promotional Campaigns',
          'Event Coverage',
          'Testimonial Videos',
          'Script & Storyboard',
          'Shoot Planning & Direction',
        ],
      },
      {
        id: 'live-broadcast',
        label: 'Live Broadcast & Streaming',
        tagline: 'Multi-camera coverage delivered live to every screen.',
        items: [
          'Live Event Streaming',
          'Multi-Camera Production',
          'Conference & Webinar Broadcast',
          'Studio Production',
          'Live Switching & Graphics',
          'Hybrid Event Coverage',
          'Technical Direction',
        ],
      },
      {
        id: 'post-production',
        label: 'Post-Production',
        tagline: 'A finished cut, mixed, graded, and ready to publish.',
        items: [
          'Video Editing',
          'Colour Grading',
          'Motion Graphics',
          'Sound Design & Mixing',
          'Subtitles & Captions',
          'Short-Form Cutdowns',
          'Distribution-Ready Formats',
        ],
      },
    ],
    stack: [
      'Multi-Camera Live Production',
      'Broadcast Streaming Platforms',
      'Professional Cinema Cameras',
      'Premiere Pro & After Effects',
      'DaVinci Resolve Colour',
    ],
    caseStudy: {
      client: 'Media & Broadcast Team',
      challenge:
        'Brand stories were spread across disconnected video, social, and live event formats with no consistent production process.',
      solution:
        'Built a repeatable production workflow from concept and scripting through shoot, live broadcast, and post-production.',
      resultMetric: 'One team',
      resultLabel: 'From concept to final cut',
    },
  },
  {
    id: 'custom-crm-development',
    index: '04',
    title: 'Custom CRM Development',
    shortTitle: 'Custom CRM',
    tagline: 'Manage leads, clients, sales and follow-ups in one place.',
    description:
      'Custom CRM systems built around how your team actually sells, supports, and follows up — so every lead, conversation, and deal stays visible.',
    heroSummary:
      'We design and build CRMs that match your sales process instead of forcing you into a generic tool. From lead capture and assignment to WhatsApp follow-ups, pipelines, and MIS dashboards, your team gets one clear system for customer relationships.',
    image: '/Images-new/Erp%20Development.png',
    imageAlt:
      'Laptop showing a CRM leads dashboard with workflow planning notes',
    ctaLabel: 'Discuss Custom CRM',
    metricValue: '41%',
    metricLabel: 'Faster lead-to-close cycle after CRM rollout',
    deliverables: [
      'Sales & Lead CRM',
      'Lead Capture & Assignment',
      'Follow-up & Pipeline Tracking',
      'WhatsApp, Email & SMS Integration',
      'MIS & Reporting Dashboards',
    ],
    groups: [
      {
        id: 'crm-development',
        label: 'CRM Development',
        tagline: 'Purpose-built CRMs for the way each industry sells.',
        items: [
          'Sales CRM',
          'Lead Management CRM',
          'Donor Management CRM',
          'Customer Relationship Management',
          'Telecalling CRM',
          'Real Estate CRM',
          'Education CRM',
          'NGO Management CRM',
          'Sports Management CRM',
          'Service Management CRM',
        ],
      },
      {
        id: 'crm-features',
        label: 'CRM Features & Modules',
        tagline: 'The operational plumbing that makes a CRM stick.',
        items: [
          'Lead Capture & Distribution',
          'Lead Tracking',
          'Follow-up Management',
          'Auto-Reply Integration',
          'WhatsApp Integration',
          'Email & SMS Integration',
          'Payment Gateway Integration',
          'Call Recording & Monitoring',
          'Sales Pipeline Management',
          'Customer Database Management',
          'MIS & Reporting Dashboard',
          'Role-Based Access Control',
        ],
      },
    ],
    stack: [
      'Custom CRM Architecture',
      'Role-Based Access',
      'WhatsApp Business API',
      'Payment Gateways',
      'MIS Dashboards',
    ],
    caseStudy: {
      client: 'Northline Distribution',
      challenge:
        'Leads and follow-ups were tracked in spreadsheets, causing missed callbacks and unclear sales ownership.',
      solution:
        'Built a custom sales CRM with automated lead assignment, WhatsApp follow-ups, and a single pipeline dashboard for the team.',
      resultMetric: '41%',
      resultLabel: 'Faster order-to-delivery cycle within the first quarter',
    },
  },
  {
    id: 'erp-software-development',
    index: '05',
    title: 'ERP Software Development',
    shortTitle: 'ERP Software',
    tagline: 'One system for operations, finance, inventory, and people.',
    description:
      'Custom ERP software that connects departments, standardises workflows, and gives leadership reliable numbers in real time.',
    heroSummary:
      'We build ERP systems around your actual operations — HR, payroll, inventory, accounts, purchases, projects, and assets in one accountable platform. The result is fewer manual handoffs, cleaner data, and decisions based on what is really happening.',
    image: '/Images-new/Erp-original.png',
    imageAlt: 'ERP software dashboard with finance, inventory, and operations modules',
    ctaLabel: 'Discuss ERP Software',
    metricValue: '1 view',
    metricLabel: 'Operations, finance, and inventory in one system',
    deliverables: [
      'HRMS & Payroll',
      'Inventory & Accounts',
      'Purchase & Vendor Management',
      'Project & Operations Management',
      'Role-Based Access & MIS',
    ],
    groups: [
      {
        id: 'erp-solutions',
        label: 'ERP Solutions',
        tagline: 'Finance, people, stock, and projects in one ledger.',
        items: [
          'HRMS & Employee Management',
          'Payroll Management',
          'Attendance Management',
          'Inventory Management',
          'Accounts & Finance Management',
          'Purchase & Vendor Management',
          'Project Management',
          'Operations Management',
          'Asset Management',
        ],
      },
      {
        id: 'erp-controls',
        label: 'Controls & Reporting',
        tagline: 'Visibility and permissions built in from day one.',
        items: [
          'Role-Based Access Control',
          'MIS & Reporting Dashboard',
          'Approval Workflows',
          'Document & Record Management',
          'Audit-Friendly Activity Logs',
          'Multi-Location Operations',
        ],
      },
    ],
    stack: [
      'Custom ERP Modules',
      'PostgreSQL & Cloud',
      'Role-Based Access',
      'MIS Dashboards',
      'Secure Backups',
    ],
    caseStudy: {
      client: 'Northline Distribution',
      challenge:
        'Orders, stock, and collections lived in separate spreadsheets, making monthly reporting slow and unreliable.',
      solution:
        'Implemented connected ERP modules for inventory, accounts, and operations with a single MIS dashboard for leadership.',
      resultMetric: '41%',
      resultLabel: 'Faster order-to-delivery cycle after rollout',
    },
  },
  {
    id: 'business-automation-integrations',
    index: '06',
    title: 'Business Automation & Integrations',
    shortTitle: 'Automation',
    tagline: 'Connect your tools and remove repetitive manual work.',
    description:
      'Workflow automation and system integrations that move data between your apps, notify the right people, and keep operations running smoothly.',
    heroSummary:
      'We connect CRMs, ERPs, websites, WhatsApp, payment gateways, and third-party tools into one reliable workflow. Approvals, alerts, lead assignment, and reporting happen automatically — with the control and visibility your team needs.',
    image: '/images/ai.jpg',
    imageAlt: 'Business automation workflow connecting apps, notifications, and dashboards',
    ctaLabel: 'Discuss Automation',
    metricValue: '< 90s',
    metricLabel: 'Typical response time with automated follow-ups',
    deliverables: [
      'Workflow Automation',
      'WhatsApp, Email & SMS Automation',
      'API & Third-Party Integrations',
      'Lead Assignment & Notifications',
      'Reporting Automation',
    ],
    groups: [
      {
        id: 'business-automation',
        label: 'Business Automation',
        tagline: 'Remove manual handoffs without losing control.',
        items: [
          'Workflow Automation',
          'Automated Notifications',
          'WhatsApp Automation',
          'Email Automation',
          'Lead Assignment Automation',
          'Reporting Automation',
          'Approval & Escalation Flows',
        ],
      },
      {
        id: 'integrations',
        label: 'Integrations',
        tagline: 'Make your existing systems work together.',
        items: [
          'API & Third-Party Integrations',
          'Payment Gateway Integration',
          'WhatsApp Business API Integration',
          'CRM & ERP Integrations',
          'Website & App Integrations',
          'Data Sync & Migration',
        ],
      },
    ],
    stack: [
      'APIs & Webhooks',
      'WhatsApp Business API',
      'Payment Gateways',
      'Cloud Functions',
      'Monitoring & Alerts',
    ],
    caseStudy: {
      client: 'Meridian Retail India',
      challenge:
        'Order updates and follow-ups were handled manually across WhatsApp and spreadsheets, slowing response times.',
      solution:
        'Automated lead routing, order notifications, and system integrations across the storefront, CRM, and messaging channels.',
      resultMetric: '< 90s',
      resultLabel: 'Average first response after automation',
    },
  },
  {
    id: 'website-web-app-development',
    index: '07',
    title: 'Website & Web App Development',
    shortTitle: 'Websites & Web Apps',
    tagline: 'Fast, reliable websites and web applications built to scale.',
    description:
      'Corporate websites, e-commerce stores, and custom web applications engineered for performance, clarity, and long-term maintenance.',
    heroSummary:
      'From marketing websites to full web applications and customer portals, we build web products that load fast, look sharp, and are easy to run. Every build is structured for SEO, security, and future growth.',
    image: '/images/software-development.jpg',
    imageAlt: 'Website and web app development workspace with responsive layouts and code',
    ctaLabel: 'Discuss Web Development',
    metricValue: 'Sub-1.2s',
    metricLabel: 'Typical first contentful paint on optimized builds',
    deliverables: [
      'Corporate & Business Websites',
      'E-commerce Development',
      'Custom Web Applications',
      'Landing Pages & Redesigns',
      'Maintenance & Support',
    ],
    groups: [
      {
        id: 'website-development',
        label: 'Website Development',
        tagline: 'Fast, structured websites built to be maintained.',
        items: [
          'Corporate Website',
          'E-commerce Website',
          'Business Website',
          'NGO Website',
          'Educational Website',
          'Sports Website',
          'Portfolio Website',
          'Landing Page Development',
          'Website Redesign',
          'Website Maintenance',
        ],
      },
      {
        id: 'web-applications',
        label: 'Web Applications',
        tagline: 'Custom web software for real business workflows.',
        items: [
          'Custom Web Applications',
          'Customer Portals',
          'Admin Dashboards',
          'SaaS Product Development',
          'Cloud-Based Applications',
          'API Development',
        ],
      },
      {
        id: 'ecommerce-development',
        label: 'E-commerce Development',
        tagline: 'Catalogues, checkout, and logistics in one flow.',
        items: [
          'Online Shopping Platforms',
          'B2B Portals',
          'B2C Platforms',
          'Payment Gateway Integration',
          'Inventory Integration',
          'Order Management Systems',
          'Vendor Management Systems',
        ],
      },
    ],
    stack: [
      'TypeScript',
      'React & Next.js',
      'Node.js',
      'PostgreSQL & Cloud',
      'SEO & Analytics',
    ],
    caseStudy: {
      client: 'Meridian Retail India',
      challenge:
        'A slow storefront and disconnected checkout created drop-offs and high support volume.',
      solution:
        'Built a fast e-commerce web experience with integrated checkout, order tracking, and automated customer updates.',
      resultMetric: '+34%',
      resultLabel: 'Increase in repeat checkout conversion within 90 days',
    },
  },
  {
    id: 'mobile-app-development',
    index: '08',
    title: 'Mobile App Development',
    shortTitle: 'Mobile Apps',
    tagline: 'Useful mobile apps for customers, teams, and operations.',
    description:
      'Android and iOS applications designed for real-world use — from customer apps and booking flows to internal team tools.',
    heroSummary:
      'We design and build mobile apps that are simple to use and reliable in production. Whether you need a customer-facing app, an on-demand service app, or an internal operations app, we handle the product, build, and launch.',
    image: '/Images-new/mobile%20app.png',
    imageAlt:
      'Phone showing a mobile app interface alongside a development workspace and code editor',
    ctaLabel: 'Discuss Mobile App',
    metricValue: 'iOS + Android',
    metricLabel: 'Cross-platform apps built for real users',
    deliverables: [
      'Android Applications',
      'iOS Applications',
      'Hybrid Applications',
      'On-Demand & E-commerce Apps',
      'Support & Maintenance',
    ],
    groups: [
      {
        id: 'mobile-development',
        label: 'Mobile Application Development',
        tagline: 'Native-quality iOS and Android products.',
        items: [
          'Android Applications',
          'iOS Applications',
          'Hybrid Applications',
          'Customer Applications',
          'Employee Applications',
          'Beneficiary Applications',
          'E-commerce Applications',
          'On-Demand Service Applications',
          'Sports Applications',
        ],
      },
      {
        id: 'app-support',
        label: 'Launch & Support',
        tagline: 'Keep your app stable after release.',
        items: [
          'App Store & Play Store Launch',
          'API Integration',
          'Push Notifications',
          'Performance Optimisation',
          'Bug Fixing',
          'Ongoing Maintenance',
        ],
      },
    ],
    stack: [
      'React Native',
      'TypeScript',
      'Node.js APIs',
      'Cloud Hosting',
      'Analytics & Crash Monitoring',
    ],
    caseStudy: {
      client: 'Aster Field Services',
      challenge:
        'Field teams relied on calls and spreadsheets, making job updates and customer communication slow.',
      solution:
        'Delivered a mobile app for job assignment, status updates, and customer notifications connected to the central system.',
      resultMetric: '2x',
      resultLabel: 'Faster field update cycle after launch',
    },
  },
  {
    id: 'ai-cloud',
    index: '09',
    title: 'AI, Cloud & Emerging Technologies',
    shortTitle: 'AI & Cloud',
    tagline: 'Future-proof operations with AI tools and secure cloud infrastructure.',
    description:
      'Applied AI, cloud engineering, and security hardening that make automation dependable rather than experimental.',
    heroSummary:
      'We deploy AI where it measurably removes work — support, voice, document intelligence — and run it on cloud infrastructure that is monitored, backed up, and secured.',
    image: '/images/ai.jpg',
    imageAlt: 'AI and cloud computing infrastructure with machine learning and security modules',
    ctaLabel: 'Discuss AI & Cloud',
    metricValue: '99.95%',
    metricLabel: 'Managed cloud uptime across production deployments',
    deliverables: [
      'AI Chatbots & Voice Agents',
      'AI Business Automation',
      'AWS Cloud Solutions',
      'Cloud Migration',
      'Cybersecurity',
    ],
    groups: [
      {
        id: 'artificial-intelligence',
        label: 'Artificial Intelligence',
        tagline: 'AI that removes real work from real teams.',
        items: [
          'AI Chatbot Development',
          'Customer Support Chatbots',
          'AI Voice Agents',
          'AI-Powered CRM',
          'AI Content Generation Solutions',
          'AI Business Automation',
          'AI Data Analysis',
        ],
      },
      {
        id: 'cloud-infrastructure',
        label: 'Cloud & Infrastructure',
        tagline: 'Managed hosting built for uptime and recovery.',
        items: [
          'AWS Cloud Solutions',
          'Cloud Hosting',
          'Server Setup & Management',
          'Cloud Migration',
          'Database Hosting',
          'Backup & Recovery',
        ],
      },
      {
        id: 'cybersecurity',
        label: 'Cybersecurity',
        tagline: 'Protect the product, the data, and the access layer.',
        items: [
          'Website Security',
          'Application Security',
          'Data Protection',
          'Security Audits',
          'Access Control',
          'Server Security',
        ],
      },
    ],
    stack: [
      'AWS & Cloud Hosting',
      'LLM Integration',
      'AI Voice & Chat',
      'Security Audits',
      'Backup & Recovery',
    ],
    caseStudy: {
      client: 'FinEdge Financial Services',
      challenge:
        'Rising support volume and an ageing hosting setup created reliability risk during peak transaction hours.',
      solution:
        'Deployed a grounded support assistant on a hardened, monitored cloud environment with tested backup and recovery.',
      resultMetric: '99.95%',
      resultLabel: 'Measured uptime across managed production workloads',
    },
  },
];

export const CROSS_VERTICAL_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'social-media',
    vertical: 'Marketing & Growth',
    title: 'Social Media Marketing',
    description:
      'Plan, produce, and manage social channels with a disciplined editorial calendar built around audience retention.',
    outcome: '3.4x organic engagement growth in 90 days',
  },
  {
    id: 'email-whatsapp',
    vertical: 'Marketing & Growth',
    title: 'Email & WhatsApp Marketing',
    description:
      'Orchestrate lifecycle email and WhatsApp Business journeys that keep customers informed and moving toward conversion.',
    outcome: '68% average campaign read rate',
  },
  {
    id: 'video-reels',
    vertical: 'Social & Creative',
    title: 'Video Editing & Reels',
    description:
      'Short-form video, product reels, and crisp motion edits engineered to make campaigns unmistakable in crowded feeds.',
    outcome: '4.2x average watch-through completion',
  },
  {
    id: 'ecommerce',
    vertical: 'Software & Applications',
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
      'Hi Neha — thank you for speaking with our desk. Your 30-minute project walkthrough is confirmed for Tuesday at 3:00 PM IST.',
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
    featured: true,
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
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  // Management
  {
    name: 'Ankit Shah',
    role: 'Co-Founder',
    department: 'Management',
    bio: 'Shapes Acticos’ growth strategy, strategic partnerships, and new business opportunities, helping connect multidisciplinary teams around measurable client outcomes.',
    initials: 'AS',
    photo: ankitShahPhoto,
    focus: 'Growth · Partnerships',
  },
  {
    name: 'Dr Nidhi Shah',
    role: 'Director – Healthcare & Wellness',
    department: 'Management',
    bio: 'Guides healthcare and wellness-focused initiatives, bringing clinical perspective and trusted advisory expertise to cross-disciplinary client engagements.',
    initials: 'NS',
    photo: drNidhiPhoto,
    focus: 'Healthcare · Advisory',
  },
  {
    name: 'Priyank Shah',
    role: 'Co-Founder',
    department: 'Management',
    bio: 'Sets the firm’s direction, strategic partnerships, and long-term vision across every practice, ensuring consistent accountability from planning through delivery.',
    initials: 'PS',
    photo: priyankShahPhoto,
    focus: 'Vision · Partnerships',
  },
  {
    name: 'Ganesh Salkar',
    role: 'Managing Partner',
    department: 'Management',
    bio: 'Leads client governance and translates business goals into accountable delivery, overseeing engagements to ensure clear communication and measurable outcomes.',
    initials: 'GS',
    photo: ganeshSalkarPhoto,
    focus: 'Client Governance · Growth',
  },
  {
    name: 'Hema Tiwari',
    role: 'People & Culture Lead',
    department: 'Management',
    bio: 'Builds the people systems, culture, and hiring engine behind the delivery pods, supporting team growth and keeping every practice aligned.',
    initials: 'HT',
    photo: hemaTiwariPhoto,
    focus: 'People · Culture',
  },
  {
    name: 'Pooja Pal',
    role: 'Client Success Manager',
    department: 'Management',
    bio: 'Keeps every engagement on track with clear communication, proactive coordination, and measurable outcomes that strengthen long-term client relationships.',
    initials: 'PP',
    photo: poojaPalPhoto,
    focus: 'Client Success · Delivery',
  },

  // Development
  {
    name: 'Shon Fernandes',
    role: 'Developer',
    department: 'Development',
    bio: 'Builds fast, resilient product experiences across the modern web stack, turning product requirements into reliable, maintainable interfaces.',
    initials: 'SF',
    photo: shonFernandesPhoto,
    focus: 'Web Platforms · APIs',
  },
  {
    name: 'Joseph Shetty',
    role: 'Full-Stack Developer',
    department: 'Development',
    bio: 'Connects front-end craft with dependable backend architecture and integrations, delivering complete web applications from interface to data layer.',
    initials: 'JS',
    photo: josephShettyPhoto,
    focus: 'Full-Stack · Integrations',
  },
  {
    name: 'Vinay Pawar',
    role: 'Cloud & DevOps Engineer',
    department: 'Development',
    bio: 'Keeps production fast, observable, and secure across cloud infrastructure, managing deployments, monitoring, and reliability for live applications.',
    initials: 'VP',
    photo: vinayPawarPhoto,
    focus: 'Cloud · DevOps',
  },
  {
    name: 'Jay Varma',
    role: 'Web Developer',
    department: 'Development',
    bio: 'Builds responsive, high-performance websites with clean structure and modern web standards, focused on speed, accessibility, and usability.',
    initials: 'JV',
    photo: jayVarmaPhoto,
    focus: 'Web Development · Frontend',
  },

  // Digital and Creatives
  {
    name: 'Shagun Dewadia',
    role: 'Social Media Executive',
    department: 'Digital and Creatives',
    bio: 'Plans and publishes engaging social content, supports campaign rollouts, and helps grow brand presence across key digital channels.',
    initials: 'SD',
    photo: shagunDewadiaPhoto,
    focus: 'Social Media · Content',
  },
  {
    name: 'Mittal Bharwad',
    role: 'Graphic Designer',
    department: 'Digital and Creatives',
    bio: 'Creates on-brand visual assets for social media, campaigns, and digital platforms, turning briefs into clear and engaging creative work.',
    initials: 'MB',
    photo: mittalBharwadPhoto,
    focus: 'Graphic Design · Branding',
  },
  {
    name: 'Chaya Kumari',
    role: 'Digital Marketing Executive',
    department: 'Digital and Creatives',
    bio: 'Supports digital campaigns, content scheduling, and performance tracking, helping turn marketing plans into consistent day-to-day execution.',
    initials: 'CK',
    photo: chaayaKumariPhoto,
    focus: 'Digital Marketing · Campaigns',
  },
  {
    name: 'Priya Tiwari',
    role: 'Digital Growth Strategist',
    department: 'Digital and Creatives',
    bio: 'Connects search, content, and digital touchpoints into one growth engine, building strategies that improve visibility, traffic, and conversions.',
    initials: 'PT',
    photo: priyaTiwariPhoto,
    focus: 'Digital Strategy · SEO',
  },
  {
    name: 'Aarti Desvariya',
    role: 'Creative Director',
    department: 'Digital and Creatives',
    bio: 'Owns brand identity, art direction, and the editorial quality of every launch, guiding creative teams to deliver distinctive and consistent work.',
    initials: 'AD',
    photo: aartiDesvariyaPhoto,
    focus: 'Brand Systems · Art Direction',
  },
  {
    name: 'Dhanashree Godke',
    role: 'Product Designer',
    department: 'Digital and Creatives',
    bio: 'Shapes design systems into clear, accessible, high-conversion interfaces, working closely with developers to bring thoughtful product experiences to life.',
    initials: 'DG',
    photo: dhanashreeGodkePhoto,
    focus: 'Product Design · UX Systems',
  },

  // Marketing
  {
    name: 'Varsha Tambe',
    role: 'Marketing Executive',
    department: 'Marketing',
    bio: 'Supports campaign planning, content coordination, and market research, helping marketing initiatives reach the right audience on time.',
    initials: 'VT',
    photo: varshaTambePhoto,
    focus: 'Campaigns · Coordination',
  },
  {
    name: 'Kanchan Gupta',
    role: 'Brand & Content Executive',
    department: 'Marketing',
    bio: 'Develops and coordinates brand content across channels, helping keep messaging consistent and campaigns organized from concept to publication.',
    initials: 'KG',
    photo: kanchanGuptaPhoto,
    focus: 'Brand Content · Campaigns',
  },
  {
    name: 'Ankita Chauhan',
    role: 'Performance Marketing Lead',
    department: 'Marketing',
    bio: 'Runs paid acquisition, lifecycle funnels, and performance reporting that compounds, optimizing campaigns to improve reach, leads, and measurable ROI.',
    initials: 'AC',
    photo: ankitaChauhanPhoto,
    focus: 'Paid Media · Lifecycle',
  },
  {
    name: 'Mahima Redkar',
    role: 'Brand Strategist',
    department: 'Marketing',
    bio: 'Turns positioning into campaigns, stories, and content that earn attention, building brand narratives that connect with audiences and support business growth.',
    initials: 'MR',
    photo: mahimaRedkarPhoto,
    focus: 'Brand Narrative · Content',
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
      'For data access or deletion requests, contact sales@acticosinfotech.com.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Updated November 2026',
    body: [
      'All marketing, creative, CRM, software, cloud, and media engagements are governed by mutually executed Statements of Work specifying deliverables, timelines, and IP transfer terms.',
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
