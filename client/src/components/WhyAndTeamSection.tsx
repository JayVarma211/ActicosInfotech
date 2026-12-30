import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { WHY_PILLARS } from '../data/acticosData';

gsap.registerPlugin(ScrollTrigger);

export default function WhyAndTeamSection() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      ref={sectionRef}
      className="home-section border-b border-white/10 bg-[#151818]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Why Choose Acticos */}
        <div className="grid grid-cols-1 items-start gap-6 pb-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              className="font-bold leading-[1.08] tracking-[-0.025em] text-white"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
            >
              The right expertise. One connected{' '}
              <span className="font-editorial-italic font-medium text-[#B9EF82]">
                Partner.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-white/60">
              We bring software engineering, creative direction, performance marketing, and
              AI customer automation together — with one team accountable for the business
              outcome.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="pillars-bento grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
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
              className={`flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#1B1F1E] p-7 transition-colors hover:border-[#B9EF82]/40 hover:bg-[#1F2422] ${
                pillar.featured
                  ? 'md:col-span-2 lg:col-span-3'
                  : idx === 4
                    ? 'md:col-span-2 lg:col-span-2'
                    : 'md:col-span-1 lg:col-span-2'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#B9EF82] tabular-nums">
                  {pillar.index}
                </span>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-white/60">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Adjacent Client Attribution & Proof */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-2xl border border-white/10 bg-[#1B1F1E] p-7 sm:p-9 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <blockquote className="text-lg font-medium leading-relaxed text-white sm:text-xl">
              &ldquo;Replacing separate dev, creative, and messaging vendors with Acticos
              cut our order-support response time from 42 minutes to under 90 seconds and
              lifted repeat checkout conversions across WhatsApp by 34% in one
              quarter.&rdquo;
            </blockquote>
            <div className="mt-4 text-sm text-white/55">
              <span className="font-semibold text-white">Siddharth Rao</span>
              <span aria-hidden="true"> · </span>
              <span>Head of Digital Commerce, Meridian Retail India</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8">
            <div>
              <div className="text-2xl font-bold text-[#B9EF82] tabular-nums sm:text-3xl">
                +34%
              </div>
              <div className="mt-1 text-xs text-white/50">
                Repeat checkout lift in Q1 post-launch
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#B9EF82] tabular-nums sm:text-3xl">
                74%
              </div>
              <div className="mt-1 text-xs text-white/50">
                Tier-1 inquiries resolved via Supportix
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
