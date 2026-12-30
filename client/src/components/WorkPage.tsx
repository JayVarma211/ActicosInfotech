import { type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { PageRoute } from '../data/acticosData';
import {
  COMPANY_SIZES,
  READY_SYSTEMS,
  WORK_PROJECTS,
} from '../data/studioData';

interface WorkPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (presetTopic?: string) => void;
}

function SectionPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-[#B9EF82]" aria-hidden="true" />
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B9EF82]">
        {children}
      </span>
    </span>
  );
}

function ImageSlot({
  label,
  badge,
  badgePosition = 'top',
  index,
  className = 'aspect-[16/10]',
}: {
  label: string;
  badge?: string;
  badgePosition?: 'top' | 'bottom';
  index?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative w-full overflow-hidden bg-[#151818] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 85% at 50% 0%, rgba(185,239,130,0.08) 0%, transparent 72%)',
        }}
      />
      <div className="absolute inset-3 rounded-[14px] border border-white/[0.06]" aria-hidden="true" />
      {index && (
        <span className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.14em] text-white/40 tabular-nums">
          {index}
        </span>
      )}
      {badge && (
        <span
          className={`absolute ${
            badgePosition === 'bottom' ? 'bottom-3 right-3' : 'right-4 top-4'
          } rounded-full border border-white/10 bg-[#151818]/90 px-2.5 py-0.5 text-[10.5px] font-medium text-[#B9EF82] backdrop-blur-sm`}
        >
          {badge}
        </span>
      )}
    </div>
  );
}

const HERO_CHIPS = [
  { id: 'custom-systems', label: 'Custom software', icon: Layers },
  { id: 'ready-systems', label: 'Ready systems', icon: Boxes },
  { id: 'company-size', label: 'By company size', icon: Building2 },
];

