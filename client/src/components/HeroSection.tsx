import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import dashboardImage from '../assets/images/dashboard_image.png';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenBooking: (presetTopic?: string) => void;
}

const HERO_POINTS = [
  'Custom CRM built around your sales process',
  'ERP software for operations, finance, and inventory',
  'Websites, apps, and automation under one team',
];

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 18,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      });
      gsap.from('.hero-visual', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const scrollToSolutions = () => {
    document.querySelector('#solutions')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#151818] pt-12 pb-16 md:pt-16 md:pb-20 border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#B9EF82]/[0.07] blur-3xl"
      />
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <h1
              className="hero-reveal font-bold tracking-[-0.035em] leading-[1.04] text-white mb-6 max-w-[720px]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.75rem)' }}
            >
              Website, software and{' '}
              <span className="font-editorial-italic text-[#B9EF82] font-medium">Digital Marketing</span>{' '}
              Services
            </h1>

            <p className="hero-reveal text-base md:text-lg leading-relaxed text-white/62 max-w-xl mb-7">
              Custom CRM, ERP, business software, websites, and mobile apps that streamline
              operations, improve follow-ups, and help your team grow with clarity.
            </p>

            <ul className="hero-reveal space-y-3 mb-9">
              {HERO_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm md:text-[15px] text-white/78">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#B9EF82] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="hero-reveal flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking('Project Consultation')}
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-3 rounded-full bg-[#B9EF82] text-[#151818] text-sm font-semibold hover:bg-[#a9e46d] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82]"
              >
                <span>Discuss your requirement</span>
                <span className="w-8 h-8 rounded-full bg-[#151818] text-[#B9EF82] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={scrollToSolutions}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.03] text-white text-sm font-semibold hover:border-white/30 hover:bg-white/[0.07] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82]"
              >
                <span>Explore our solutions</span>
                <ArrowRight className="w-4 h-4 text-[#B9EF82]" />
              </button>
            </div>

            <div className="hero-reveal mt-10 pt-7 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight text-white tabular-nums">8</div>
                <div className="text-xs md:text-sm text-white/45 mt-1.5 leading-snug">Service specialties</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight text-white tabular-nums">1 team</div>
                <div className="text-xs md:text-sm text-white/45 mt-1.5 leading-snug">Design, build, and growth</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight text-white tabular-nums">&lt; 90s</div>
                <div className="text-xs md:text-sm text-white/45 mt-1.5 leading-snug">Typical follow-up automation</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 hero-visual">
            <div className="relative rounded-[28px] border border-white/10 bg-[#1B1F1E] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between gap-4 px-3 pb-3 border-b border-white/8">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <div className="text-[11px] font-mono text-white/35 tracking-wide">Business dashboard preview</div>
                <div className="w-12" aria-hidden="true" />
              </div>
              <div className="mt-3 overflow-hidden rounded-[18px] border border-white/8 bg-[#111413]">
                <img
                  src={dashboardImage}
                  alt="Acticos CRM and business dashboard showing leads, revenue, and customer activity"
                  className="w-full h-auto block"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="absolute -left-3 md:-left-5 bottom-8 rounded-2xl border border-white/10 bg-[#151818]/94 backdrop-blur-md px-4 py-3 shadow-lg">
                <div className="text-[11px] uppercase tracking-[0.14em] text-white/40 mb-1">Built for daily operations</div>
                <div className="text-sm font-semibold text-white">Leads, sales, and follow-ups in one view</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
