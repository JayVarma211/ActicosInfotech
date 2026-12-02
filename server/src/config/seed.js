import { CmsModel } from '../models/cms.model.js';

const DEFAULT_TEAM = [
  {
    name: 'Ganesh',
    role: 'Managing Partner',
    department: 'Management',
    bio: 'Business direction, strategic partnerships, and accountability across client engagements.',
    photo: '/src/assets/images/team_ganesh_lead_1796114860172.jpg',
    sortOrder: 1,
  },
  {
    name: 'Shital',
    role: 'Operations Partner',
    department: 'Management',
    bio: 'Operations, people culture, and day-to-day coordination across all five practices.',
    photo: '/src/assets/images/team_shital_lead_1796114860305.jpg',
    sortOrder: 2,
  },
  {
    name: 'Riya Mehta',
    role: 'Operations Lead',
    department: 'Management',
    bio: 'Coordinates internal sprints, cross-vertical milestones, and client delivery schedules.',
    photo: '/src/assets/images/team_riya_ops_1796115051022.jpg',
    sortOrder: 3,
  },
  {
    name: 'Kunal Shah',
    role: 'Finance Manager',
    department: 'Management',
    bio: 'Handles commercial structuring, compliance governance, and financial reporting.',
    photo: '/src/assets/images/team_kunal_finance_1796115051578.jpg',
    sortOrder: 4,
  },
  {
    name: 'Deepak',
    role: 'Engineering Lead',
    department: 'Development',
    bio: 'Technical architecture and end-to-end product delivery from specification to launch.',
    photo: '/src/assets/images/team_deepak_lead_1796114859794.jpg',
    sortOrder: 5,
  },
  {
    name: 'Arjun Patel',
    role: 'Full-Stack Developer',
    department: 'Development',
    bio: 'Engineers web platforms and connects front-end interfaces with resilient backend services.',
    photo: '/src/assets/images/team_arjun_dev_1796115052555.jpg',
    sortOrder: 6,
  },
  {
    name: 'Meera Joshi',
    role: 'Frontend Developer',
    department: 'Development',
    bio: 'Translates design systems into responsive, high-framerate, accessible interfaces.',
    photo: '/src/assets/images/team_meera_frontend_1796115052558.jpg',
    sortOrder: 7,
  },
  {
    name: 'Rohan Desai',
    role: 'Backend Developer',
    department: 'Development',
    bio: 'Designs data schemas, webhook pipelines, and automated WhatsApp & SMS integrations.',
    photo: '/src/assets/images/team_rohan_backend_1796115053258.jpg',
    sortOrder: 8,
  },
  {
    name: 'Ananya Verma',
    role: 'Creative Director',
    department: 'Creative',
    bio: 'Leads brand identity systems, UI/UX direction, and editorial visual storytelling.',
    photo: '/src/assets/images/team_ananya_creative_1796114861534.jpg',
    sortOrder: 9,
  },
  {
    name: 'Vivaan Bhatt',
    role: 'Content Lead',
    department: 'Marketing',
    bio: 'Plans and produces narrative content across brand, social, and campaign channels.',
    photo: '/src/assets/images/team_vivaan_marketing_1796114862214.jpg',
    sortOrder: 10,
  },
  {
    name: 'Shon',
    role: 'Digital Lead',
    department: 'Digital',
    bio: 'Oversees digital products, growth performance, and conversion-focused online experiences.',
    photo: '/src/assets/images/team_shon_digital_1796114861659.jpg',
    sortOrder: 11,
  },
  {
    name: 'Kabir Malhotra',
    role: 'Performance Marketer',
    department: 'Digital',
    bio: 'Manages paid acquisition budgets, creative testing, and weekly ROAS reporting.',
    photo: '/src/assets/images/team_kabir_growth_1796115053624.jpg',
    sortOrder: 12,
  },
  {
    name: 'Siddharth Nair',
    role: 'Motion & Video Lead',
    department: 'Creative',
    bio: 'Directs short-form reels, product launch films, and kinetic campaign graphics.',
    photo: '',
    sortOrder: 13,
  },
  {
    name: 'Nandini Rao',
    role: 'Campaign Strategist',
    department: 'Marketing',
    bio: 'Coordinates lifecycle WhatsApp, email journeys, and multi-channel campaign execution.',
    photo: '',
    sortOrder: 14,
  },
  {
    name: 'Tara Singh',
    role: 'SEO Specialist',
    department: 'Digital',
    bio: 'Architects technical search visibility, schema markup, and content hierarchy.',
    photo: '',
    sortOrder: 15,
  },
  {
    name: 'Dev Kulkarni',
    role: 'Event Producer',
    department: 'Marketing',
    bio: 'Directs live stage operations, corporate summits, and hybrid audience experiences.',
    photo: '',
    sortOrder: 16,
  },
];

export async function seedDefaultsIfEmpty() {
  const existingTeam = await CmsModel.listTeam();
  if (existingTeam.length === 0) {
    for (const member of DEFAULT_TEAM) {
      await CmsModel.createTeamMember(member);
    }
    console.log(`[Seed] Seeded ${DEFAULT_TEAM.length} default team members.`);
  }
}
