import { CmsModel } from '../models/cms.model.js';

export const DEFAULT_TEAM = [
  // Management
  {
    name: 'Ankit Shah',
    role: 'Co-Founder',
    department: 'Management',
    bio: 'Shapes Acticos’ growth strategy, strategic partnerships, and new business opportunities, helping connect multidisciplinary teams around measurable client outcomes.',
    photo: '/src/assets/Team Images/ankit shah.png',
    sortOrder: 1,
  },
  {
    name: 'Dr Nidhi Shah',
    role: 'Director – Healthcare & Wellness',
    department: 'Management',
    bio: 'Guides healthcare and wellness-focused initiatives, bringing clinical perspective and trusted advisory expertise to cross-disciplinary client engagements.',
    photo: '/src/assets/Team Images/dr nidhi.png',
    sortOrder: 2,
  },
  {
    name: 'Priyank Shah',
    role: 'Co-Founder',
    department: 'Management',
    bio: 'Sets the firm’s direction, strategic partnerships, and long-term vision across every practice, ensuring consistent accountability from planning through delivery.',
    photo: '/src/assets/Team Images/Priyank shah.jpeg',
    sortOrder: 3,
  },
  {
    name: 'Ganesh Salkar',
    role: 'Managing Partner',
    department: 'Management',
    bio: 'Leads client governance and translates business goals into accountable delivery, overseeing engagements to ensure clear communication and measurable outcomes.',
    photo: '/src/assets/Team Images/Ganesh Salkar.jpeg',
    sortOrder: 4,
  },
  {
    name: 'Hema Tiwari',
    role: 'People & Culture Lead',
    department: 'Management',
    bio: 'Builds the people systems, culture, and hiring engine behind the delivery pods, supporting team growth and keeping every practice aligned.',
    photo: '/src/assets/Team Images/hema tiwari.jpeg',
    sortOrder: 5,
  },
  {
    name: 'Pooja Pal',
    role: 'Client Success Manager',
    department: 'Management',
    bio: 'Keeps every engagement on track with clear communication, proactive coordination, and measurable outcomes that strengthen long-term client relationships.',
    photo: '/src/assets/Team Images/pooja pal.jpeg',
    sortOrder: 6,
  },

  // Development
  {
    name: 'Shon Fernandes',
    role: 'Developer',
    department: 'Development',
    bio: 'Builds fast, resilient product experiences across the modern web stack, turning product requirements into reliable, maintainable interfaces.',
    photo: '/src/assets/Team Images/Shon Fernandes.jpeg',
    sortOrder: 7,
  },
  {
    name: 'Joseph Shetty',
    role: 'Full-Stack Developer',
    department: 'Development',
    bio: 'Connects front-end craft with dependable backend architecture and integrations, delivering complete web applications from interface to data layer.',
    photo: '/src/assets/Team Images/Joseph shetty.jpeg',
    sortOrder: 8,
  },
  {
    name: 'Vinay Pawar',
    role: 'Cloud & DevOps Engineer',
    department: 'Development',
    bio: 'Keeps production fast, observable, and secure across cloud infrastructure, managing deployments, monitoring, and reliability for live applications.',
    photo: '/src/assets/Team Images/Vinay Pawar.jpeg',
    sortOrder: 9,
  },
  {
    name: 'Jay Varma',
    role: 'Web Developer',
    department: 'Development',
    bio: 'Builds responsive, high-performance websites with clean structure and modern web standards, focused on speed, accessibility, and usability.',
    photo: '/src/assets/Team Images/Jay Varma.jpeg',
    sortOrder: 10,
  },

  // Digital and Creatives
  {
    name: 'Shagun Dewadia',
    role: 'Social Media Executive',
    department: 'Digital and Creatives',
    bio: 'Plans and publishes engaging social content, supports campaign rollouts, and helps grow brand presence across key digital channels.',
    photo: '/src/assets/Team Images/Shagun Dewadia.jpeg',
    sortOrder: 11,
  },
  {
    name: 'Mittal Bharwad',
    role: 'Graphic Designer',
    department: 'Digital and Creatives',
    bio: 'Creates on-brand visual assets for social media, campaigns, and digital platforms, turning briefs into clear and engaging creative work.',
    photo: '/src/assets/Team Images/mittal bharwad.jpg',
    sortOrder: 12,
  },
  {
    name: 'Chaya Kumari',
    role: 'Digital Marketing Executive',
    department: 'Digital and Creatives',
    bio: 'Supports digital campaigns, content scheduling, and performance tracking, helping turn marketing plans into consistent day-to-day execution.',
    photo: '/src/assets/Team Images/chaaya kumari.jpg',
    sortOrder: 13,
  },
  {
    name: 'Priya Tiwari',
    role: 'Digital Growth Strategist',
    department: 'Digital and Creatives',
    bio: 'Connects search, content, and digital touchpoints into one growth engine, building strategies that improve visibility, traffic, and conversions.',
    photo: '/src/assets/Team Images/priya tiwari.jpeg',
    sortOrder: 14,
  },
  {
    name: 'Aarti Desvariya',
    role: 'Creative Director',
    department: 'Digital and Creatives',
    bio: 'Owns brand identity, art direction, and the editorial quality of every launch, guiding creative teams to deliver distinctive and consistent work.',
    photo: '/src/assets/Team Images/Aarti Desvariya.jpeg',
    sortOrder: 15,
  },
  {
    name: 'Dhanashree Godke',
    role: 'Product Designer',
    department: 'Digital and Creatives',
    bio: 'Shapes design systems into clear, accessible, high-conversion interfaces, working closely with developers to bring thoughtful product experiences to life.',
    photo: '/src/assets/Team Images/Dhanashree Godke.jpeg',
    sortOrder: 16,
  },

  // Marketing
  {
    name: 'Varsha Tambe',
    role: 'Marketing Executive',
    department: 'Marketing',
    bio: 'Supports campaign planning, content coordination, and market research, helping marketing initiatives reach the right audience on time.',
    photo: '/src/assets/Team Images/varsha tambe.jpg',
    sortOrder: 17,
  },
  {
    name: 'Kanchan Gupta',
    role: 'Brand & Content Executive',
    department: 'Marketing',
    bio: 'Develops and coordinates brand content across channels, helping keep messaging consistent and campaigns organized from concept to publication.',
    photo: '/src/assets/Team Images/kanchan gupta.jpg',
    sortOrder: 18,
  },
  {
    name: 'Ankita Chauhan',
    role: 'Performance Marketing Lead',
    department: 'Marketing',
    bio: 'Runs paid acquisition, lifecycle funnels, and performance reporting that compounds, optimizing campaigns to improve reach, leads, and measurable ROI.',
    photo: '/src/assets/Team Images/ankita chauhan.jpeg',
    sortOrder: 19,
  },
  {
    name: 'Mahima Redkar',
    role: 'Brand Strategist',
    department: 'Marketing',
    bio: 'Turns positioning into campaigns, stories, and content that earn attention, building brand narratives that connect with audiences and support business growth.',
    photo: '/src/assets/Team Images/mahima redkar.jpeg',
    sortOrder: 20,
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
