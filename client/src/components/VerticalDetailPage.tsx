import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageRoute, VERTICALS } from '../data/acticosData';

gsap.registerPlugin(ScrollTrigger);

interface VerticalDetailPageProps {
  verticalId: 'development' | 'creative' | 'marketing' | 'events';
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (presetTopic?: string) => void;
}

export default function VerticalDetailPage({
  verticalId,
  onNavigate,
  onOpenBooking,
}: VerticalDetailPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  const currentIndex = VERTICALS.findIndex((v) => v.id === verticalId);
  const vertical = VERTICALS[currentIndex >= 0 ? currentIndex : 0];
  const nextVertical = VERTICALS[(currentIndex + 1) % VERTICALS.length];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.vp-reveal', {
        y: 18,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      gsap.from('.vp-module', {
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.vp-modules-grid',
          start: 'top 88%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, [verticalId]);

  return (
    <div ref={pageRef} className="bg-[#F7F7F4] text-[#0B0F17]">
      {/* Hero */}
      <section className="pt-12 pb-20 md:pt-16 md:pb-24 border-b border-slate-900/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <div className="vp-reveal font-mono text-xs text-[#529d44] tabular-nums mb-3">
                  Vertical {vertical.index} · Platform Practice
                </div>
                <h1
                  className="vp-reveal font-bold tracking-[-0.03em] leading-[1.06] text-[#0B0F17] mb-4"
                  style={{ fontSize: 'clamp(2.3rem, 4vw, 3.6rem)' }}
                >
                  {vertical.title.split(' & ')[0]}{' '}
                  {vertical.title.includes('&') && (
                    <>
                      &amp;{' '}
                      <span className="font-editorial-italic text-[#529d44] font-medium">
                        {vertical.title.split(' & ')[1]}
                      </span>
                    </>
                  )}
                  {!vertical.title.includes('&') && (
                    <span className="font-editorial-italic text-[#529d44] font-medium">
                      Practice
                    </span>
                  )}
                </h1>
                <p className="vp-reveal text-lg font-medium text-[#529d44] mb-3">
                  {vertical.tagline}
                </p>
                <p className="vp-reveal text-base text-slate-600 leading-relaxed max-w-xl mb-8">
                  {vertical.heroSummary}
                </p>

                <div className="vp-reveal flex flex-wrap items-center gap-4 mb-10">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(vertical.title)}
                    className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#0B0F17] text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>Start a {vertical.title} Project</span>
                    <span className="w-8 h-8 rounded-full bg-[#B8F135] text-[#080B12] flex items-center justify-center">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'company', id: 'contact' })}
                    className="px-6 py-3 rounded-full border border-slate-900/15 bg-white text-sm font-semibold text-[#0B0F17] hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Talk to Practice Lead
                  </button>
                </div>
              </div>

              <div className="vp-reveal pt-6 border-t border-slate-900/10 flex items-baseline justify-between gap-6">
                <div>
                  <div className="text-3xl font-bold text-[#0B0F17] tabular-nums">
                    {vertical.metricValue}
                  </div>
                  <div className="text-xs text-slate-300 mt-1">{vertical.metricLabel}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xs text-slate-500">Deliverables</div>
                  <div className="text-sm font-semibold text-[#0B0F17] mt-0.5 tabular-nums">
                    {vertical.deliverables.length} Core Tracks
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="vp-reveal relative h-full min-h-[360px] rounded-2xl overflow-hidden border border-slate-900/10 bg-[#080B12]">
                <img
                  src={vertical.image}
                  alt={vertical.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2 text-xs text-slate-200 font-mono">
                  {vertical.stack.map((tech, idx) => (
                    <span key={tech}>
                      {tech}
                      {idx < vertical.stack.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Modules */}
      <section className="py-20 md:py-24 border-b border-slate-900/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-[0.14em] text-slate-500 uppercase mb-2">
              Service Architecture
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B0F17]">
              What we build &amp; deliver in {vertical.title}
            </h2>
          </div>

          <div
            className={`vp-modules-grid grid grid-cols-1 md:grid-cols-2 gap-6 ${
              vertical.modules.length > 4 ? 'lg:grid-cols-6' : ''
            }`}
          >
            {vertical.modules.map((mod, idx) => {
              const total = vertical.modules.length;
              const isMultiRow = total > 4;
              const remainder = total % 3;
              const isTrailingSingle = isMultiRow && remainder === 1 && idx === total - 1;
              const isTrailingPair = isMultiRow && remainder === 2 && idx >= total - 2;

              const spanClass = !isMultiRow
                ? ''
                : isTrailingSingle
                  ? 'md:col-span-2 lg:col-span-6 lg:flex-row lg:items-center'
                  : isTrailingPair
                    ? 'lg:col-span-3'
                    : 'lg:col-span-2';

              return (
                <div
                  key={mod.index}
                  className={`vp-module p-7 rounded-2xl bg-white border border-slate-900/8 flex flex-col justify-between gap-6 ${spanClass}`}
                >
                  <div className={isTrailingSingle ? 'lg:max-w-2xl' : ''}>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="font-mono text-xs text-[#529d44] tabular-nums">
                        {mod.index}
                      </span>
                      <span className="font-mono text-xs text-slate-500">{mod.spec}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0B0F17] mb-2">{mod.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <div
                    className={`flex items-center justify-between gap-6 ${
                      isTrailingSingle
                        ? 'pt-4 border-t border-slate-900/10 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-8 lg:shrink-0 lg:flex-col lg:items-end'
                        : 'pt-4 border-t border-slate-900/10'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <Check className="w-3.5 h-3.5 text-[#529d44]" />
                      <span>Included in dedicated pod engagements</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(`${vertical.title} — ${mod.title}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B0F17] hover:text-[#529d44] cursor-pointer whitespace-nowrap"
                    >
                      <span>Scope this</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Case Study & Next Vertical Navigation */}
      <section className="bg-[#080B12] text-white py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="rounded-2xl bg-[#EFEFE9] border border-slate-900/8 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="font-mono text-xs text-[#529d44] uppercase tracking-wider">
                Featured Outcome · {vertical.caseStudy.client}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0B0F17]">
                {vertical.caseStudy.solution}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                Challenge: {vertical.caseStudy.challenge}
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-slate-900/10 lg:pl-8">
              <div className="text-4xl md:text-5xl font-bold text-[#529d44] tabular-nums">
                {vertical.caseStudy.resultMetric}
              </div>
              <div className="text-sm text-slate-600 mt-2">
                {vertical.caseStudy.resultLabel}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-900/10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Overview</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ type: 'vertical', id: nextVertical.id })}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#B8F135] text-[#080B12] text-sm font-semibold hover:bg-[#a8e223] transition-colors cursor-pointer"
            >
              <span>Next Vertical: {nextVertical.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
