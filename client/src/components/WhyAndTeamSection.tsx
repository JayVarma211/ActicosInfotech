import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { TEAM_MEMBERS, WHY_PILLARS } from '../data/acticosData';
import { getApi } from '../utils/api';

gsap.registerPlugin(ScrollTrigger);

const DEPARTMENTS = ['All', 'Management', 'Development', 'Creative', 'Marketing', 'Digital'] as const;

export default function WhyAndTeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [departmentFilter, setDepartmentFilter] =
    useState<(typeof DEPARTMENTS)[number]>('All');
  const [teamMembers, setTeamMembers] = useState(TEAM_MEMBERS);

  useEffect(() => {
    getApi<{
      team?: Array<{
        name: string;
        role: string;
        department: string;
        bio: string;
        photo?: string;
      }>;
      images?: Array<{ slotKey: string; imageUrl: string }>;
    }>('/public/cms')
      .then((res) => {
        const dbImages = res.data?.images || [];
        const dbTeam = res.data?.team || [];
        const source = dbTeam.length > 0 ? dbTeam : TEAM_MEMBERS;
        const mapped = source.map((m) => {
          const slot = `team-${m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
          const imgMatch = dbImages.find((i) => i.slotKey === slot);
          return {
            name: m.name,
            role: m.role,
            department: m.department as typeof TEAM_MEMBERS[number]['department'],
            bio: m.bio,
            photo: imgMatch?.imageUrl || m.photo || '',
            initials: m.name
              .split(' ')
              .map((p) => p[0])
              .join('')
              .slice(0, 2)
              .toUpperCase(),
          };
        });
        setTeamMembers(mapped);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.pillar-reveal', {
        y: 20,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.pillars-bento',
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const photographedTeam = teamMembers.filter((m) => Boolean(m.photo));
  const visibleMembers =
    departmentFilter === 'All'
      ? photographedTeam.slice(0, 6)
      : photographedTeam.filter((m) => m.department === departmentFilter);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F7F7F4] py-20 md:py-28 border-b border-slate-900/8"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Why Choose Acticos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-slate-500 uppercase mb-3">
              Why Choose Acticos
            </p>
            <h2
              className="font-bold tracking-[-0.025em] leading-[1.08] text-[#529d44]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
            >
              The right expertise. One connected{' '}
              <span className="font-editorial-italic text-[#529d44] font-medium">
                Partner.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-slate-600 leading-relaxed">
              We bring software engineering, creative direction, performance marketing, and
              AI customer automation together—with one team accountable for the business
              outcome.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="pillars-bento grid grid-cols-1 md:grid-cols-3 gap-5">
          {WHY_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5, scale: 1.01 }}
              className={`p-7 rounded-2xl bg-white border border-slate-900/8 hover:border-white/20 hover:shadow-lg transition-colors flex flex-col justify-between gap-6 ${
                pillar.featured ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#529d44] tabular-nums">
                  {pillar.index}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-[#0B0F17] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Adjacent Client Attribution & Proof */}
        <div className="mt-10 p-7 sm:p-9 rounded-2xl bg-[#EFEFE9] border border-slate-900/8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <blockquote className="text-lg sm:text-xl font-medium text-[#0B0F17] leading-relaxed">
              &ldquo;Replacing separate dev, creative, and messaging vendors with Acticos
              cut our order-support response time from 42 minutes to under 90 seconds and
              lifted repeat checkout conversions across WhatsApp by 34% in one
              quarter.&rdquo;
            </blockquote>fix thi 
            <div className="mt-4 text-sm text-slate-300">
              <span className="font-semibold text-[#0B0F17]">Siddharth Rao</span>
              <span aria-hidden="true"> · </span>
              <span>Head of Digital Commerce, Meridian Retail India</span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-6 lg:border-l lg:border-slate-900/10 lg:pl-8">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0B0F17] tabular-nums">
                +34%
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Repeat checkout lift in Q1 post-launch
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0B0F17] tabular-nums">
                74%
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Tier-1 inquiries resolved via Supportix
              </div>
            </div>
          </div>
        </div>

        {/* Our Teams Preview Section */}
        <div id="team" className="mt-24 pt-16 border-t border-slate-900/10 scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-slate-500 uppercase mb-2">
                Our Teams
              </p>
              <h2
                className="font-bold tracking-[-0.025em] leading-[1.08] text-[#529d44]"
                style={{ fontSize: 'clamp(2rem, 3.2vw, 2.9rem)' }}
              >
                Different teams. One shared{' '}
                <span className="font-editorial-italic text-[#529d44] font-medium">
                  goal.
                </span>
              </h2>
            </div>

            {/* Department Filter Links */}
            <div
              className="flex flex-wrap items-center gap-5 self-start lg:self-auto"
              aria-label="Filter team by department"
            >
              {DEPARTMENTS.map((dept) => {
                const active = departmentFilter === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDepartmentFilter(dept)}
                    className={`pb-1.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#B8F135] text-[#0B0F17]'
                        : 'border-transparent text-slate-500 hover:text-[#0B0F17]'
                    }`}
                  >
                    {dept === 'All' ? 'Featured' : dept}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="team-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleMembers.map((member, idx) => (
                <motion.div
                  key={`${member.department}-${member.name}`}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  className="group rounded-2xl overflow-hidden bg-white border border-slate-900/8 hover:border-white/20 hover:shadow-xl transition-colors flex flex-col"
                >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0F1420]">
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/85 via-[#080B12]/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="font-mono text-[11px] text-[#529d44] uppercase tracking-wider mb-0.5">
                      {member.role} · {member.department}
                    </div>
                    <h3 className="text-xl font-bold tracking-tight">
                      {member.name}
                    </h3>
                  </div>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
