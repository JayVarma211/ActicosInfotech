import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, CheckCheck, Send } from 'lucide-react';
import { HERO_STUDIO_IMAGE, INBOX_SCENARIOS } from '../data/acticosData';
import { getApi } from '../utils/api';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenBooking: (presetTopic?: string) => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);

  const [activeScenarioId, setActiveScenarioId] = useState(INBOX_SCENARIOS[0].id);
  const [sentIds, setSentIds] = useState<Record<string, boolean>>({});
  const [heroImage, setHeroImage] = useState(HERO_STUDIO_IMAGE);

  useEffect(() => {
    getApi<{ images?: Array<{ slotKey: string; imageUrl: string }> }>('/public/cms')
      .then((res) => {
        const match = res.data?.images?.find((img) => img.slotKey === 'hero-studio');
        if (match?.imageUrl) setHeroImage(match.imageUrl);
      })
      .catch(() => {});
  }, []);

  const activeScenario =
    INBOX_SCENARIOS.find((s) => s.id === activeScenarioId) ?? INBOX_SCENARIOS[0];
  const isSent = Boolean(sentIds[activeScenario.id]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Animate subtle vertical transform only (keep opacity visible immediately so no empty flash)
      gsap.from('.hero-reveal', {
        y: 16,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      if (consoleRef.current) {
        gsap.from(consoleRef.current, {
          y: 18,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform',
        });
      }

      if (bgParallaxRef.current && heroRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleSendAction = () => {
    setSentIds((prev) => ({ ...prev, [activeScenario.id]: true }));
  };

  const handleScrollToVerticals = () => {
    const el = document.querySelector('#verticals');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#F7F7F4] pt-10 pb-20 md:pt-14 md:pb-24 border-b border-slate-900/8"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline & Value Prop */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="hero-reveal text-xs font-medium tracking-[0.14em] text-slate-500 uppercase mb-5">
                Technology · Creativity · Communication · Growth
              </p>

              <h1
                className="hero-reveal font-bold tracking-[-0.03em] leading-[1.05] text-[#0B0F17] mb-6"
                style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.8rem)' }}
              >
                Technology that{' '}
                <span className="font-editorial-italic text-[#529d44] font-medium">
                  builds.
                </span>
                <br />
                Creativity that connects.
                <br />
                Growth that lasts.
              </h1>

              <p className="hero-reveal text-base md:text-lg leading-relaxed text-slate-600 max-w-xl mb-8">
                Acticos Infotech LLP unites software engineering, brand design, AI-powered
                customer communication, and performance marketing into one connected
                partner—helping ambitious businesses ship faster and scale cleanly.
              </p>

              <div className="hero-reveal flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={handleScrollToVerticals}
                  className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#0B0F17] text-white text-sm font-semibold hover:bg-slate-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F135]"
                >
                  <span>Explore Our Verticals</span>
                  <span className="w-8 h-8 rounded-full bg-[#B8F135] text-[#0B0F17] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenBooking('Business Consultation')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-slate-900/15 bg-white text-[#0B0F17] text-sm font-semibold hover:border-slate-900/35 hover:bg-slate-50 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F135]"
                >
                  <span>Start a Conversation</span>
                </button>
              </div>
            </div>

            {/* Clean unboxed KPI strip */}
            <div className="hero-reveal grid grid-cols-3 gap-6 pt-7 border-t border-slate-900/10">
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight text-[#0B0F17] tabular-nums">
                  04
                </div>
                <div className="text-xs md:text-sm text-slate-400 mt-1">
                  Integrated Verticals
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight text-[#0B0F17] tabular-nums">
                  &lt; 90s
                </div>
                <div className="text-xs md:text-sm text-slate-400 mt-1">
                  WhatsApp to SMS Failover
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight text-[#0B0F17] tabular-nums">
                  3
                </div>
                <div className="text-xs md:text-sm text-slate-400 mt-1">
                  Proprietary AI Products
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Studio Atmosphere + Interactive Workflow Intelligence Console */}
          <div className="lg:col-span-6 flex">
            <div
              ref={consoleRef}
              className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-[#080B12] p-4 sm:p-6 flex flex-col justify-between min-h-[500px]"
            >
              {/* Subtle Studio Photography Backdrop with Parallax */}
              <div
                ref={bgParallaxRef}
                className="absolute inset-0 -top-8 -bottom-8 opacity-25 pointer-events-none"
                aria-hidden="true"
              >
                <img
                  src={heroImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/70 to-[#080B12]/80" />
              </div>

              {/* Console Top Chrome + Scenario Switcher */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <span>app.acticosinfotech.com</span>
                  <span className="text-slate-400">/</span>
                  <span className="text-white font-medium">inbox</span>
                </div>

                {/* Interactive Scenario Segmented Tabs */}
                <div
                  className="flex items-center gap-1 p-1 rounded-lg bg-white/8 border border-white/10"
                  role="tablist"
                  aria-label="Workflow simulation scenarios"
                >
                  {INBOX_SCENARIOS.map((scenario) => {
                    const active = scenario.id === activeScenario.id;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveScenarioId(scenario.id)}
                        className={`relative px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'text-[#080B12]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-scenario-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-[#B8F135]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{scenario.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Console Main Workspace */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeScenario.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 my-4 bg-[#F7F7F4] rounded-xl border border-white/15 overflow-hidden grid grid-cols-1 md:grid-cols-12"
                >
                {/* Thread Panel */}
                <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-900/8">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-slate-100 text-[#529d44] font-semibold text-xs flex items-center justify-center shrink-0">
                          {activeScenario.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#0B0F17] truncate">
                            {activeScenario.customerName}
                          </div>
                          <div className="text-xs text-slate-500 font-mono truncate">
                            {activeScenario.channelMeta}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-amber-700 shrink-0">
                        {activeScenario.priority}
                      </span>
                    </div>

                    {/* Customer Inbound Message */}
                    <div className="mt-4 space-y-3">
                      <div className="rounded-xl bg-[#F3F4F0] p-3.5 text-sm text-[#0B0F17] leading-relaxed">
                        <p>{activeScenario.inboundMessage}</p>
                        <div className="mt-1.5 font-mono text-[11px] text-slate-400">
                          {activeScenario.inboundTime}
                        </div>
                      </div>

                      {!isSent && activeScenario.failoverBanner && (
                        <div className="py-1.5 px-3 rounded-lg bg-[#F3F4F0] border border-slate-900/10 text-slate-600 font-mono text-[11px] flex items-center justify-between gap-2">
                          <span>{activeScenario.failoverBanner}</span>
                        </div>
                      )}

                      {/* Drafted / Sent Response */}
                      <div
                        className={`rounded-xl p-3.5 text-sm leading-relaxed border transition-colors duration-200 ${
                          isSent
                            ? 'bg-[#EEF4FF] border-[#B8F135]/25 text-[#0B0F17]'
                            : 'bg-[#0F1420] border-white/15 text-slate-200'
                        }`}
                      >
                        <p>{activeScenario.draftReply}</p>
                        <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-slate-400">
                          <span>{activeScenario.draftTime}</span>
                          {isSent && (
                            <span className="inline-flex items-center gap-1 text-[#529d44] font-medium">
                              <CheckCheck className="w-3.5 h-3.5" />
                              Sent
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Action Bar */}
                  <div className="mt-4 pt-3 border-t border-slate-900/10 flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-slate-400 truncate">
                      {isSent ? activeScenario.sentConfirmation : activeScenario.systemNote}
                    </span>
                    <button
                      type="button"
                      onClick={handleSendAction}
                      disabled={isSent}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSent
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default'
                          : 'bg-[#B8F135] text-[#080B12] hover:bg-blue-800'
                      }`}
                    >
                      {isSent ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Dispatched</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>{activeScenario.actionLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Workflow Intelligence Sidebar */}
                <div className="md:col-span-5 bg-[#F7F7F4] p-4 sm:p-5 border-t md:border-t-0 md:border-l border-slate-900/8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-slate-900/8">
                      <span className="text-xs font-semibold text-[#0B0F17]">
                        Workflow Intelligence
                      </span>
                      <span className="font-mono text-[11px] text-[#529d44]">
                        {isSent ? 'Completed' : 'Ready'}
                      </span>
                    </div>

                    <ol className="mt-4 space-y-3.5">
                      {activeScenario.steps.map((step, idx) => {
                        const completed = isSent || idx < 3;
                        return (
                          <li key={step.label} className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0 ${
                                completed
                                  ? 'bg-[#B8F135] text-white'
                                  : 'bg-[#B8F135] text-[#0B0F17]'
                              }`}
                            >
                              {completed ? <Check className="w-2.5 h-2.5" /> : idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#0B0F17]">
                                {step.label}
                              </div>
                              <div className="text-[11px] text-slate-400 leading-snug">
                                {step.detail}
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-900/10 text-[11px] text-slate-400">
                    One customer record · Smart AI-to-human handover
                  </div>
                </div>
                </motion.div>
              </AnimatePresence>

              {/* Console Footer Attribution */}
              <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
                <span>Interactive preview · Switch tabs above to test workflows</span>
                <button
                  type="button"
                  onClick={() => onOpenBooking('Unified Inbox & AI Suite')}
                  className="text-[#529d44] hover:underline font-medium whitespace-nowrap cursor-pointer"
                >
                  Request sandbox access
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
