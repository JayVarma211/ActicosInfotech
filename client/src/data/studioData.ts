import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardList,
  Dumbbell,
  FileText,
  Globe,
  Home,
  Image,
  Mail,
  Package,
  Percent,
  QrCode,
  Receipt,
  Rocket,
  Search,
  ShoppingBag,
  TrendingUp,
  Truck,
  Type,
  Users,
  Utensils,
  Wallet,
  Wrench,
} from 'lucide-react';

export type ToolCategory = 'Website' | 'Finance' | 'Business' | 'Marketing' | 'Content';

export interface ToolItem {
  slug: string;
  title: string;
  description: string;
  category: ToolCategory;
  icon: LucideIcon;
}

export const TOOL_CATEGORIES: { name: ToolCategory; slug: string }[] = [
  { name: 'Website', slug: 'website' },
  { name: 'Finance', slug: 'finance' },
  { name: 'Business', slug: 'business' },
  { name: 'Marketing', slug: 'marketing' },
  { name: 'Content', slug: 'content' },
];

export const TOOLS: ToolItem[] = [
  {
    slug: 'free-website-audit',
    title: 'Free Website Audit',
    description:
      "Instant score for your website's SEO, speed, mobile-friendliness, security and lead capture.",
    category: 'Website',
    icon: Search,
  },
  {
    slug: 'image-compressor',
    title: 'Image Compressor',
    description:
      'Compress, resize and convert images to WebP or JPG in your browser. Nothing is uploaded.',
    category: 'Website',
    icon: Image,
  },
  {
    slug: 'meta-tag-serp-preview',
    title: 'Meta Tag & SERP Preview',
    description:
      'Write SEO titles and descriptions with live Google and social previews, then copy the code.',
    category: 'Website',
    icon: Globe,
  },
  {
    slug: 'gst-calculator',
    title: 'GST Calculator',
    description:
      'Add or remove GST at 5%, 18%, 40% or any custom rate, with CGST/SGST and IGST split.',
    category: 'Finance',
    icon: Percent,
  },
  {
    slug: 'gst-invoice-generator',
    title: 'GST Invoice Generator',
    description:
      'Create professional GST invoices with line items, taxes and your logo. Download as PDF.',
    category: 'Business',
    icon: Receipt,
  },
  {
    slug: 'qr-code-generator',
    title: 'QR Code Generator',
    description:
      'Create QR codes for links, WhatsApp, UPI payments, Wi-Fi and contact cards. Download PNG or SVG.',
    category: 'Business',
    icon: QrCode,
  },
  {
    slug: 'quotation-maker',
    title: 'Quotation Maker',
    description:
      'Make a clear quotation or estimate with GST, discount, terms and a valid-until date.',
    category: 'Business',
    icon: FileText,
  },
  {
    slug: 'payment-receipt-maker',
    title: 'Payment Receipt Maker',
    description:
      'Create a receipt for cash, UPI, cheque or bank payments, with the amount in words.',
    category: 'Business',
    icon: Wallet,
  },
  {
    slug: 'purchase-order-maker',
    title: 'Purchase Order Maker',
    description:
      'Write a purchase order for your supplier with items, rates, GST and a delivery date.',
    category: 'Business',
    icon: ClipboardList,
  },
  {
    slug: 'delivery-challan-maker',
    title: 'Delivery Challan Maker',
    description:
      'List the goods you are sending, with quantities and space for the receiver to sign.',
    category: 'Business',
    icon: Truck,
  },
  {
    slug: 'salary-slip-maker',
    title: 'Salary Slip Maker',
    description:
      'Create a monthly salary slip with earnings, deductions and net pay in words.',
    category: 'Business',
    icon: Users,
  },
  {
    slug: 'email-signature-generator',
    title: 'Email Signature Generator',
    description:
      'Create a professional HTML email signature for Gmail and Outlook in a minute.',
    category: 'Business',
    icon: Mail,
  },
  {
    slug: 'ads-roi-calculator',
    title: 'Ads ROI Calculator',
    description:
      'Estimate leads, sales, cost per lead, ROAS and profit from your ad budget.',
    category: 'Marketing',
    icon: BarChart3,
  },
  {
    slug: 'word-counter',
    title: 'Word Counter',
    description:
      'Count words, characters, sentences and reading time, and see top keyword density.',
    category: 'Content',
    icon: Type,
  },
];

export const FEATURED_TOOL_SLUGS = [
  'free-website-audit',
  'gst-calculator',
  'gst-invoice-generator',
  'qr-code-generator',
  'quotation-maker',
  'payment-receipt-maker',
];

export interface WorkProject {
  slug: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  stack: string[];
  image: string;
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: 'ngo-crm',
    category: 'NGO & impact operations',
    title: 'NGO CRM',
    image: '/Workimages/opt/ngo-crm.png',
    description:
      'A purpose-built CRM for NGOs to manage donors, beneficiaries, campaigns, and field activities with clear visibility across programs.',
    features: [
      'Donor, volunteer, and beneficiary records in one place',
      'Donation tracking with receipts and campaign-wise reporting',
      'Program, outreach, and case management workflows',
      'Task, follow-up, and field activity coordination',
      'Impact dashboards and stakeholder-ready reports',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'REST API'],
  },
  {
    slug: 'hr-attendance',
    category: 'Workforce management',
    title: 'HR & Attendance',
    image: '/Workimages/opt/hr-attendance.jpg',
    description:
      'An end-to-end people system for employee records, attendance, leave, shifts, and payroll-ready reporting across teams and locations.',
    features: [
      'Employee records and organisation structure',
      'Biometric and geo-tagged attendance capture',
      'Leave, shift, and attendance policy management',
      'Payroll-ready timesheets and compliance reports',
      'Role-based manager and employee dashboards',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
  },
  {
    slug: 'lead-crm',
    category: 'Sales & CRM',
    title: 'Lead CRM',
    image: '/Workimages/opt/lead-crm.jpg',
    description:
      'A lead-to-order CRM that keeps every enquiry, follow-up, quotation, and conversation visible to the entire sales team.',
    features: [
      'Lead capture from web, WhatsApp, calls, and referrals',
      'Rule-based assignment and automated follow-up reminders',
      'Visual pipeline with complete activity history',
      'Quotation, proposal, and approval workflows',
      'Sales dashboards and management MIS reports',
    ],
    stack: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
  },
  {
    slug: 'sales-department-system',
    category: 'Sales operations',
    title: 'Sales Department System',
    image: '/Workimages/opt/sales-department.jpg',
    description:
      'A structured sales workspace that connects enquiries, quotations, orders, targets, and collections from first contact to closed order.',
    features: [
      'Enquiry to quotation to order workflow',
      'Customer, product, and price-list management',
      'Sales targets, incentives, and performance tracking',
      'Follow-up reminders, approvals, and handover notes',
      'Order pipeline, collections, and revenue dashboards',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'REST API'],
  },
];

