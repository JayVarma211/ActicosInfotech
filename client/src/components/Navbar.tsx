import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  ChevronDown,
  Code2,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { PageRoute } from '../data/acticosData';
import acticosLogo from '../assets/images/acticos-logo.png';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (presetTopic?: string) => void;
}

const PLATFORM_ITEMS: {
  id: 'development' | 'creative' | 'marketing' | 'events';
  title: string;
  subtitle: string;
  icon: typeof Code2;
}[] = [
  {
    id: 'development',
    title: 'Development & Tech',
    subtitle: 'Turning Ideas Into Powerful Digital Solutions.',
    icon: Code2,
  },
  {
    id: 'creative',
    title: 'Design & Creative',
    subtitle: 'Creative Thinking. Meaningful Experiences.',
    icon: Sparkles,
  },
  {
    id: 'marketing',
    title: 'Marketing & Media',
    subtitle: 'Making Brands Visible. Building Meaningful Connections.',
    icon: BarChart3,
  },
  {
    id: 'events',
    title: 'Event Management',
    subtitle: 'Creating Experiences. Bringing People Together.',
    icon: Users,
  },
];

export default function Navbar({
  currentRoute,
  onNavigate,
  onOpenBooking,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'platform' | 'company' | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navigateTo = (route: PageRoute) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 border-b ${
        scrolled
          ? 'bg-[#F7F7F4]/95 backdrop-blur-md border-slate-900/10'
          : 'bg-[#F7F7F4]/88 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Acticos brand logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo({ type: 'home' });
          }}
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8F135] rounded-sm"
          aria-label="Acticos Infotech LLP home"
        >
          <img
            src={acticosLogo}
            alt="Acticos Infotech LLP"
            className="h-11 w-auto max-w-[190px] object-contain object-left"
          />
        </a>

        {/* Zone 2: Clean single-line nav links with Platform & Company dropdown menus */}
        <nav
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700 relative"
          aria-label="Primary"
        >
          {/* Platform Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'platform'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'platform' ? null : 'platform'))
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                openDropdown === 'platform' || currentRoute.type === 'vertical'
                  ? 'bg-slate-900/8 text-[#0B0F17]'
                  : 'hover:text-[#0B0F17]'
              }`}
            >
              <span>Platform</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'platform' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'platform' && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full mt-3 w-[560px] rounded-2xl bg-white border border-slate-900/10 shadow-xl p-6 grid grid-cols-2 gap-6 z-50"
                  role="menu"
                >
                {PLATFORM_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active =
                    currentRoute.type === 'vertical' && currentRoute.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => navigateTo({ type: 'vertical', id: item.id })}
                      className={`flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${
                        active ? 'bg-[#F7F7F4]' : 'hover:bg-[#F7F7F4]'
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? 'bg-[#B8F135] text-[#0B0F17]'
                            : 'bg-[#F3F3EE] text-[#0B0F17] group-hover:bg-[#B8F135]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0B0F17]">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500 leading-relaxed mt-0.5">
                          {item.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Company Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'company'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'company' ? null : 'company'))
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                openDropdown === 'company' || currentRoute.type === 'company'
                  ? 'bg-slate-900/8 text-[#0B0F17]'
                  : 'hover:text-[#0B0F17]'
              }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'company' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'company' && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full mt-3 w-[560px] rounded-2xl bg-white border border-slate-900/10 shadow-xl p-6 grid grid-cols-2 gap-6 z-50"
                  role="menu"
                >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3 px-2">
                    About
                  </div>
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateTo({ type: 'company', id: 'about' })}
                      className="w-full flex items-start gap-3.5 p-2 rounded-xl hover:bg-[#F7F7F4] transition-colors text-left cursor-pointer group"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#F3F3EE] text-[#0B0F17] flex items-center justify-center shrink-0 group-hover:bg-[#B8F135] transition-colors">
                        <Building2 className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#0B0F17]">
                          About Us
                        </div>
                        <div className="text-xs text-slate-500 leading-snug mt-0.5">
                          Learn more about our company, mission, and vision
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateTo({ type: 'company', id: 'certificates' })}
                      className="w-full flex items-start gap-3.5 p-2 rounded-xl hover:bg-[#F7F7F4] transition-colors text-left cursor-pointer group"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#F3F3EE] text-[#0B0F17] flex items-center justify-center shrink-0 group-hover:bg-[#B8F135] transition-colors">
                        <ShieldCheck className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#0B0F17]">
                          Certificates
                        </div>
                        <div className="text-xs text-slate-500 leading-snug mt-0.5">
                          Explore our certifications, compliance, and recognitions
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateTo({ type: 'company', id: 'contact' })}
                      className="w-full flex items-start gap-3.5 p-2 rounded-xl hover:bg-[#F7F7F4] transition-colors text-left cursor-pointer group"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#F3F3EE] text-[#0B0F17] flex items-center justify-center shrink-0 group-hover:bg-[#B8F135] transition-colors">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#0B0F17]">
                          Contact Us
                        </div>
                        <div className="text-xs text-slate-500 leading-snug mt-0.5">
                          Get in touch with our team for support and inquiries
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3 px-2">
                    People
                  </div>
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateTo({ type: 'company', id: 'team' })}
                      className="w-full flex items-start gap-3.5 p-2 rounded-xl hover:bg-[#F7F7F4] transition-colors text-left cursor-pointer group"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#F3F3EE] text-[#0B0F17] flex items-center justify-center shrink-0 group-hover:bg-[#B8F135] transition-colors">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#0B0F17]">Team</div>
                        <div className="text-xs text-slate-500 leading-snug mt-0.5">
                          Meet the leadership and people behind our success
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateTo({ type: 'company', id: 'careers' })}
                      className="w-full flex items-start gap-3.5 p-2 rounded-xl hover:bg-[#F7F7F4] transition-colors text-left cursor-pointer group"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#F3F3EE] text-[#0B0F17] flex items-center justify-center shrink-0 group-hover:bg-[#B8F135] transition-colors">
                        <Briefcase className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#0B0F17]">
                          Careers
                        </div>
                        <div className="text-xs text-slate-500 leading-snug mt-0.5">
                          Join our growing team and build your future with us
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => navigateTo({ type: 'newsroom' })}
            className={`px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute.type === 'newsroom'
                ? 'bg-slate-900/8 text-[#0B0F17]'
                : 'hover:text-[#0B0F17]'
            }`}
          >
            Newsroom
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              setMobileOpen(false);
              onOpenBooking('Platform Demo');
            }}
            className={`hidden sm:inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 text-sm font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F135] ${
              currentRoute.type === 'demo'
                ? 'bg-[#B8F135] text-white'
                : 'text-white bg-[#0B0F17] hover:bg-slate-800'
            }`}
          >
            <span>Book a Demo</span>
            <span className="w-7 h-7 rounded-full bg-[#B8F135] text-[#0B0F17] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-900/10 text-[#0B0F17] hover:bg-slate-900/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-[#F7F7F4] border-t border-slate-900/10 px-6 py-5 space-y-4 max-h-[80vh] overflow-y-auto"
          >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
              Platform
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {PLATFORM_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo({ type: 'vertical', id: item.id })}
                  className="py-2 text-left text-sm font-medium text-[#0B0F17] hover:text-[#529d44]"
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-900/10">
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
              Company
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => navigateTo({ type: 'company', id: 'about' })}
                className="py-2 text-left text-sm font-medium text-[#0B0F17]"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ type: 'company', id: 'certificates' })}
                className="py-2 text-left text-sm font-medium text-[#0B0F17]"
              >
                Certificates
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ type: 'company', id: 'team' })}
                className="py-2 text-left text-sm font-medium text-[#0B0F17]"
              >
                Team
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ type: 'company', id: 'careers' })}
                className="py-2 text-left text-sm font-medium text-[#0B0F17]"
              >
                Careers
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ type: 'newsroom' })}
                className="py-2 text-left text-sm font-medium text-[#0B0F17]"
              >
                Newsroom
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ type: 'company', id: 'contact' })}
                className="py-2 text-left text-sm font-medium text-[#0B0F17]"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-900/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking('Platform Demo');
              }}
              className="w-full py-3 px-5 text-sm font-semibold text-[#0B0F17] bg-[#B8F135] rounded-full cursor-pointer"
            >
              Book a Demo
            </button>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
