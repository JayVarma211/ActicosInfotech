import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CROSS_VERTICAL_CAPABILITIES,
  VERTICALS,
} from '../data/acticosData';
import { getApi } from '../utils/api';

gsap.registerPlugin(ScrollTrigger);

interface VerticalsSectionProps {
  onOpenBooking: (presetTopic?: string) => void;
  selectedVerticalId?: string | null;
}

export default function VerticalsSection({
  onOpenBooking,
  selectedVerticalId,
}: VerticalsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [verticals, setVerticals] = useState(VERTICALS);

  useEffect(() => {
    getApi<{
      services?: Array<{
        slug: string;
        indexLabel?: string;
        title: string;
        tagline: string;
        description: string;
        metricValue?: string;
        metricLabel?: string;
        ctaLabel?: string;
        deliverablesJson?: string;
        image?: string;
      }>;
      images?: Array<{ slotKey: string; imageUrl: string }>;
    }>('/public/cms')
      .then((res) => {
        const dbServices = res.data?.services || [];
        const dbImages = res.data?.images || [];
        const merged = [...VERTICALS];
        dbServices.forEach((s) => {
          const idx = merged.findIndex((v) => v.id === s.slug);
          const mapped = {
            id: s.slug as typeof VERTICALS[number]['id'],
            index: s.indexLabel || '05',
            title: s.title,
            tagline: s.tagline,
            description: s.description,
            metricValue: s.metricValue || '99.9%',
            metricLabel: s.metricLabel || 'Production reliability',
            ctaLabel: s.ctaLabel || `Explore ${s.title}`,
            deliverables: s.deliverablesJson
              ? (JSON.parse(s.deliverablesJson) as string[])
              : ['Custom Architecture', 'Dedicated Pod', '24/7 Support', 'Analytics'],
            image: s.image || VERTICALS[0].image,
            imageAlt: s.title,
            accentColor: '#1D4ED8',
          };
          if (idx >= 0) {
            merged[idx] = { ...merged[idx], ...mapped };
          } else {
            merged.push({ ...VERTICALS[0], ...mapped });
          }
        });
        dbImages.forEach((img) => {
          const idx = merged.findIndex((v) => `vertical-${v.id}` === img.slotKey);
          if (idx >= 0 && img.imageUrl) {
            merged[idx] = { ...merged[idx], image: img.imageUrl };
          }
        });
        setVerticals(merged);
      })
      .catch(() => {
        // Keep static verticals if API is unavailable
      });
  }, []);

  useEffect(() => {
    if (!selectedVerticalId) return;
    const foundIdx = VERTICALS.findIndex((v) => v.id === selectedVerticalId);
    if (foundIdx >= 0) {
      setActiveIndex(foundIdx);
    }
  }, [selectedVerticalId]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (!pinnedContainerRef.current) return;

      const stepTriggers = gsap.utils.toArray<HTMLElement>('.vertical-scroll-step');
      stepTriggers.forEach((stepEl, index) => {
        ScrollTrigger.create({
          trigger: stepEl,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });

      gsap.from('.capability-reveal', {
        y: 20,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.capabilities-grid',
          start: 'top 86%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const activeVertical = verticals[activeIndex] ?? verticals[0];

  const handleSelectVertical = (index: number) => {
    setActiveIndex(index);
    const stepEl = document.getElementById(`vertical-step-${VERTICALS[index].id}`);
    if (stepEl && window.innerWidth >= 1024) {
      stepEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="verticals"
      ref={sectionRef}
      className="bg-[#F7F7F4] py-20 md:py-28 border-b border-slate-900/8 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-slate-900/10">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-slate-500 uppercase mb-3">
              Our Four Verticals
            </p>
            <h2
              className="font-bold tracking-[-0.025em] leading-[1.08] text-[#529d44]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
            >
              Everything your business needs to move{' '}
              <span className="font-editorial-italic text-[#529d44] font-medium">
                Forward.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-slate-600 leading-relaxed">
              We organize our expertise into four specialized verticals—giving you focused
              domain depth while keeping software, creative, growth, and events unified under
              one roof.
            </p>
          </div>
        </div>

        {/* Scroll-Driven Split Showcase */}
        <div
          ref={pinnedContainerRef}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left: Scroll Steps List */}
          <div className="lg:col-span-5 space-y-4">
            {verticals.map((vertical, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={vertical.id}
                  id={`vertical-step-${vertical.id}`}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="vertical-scroll-step scroll-mt-24"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectVertical(idx)}
                    className={`interactive-card w-full text-left p-6 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isActive
                        ? 'bg-white border-white/20 shadow-sm'
                        : 'bg-transparent border-slate-900/10 hover:bg-white/5 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? 'text-[#529d44] font-medium' : 'text-slate-500'
                        }`}
                      >
                        {vertical.index}
                      </span>
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {vertical.metricValue}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[#0B0F17] mb-1.5">
                      {vertical.title}
                    </h3>

                    <p className="text-sm font-medium text-[#529d44] mb-2">
                      {vertical.tagline}
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {vertical.description}
                    </p>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Sticky Visual & Deliverables Frame */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="rounded-2xl overflow-hidden border border-slate-900/10 bg-[#080B12] text-white">
              {/* Visual Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                {!imgErrors[activeVertical.id] ? (
                  <img
                    key={activeVertical.image}
                    src={activeVertical.image}
                    alt={activeVertical.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [activeVertical.id]: true }))
                    }
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-[#1D4ED8]/40 flex items-center justify-center p-8 text-center">
                    <div>
                      <div className="font-mono text-sm text-white mb-2">
                        {activeVertical.index}
                      </div>
                      <div className="text-2xl font-bold text-white">
                        {activeVertical.title}
                      </div>
                    </div>
                  </div>
                )}

                {/* Measured Gradient Scrim for 4.5:1 Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/40 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="font-mono text-xs text-[#529d44] mb-1 tabular-nums">
                      Vertical {activeVertical.index}
                    </div>
                    <h4 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      {activeVertical.title}
                    </h4>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-2xl sm:text-3xl font-bold text-[#529d44] tabular-nums">
                      {activeVertical.metricValue}
                    </div>
                    <div className="text-xs text-slate-300 max-w-[240px]">
                      {activeVertical.metricLabel}
                    </div>
                  </div>
                </div>
              </div>

              {/* Deliverables & Action Footer */}
              <div className="p-6 sm:p-8 bg-[#0F1420] border-t border-slate-900/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {activeVertical.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-200"
                    >
                      <Check className="w-4 h-4 text-[#529d44] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-900/10">
                  <span className="text-xs text-slate-500">
                    Tailored scope · Dedicated engineering &amp; creative pod
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(activeVertical.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#080B12] text-sm font-semibold hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{activeVertical.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cross-Vertical Capabilities */}
        <div className="mt-24 pt-16 border-t border-slate-900/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-slate-500 uppercase mb-2">
                Across Our Verticals
              </p>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0B0F17]">
                Conversations that move businesses{' '}
                <span className="font-editorial-italic text-[#529d44] font-medium">
                  Forward.
                </span>
              </h3>
            </div>
            <p className="text-sm md:text-base text-slate-300 max-w-md">
              Capabilities shared across every engagement to attract, convert, and retain
              customers seamlessly.
            </p>
          </div>

          <div className="capabilities-grid grid grid-cols-1 md:grid-cols-2 gap-5">
            {CROSS_VERTICAL_CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="group p-6 sm:p-7 rounded-2xl bg-white border border-slate-900/8 hover:border-white/20 hover:shadow-lg transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-medium text-slate-500">
                      {cap.vertical}
                    </span>
                    <span className="font-mono text-xs text-[#529d44] tabular-nums">
                      {cap.outcome}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-[#0B0F17] mb-2">{cap.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-900/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(cap.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0F17] group-hover:text-[#529d44] transition-colors cursor-pointer"
                  >
                    <span>Discuss {cap.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