export interface ReadySystem {
  slug: string;
  category: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image?: string;
}

export const READY_SYSTEMS: ReadySystem[] = [
  {
    slug: 'dental-wellness-clinics',
    category: 'Healthcare',
    title: 'Dental & Wellness Clinics',
    image: '/Workimages/opt/dental-clinics.jpg',
    description:
      'Scheduling, patient histories, treatment notes, and everyday billing for single or multi-location practices.',
    icon: Activity,
  },
  {
    slug: 'coaching-education-centres',
    category: 'Education',
    title: 'Coaching & Education Centres',
    image: '/Workimages/opt/coaching-education.jpg',
    description:
      'Batch planning, student records, fee collection, attendance, and parent updates in one academic workspace.',
    icon: BookOpen,
  },
  {
    slug: 'property-real-estate-teams',
    category: 'Real estate',
    title: 'Property & Real Estate Teams',
    image: '/Workimages/opt/real-estate.jpg',
    description:
      'Track enquiries, site visits, unit availability, bookings, and payment schedules from one pipeline.',
    icon: Home,
  },
  {
    slug: 'workshops-field-service',
    category: 'Service operations',
    title: 'Workshops & Field Service',
    image: '/Workimages/opt/workshops-field-service.jpg',
    description:
      'Job cards, technician scheduling, spare-part tracking, AMC contracts, and service invoices.',
    icon: Wrench,
  },
  {
    slug: 'd2c-multi-store-retail',
    category: 'Retail & commerce',
    title: 'D2C Brands & Multi-Store Retail',
    image: '/Workimages/opt/d2c-retail.jpg',
    description:
      'Unified billing, stock visibility, purchase planning, and order dispatch across outlets and channels.',
    icon: ShoppingBag,
  },
  {
    slug: 'cafes-cloud-kitchens-dining',
    category: 'Food & hospitality',
    title: 'Cafés, Cloud Kitchens & Dining',
    image: '/Workimages/opt/cafes-dining.jpg',
    description:
      'Table orders, kitchen tickets, takeaway menus, stock consumption, and daily close-up summaries.',
    icon: Utensils,
  },
  {
    slug: 'fleet-transport-operators',
    category: 'Logistics',
    title: 'Fleet & Transport Operators',
    image: '/Workimages/opt/fleet-transport.jpg',
    description:
      'Vehicle schedules, trip expenses, driver records, delivery proofs, and customer billing in one place.',
    icon: Truck,
  },
  {
    slug: 'staffing-talent-partners',
    category: 'Staffing',
    title: 'Staffing & Talent Partners',
    image: '/Workimages/opt/staffing-talent.jpg',
    description:
      'Requisition tracking, candidate pipelines, interview feedback, offer rollouts, and placement billing.',
    icon: Users,
  },
  {
    slug: 'lending-credit-teams',
    category: 'Financial services',
    title: 'Lending & Credit Teams',
    image: '/Workimages/opt/lending-credit.jpg',
    description:
      'Loan applications, document checks, approval stages, repayment schedules, and collection follow-ups.',
    icon: Wallet,
  },
  {
    slug: 'salons-spas-fitness-studios',
    category: 'Beauty & wellness',
    title: 'Salons, Spas & Fitness Studios',
    image: '/Workimages/opt/salons-spa-fitness.jpg',
    description:
      'Memberships, appointment books, service packages, therapist rosters, and renewal reminders.',
    icon: Dumbbell,
  },
  {
    slug: 'exhibitions-event-agencies',
    category: 'Events & media',
    title: 'Exhibitions & Event Agencies',
    image: '/Workimages/opt/exhibitions-events.jpg',
    description:
      'Exhibitor lists, stall allocations, schedules, crew assignments, and post-event settlement reports.',
    icon: CalendarDays,
  },
  {
    slug: 'agri-trade-distribution',
    category: 'Agri & distribution',
    title: 'Agri Trade & Distribution',
    image: '/Workimages/opt/agri-trade.jpg',
    description:
      'Crop lots, weighbridge entries, farmer ledgers, grading, dispatch, and seasonal settlement records.',
    icon: Package,
  },
];

export interface CompanySize {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const COMPANY_SIZES: CompanySize[] = [
  {
    title: 'Small businesses',
    description: 'One simple system for enquiries, billing, and follow-ups.',
    icon: Rocket,
  },
  {
    title: 'Growing companies',
    description: 'Join sales, operations, accounts, and people as the team grows.',
    icon: TrendingUp,
  },
  {
    title: 'Large companies',
    description: 'Many branches, many roles, one reliable set of numbers.',
    icon: Building2,
  },
];
