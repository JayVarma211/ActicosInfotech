import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { PageRoute } from '../data/acticosData';
import { postApi } from '../utils/api';

gsap.registerPlugin(ScrollTrigger);

interface CtaAndFooterProps {
  showCtaSection?: boolean;
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (presetTopic?: string) => void;
  onOpenLegal: (docKey: 'privacy' | 'terms' | 'cookies') => void;
}

const INTEREST_OPTIONS = [
  'Development & Tech',
  'Design & Creative',
  'Marketing & Media',
  'Event Management',
  'Unified Inbox / WhatsApp API',
  'Supportix / VoiceX / FileGPT',
];

export default function CtaAndFooter({
  showCtaSection = true,
  onNavigate,
  onOpenBooking,
  onOpenLegal,
}: CtaAndFooterProps) {
  const ctaRef = useRef<HTMLElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!showCtaSection) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.cta-reveal', {
        y: 22,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, ctaRef);

    return () => ctx.revert();
  }, [showCtaSection]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    if (phone.trim() && phone.trim().replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number or leave it blank.');
      return;
    }

    if (message.trim().length < 10) {
      setError('Please share a brief note about your project or timeline.');
      return;
    }

    try {
      setSubmitting(true);
      await postApi('/contacts', {
        fullName: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service: interest,
        message: message.trim(),
        source: 'home-cta-brief',
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send your brief. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#080B12] text-white">
      {showCtaSection && (
        <section
          id="contact"
          ref={ctaRef}
          className="py-24 md:py-32 border-b border-white/10 scroll-mt-16"
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-6">
              <p className="cta-reveal text-xs font-medium tracking-[0.14em] text-slate-400 uppercase mb-4">
                Start a Project
              </p>
              <h2
                className="cta-reveal font-bold tracking-[-0.025em] leading-[1.06] text-[#0B0F17] mb-6"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.5rem)' }}
              >
                Have an idea? Let&rsquo;s build something{' '}
                <span className="font-editorial-italic text-[#529d44] font-medium">
                  Great.
                </span>
              </h2>
              <p className="cta-reveal text-base md:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
                Whether you are launching a new digital product, deploying WhatsApp and AI
                workflows, or aligning creative and growth campaigns, our team is ready to
                scope your next milestone.
              </p>

              <div className="cta-reveal flex flex-wrap items-center gap-4 mb-12">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Platform Walkthrough')}
                  className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-white text-[#080B12] text-sm font-semibold hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Schedule Discovery Call</span>
                  <span className="w-8 h-8 rounded-full bg-[#080B12] text-white flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>

              {/* Direct Contact Details */}
              <div className="cta-reveal space-y-3 pt-8 border-t border-white/10 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-white shrink-0" />
                  <a
                    href="mailto:hello@acticosinfotech.com"
                    className="hover:text-white transition-colors"
                  >
                    hello@acticosinfotech.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-white shrink-0" />
                  <a
                    href="tel:+912248903120"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    +91 22 4890 3120
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-white shrink-0" />
                  <span>Andheri West, Mumbai, Maharashtra, India</span>
                </div>
              </div>
            </div>

            {/* Right: Validated Lead Capture Form */}
            <div className="lg:col-span-6 cta-reveal">
              <div className="rounded-2xl bg-[#0F1420] border border-white/12 p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-white/15 text-white flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      Brief received for {name}
                    </h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out regarding{' '}
                      <span className="text-white font-medium">{interest}</span>. Our
                      solutions desk will reply to{' '}
                      <span className="text-white font-medium">{email}</span> within one
                      business day.
                    </p>
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setPhone('');
                          setMessage('');
                        }}
                        className="px-5 py-2.5 rounded-full border border-white/20 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        Submit another inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="pb-2 border-b border-white/10">
                      <h3 className="text-lg font-bold text-white">Send a Project Brief</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Direct response from our leadership and engineering team.
                      </p>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg bg-red-500/15 border border-red-400/30 text-xs text-red-200"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lead-name"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Rohan Kulkarni"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lead-email"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Work Email *
                        </label>
                        <input
                          id="lead-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="rohan@company.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lead-phone"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Phone Number (Optional)
                        </label>
                        <input
                          id="lead-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98200 00000"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lead-interest"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Primary Focus
                        </label>
                        <select
                          id="lead-interest"
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                        >
                          {INTEREST_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-message"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Project Summary *
                      </label>
                      <textarea
                        id="lead-message"
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your goals, target launch window, or communication volume..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 px-6 rounded-full bg-white text-[#080B12] text-sm font-semibold hover:bg-slate-200 disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? 'Sending...' : 'Send Project Brief'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Quiet Structured Footer */}
      <footer className="py-16 text-sm text-slate-400">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xl font-bold tracking-tight text-white">
                Acticos Infotech LLP
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
                Technology that connects, creates, and accelerates measurable business
                growth.
              </p>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Company
              </div>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'home' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'company', id: 'about' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'company', id: 'team' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Team
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'company', id: 'certificates' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Certificates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'company', id: 'careers' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'newsroom' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Newsroom
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'company', id: 'contact' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Services
              </div>
              <ul className="space-y-2">
                {(
                  [
                    { label: 'Development & Tech', id: 'development' },
                    { label: 'Design & Creative', id: 'creative' },
                    { label: 'Marketing & Media', id: 'marketing' },
                    { label: 'Event Management', id: 'events' },
                  ] as const
                ).map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate({ type: 'vertical', id: service.id })}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {service.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Platform
              </div>
              <ul className="space-y-2">
                {[
                  'WhatsApp Business API',
                  'SMS & RCS',
                  'Unified Inbox',
                  'Workflow Intelligence',
                ].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(item)}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-500">
                AI Products
              </div>
              <ul className="space-y-2">
                {['Supportix', 'VoiceX', 'FileGPT'].map((product) => (
                  <li key={product}>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(product)}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {product}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <div>© 2026 Acticos Infotech LLP. All rights reserved.</div>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-slate-300 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-slate-300 transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('cookies')}
                className="hover:text-slate-300 transition-colors cursor-pointer"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