export default function WorkPage({ onNavigate, onOpenBooking }: WorkPageProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#101312] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#151818] pb-14 pt-8 md:pb-16 md:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.08]"
          style={{
            background:
              'radial-gradient(55% 100% at 80% 0%, #B9EF82 0%, transparent 70%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-[1280px] px-6 md:px-10"
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/45">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-white/25" aria-hidden="true" />
            <span className="text-white/75">Work</span>
          </nav>

          <div className="mt-8">
            <SectionPill>Our work</SectionPill>
          </div>

          <h1
            className="mt-5 max-w-4xl font-bold leading-[1.04] tracking-[-0.035em] text-white"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
          >
            Real projects for{' '}
            <span className="font-editorial-italic font-medium text-[#B9EF82]">
              real businesses.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
            Custom software built around how our clients actually work, ready-to-deploy
            systems for growing companies, and long-term delivery support from one
            accountable team.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {HERO_CHIPS.map((chip) => {
              const Icon = chip.icon;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => scrollToSection(chip.id)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white/75 transition-colors duration-200 hover:border-[#B9EF82]/40 hover:bg-[#B9EF82]/10 hover:text-[#B9EF82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82] cursor-pointer"
                >
                  <Icon className="h-4 w-4" />
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Custom software projects */}
      <section
        id="custom-systems"
        className="home-section scroll-mt-24 border-b border-white/10 bg-[#101312]"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-10 max-w-3xl md:mb-12">
            <SectionPill>Custom software</SectionPill>
            <h2
              className="mt-4 font-bold leading-[1.08] tracking-[-0.025em] text-white"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3.1rem)' }}
            >
              CRMs &amp; business systems
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/60 md:text-[17px]">
              Every system is built from scratch around the client&apos;s exact workflow,
              with clean data structures, role-based access, and reporting that leadership
              can trust.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {WORK_PROJECTS.map((project, index) => (
              <article
                key={project.slug}
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#1B1F1E] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#B9EF82]/30"
              >
                {/* Image slot: replace this blank panel with the project screenshot. */}
                <ImageSlot
                  label={`Preview image for ${project.title}`}
                  badge="Custom software"
                  badgePosition="bottom"
                  index={String(index + 1).padStart(2, '0')}
                  className="aspect-[16/10] border-b border-white/10"
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#B9EF82]">
                    {project.category}
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-5 text-white/60">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.02em] text-white/65"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(`${project.title} walkthrough`)}
                      className="mt-4 flex w-full items-center justify-between rounded-xl border border-[#B9EF82]/25 bg-[#B9EF82]/[0.08] px-4 py-2.5 text-xs font-semibold text-[#B9EF82] transition-colors duration-200 hover:border-[#B9EF82] hover:bg-[#B9EF82] hover:text-[#151818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82] cursor-pointer"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ready systems */}
      <section
        id="ready-systems"
        className="home-section scroll-mt-24 border-b border-white/10 bg-[#151818]"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-10 grid grid-cols-1 items-end gap-6 md:mb-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <SectionPill>Ready systems</SectionPill>
              <h2
                className="mt-4 font-bold leading-[1.08] tracking-[-0.025em] text-white"
                style={{ fontSize: 'clamp(2rem, 3.2vw, 3.1rem)' }}
              >
                Systems ready for{' '}
                <span className="font-editorial-italic font-medium text-[#B9EF82]">
                  your company.
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/60 md:text-[17px]">
                We configure them around your brand, your workflows, and your team —
                so you go live in weeks, not months.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={() => onOpenBooking('Ready system walkthrough')}
                className="group inline-flex items-center gap-3 rounded-full bg-[#B9EF82] py-2.5 pl-5 pr-2 text-sm font-semibold text-[#151818] transition-colors duration-200 hover:bg-[#a9e46d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82] cursor-pointer"
              >
                <span>Book a walkthrough</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#151818] text-[#B9EF82]">
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {READY_SYSTEMS.map((system) => {
              const Icon = system.icon;
              return (
                <article
                  key={system.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#1B1F1E] text-left transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#B9EF82]/35"
                >
                  {/* Image slot: replace this blank panel with the system screenshot. */}
                  <div className="relative">
                    <ImageSlot
                      label={`Preview image for ${system.title}`}
                      className="aspect-[16/10] border-b border-white/10"
                    />
                    <span className="absolute -bottom-5 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#B9EF82]/25 bg-[#151818] text-[#B9EF82] transition-colors duration-200 group-hover:border-[#B9EF82]/50">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-5 pb-5 pt-8">
                    <h3 className="text-[1.02rem] font-semibold leading-snug tracking-[-0.01em] text-white">
                      {system.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-5 text-white/58">
                      {system.description}
                    </p>
                    <div className="mt-auto pt-4">
                      <button
                        type="button"
                        onClick={() => onOpenBooking(`${system.title} system`)}
                        className="flex w-full items-center justify-between rounded-xl border border-[#B9EF82]/25 bg-[#B9EF82]/[0.08] px-4 py-2.5 text-xs font-semibold text-[#B9EF82] transition-colors duration-200 hover:border-[#B9EF82] hover:bg-[#B9EF82] hover:text-[#151818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82] cursor-pointer"
                      >
                        <span>Visit</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company size */}
      <section
        id="company-size"
        className="home-section scroll-mt-24 border-b border-white/10 bg-[#101312]"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-10 max-w-3xl">
            <SectionPill>Built for your stage</SectionPill>
            <h2
              className="mt-4 font-bold leading-[1.08] tracking-[-0.025em] text-white"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3.1rem)' }}
            >
              One partner for{' '}
              <span className="font-editorial-italic font-medium text-[#B9EF82]">
                every stage of growth.
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/60 md:text-[17px]">
              Start with the essentials, then connect sales, operations, accounts, and
              people as your team grows — without changing systems.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {COMPANY_SIZES.map((size) => {
              const Icon = size.icon;
              return (
                <button
                  key={size.title}
                  type="button"
                  onClick={() => onOpenBooking(`${size.title} solutions`)}
                  className="group flex h-full items-start gap-4 rounded-[20px] border border-white/10 bg-[#1B1F1E] p-6 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#B9EF82]/35 hover:bg-[#1F2422] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82] cursor-pointer"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B9EF82]/20 bg-[#B9EF82]/10 text-[#B9EF82]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold tracking-[-0.01em] text-white">
                      {size.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-6 text-white/60">
                      {size.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-white/35 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B9EF82]"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
