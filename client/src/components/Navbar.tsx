import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  ChevronDown,
  Layers,
  Mail,
  Megaphone,
  Menu,
  MonitorSmartphone,
  PenTool,
  ShieldCheck,
  Smartphone,
  Users,
  Video,
  Workflow,
  Wrench,
  X,
} from 'lucide-react';
import { PageRoute } from '../data/acticosData';
import acticosLogo from '../assets/images/acticos-logo.png';
import acticosLogoLight from '../assets/images/acticos-logo-light.png';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (presetTopic?: string) => void;
  dark?: boolean;
}

type DropdownId = 'marketing' | 'software' | 'company';

const MARKETING_ITEMS = [
  { id: 'digital-marketing', title: 'Digital Marketing and Growth', subtitle: 'SEO, ads, leads, and performance campaigns', icon: Megaphone },
  { id: 'social-media-creative', title: 'Social Media Management & Creative Studio', subtitle: 'Content, design, reels, and brand presence', icon: PenTool },
  { id: 'media-production', title: 'Media Production & Digital Broadcast', subtitle: 'Video, live streaming, and post-production', icon: Video },
];

const SOFTWARE_ITEMS = [
  { id: 'custom-crm-development', title: 'Custom CRM Development', subtitle: 'Sales, leads, follow-ups, and customer tracking', icon: Users },
  { id: 'erp-software-development', title: 'ERP Software Development', subtitle: 'Operations, finance, inventory, and HR systems', icon: Layers },
  { id: 'business-automation-integrations', title: 'Business Automation & Integrations', subtitle: 'Connect tools and automate daily workflows', icon: Workflow },
  { id: 'website-web-app-development', title: 'Website & Web App Development', subtitle: 'Fast websites, portals, and web applications', icon: MonitorSmartphone },
  { id: 'mobile-app-development', title: 'Mobile App Development', subtitle: 'Android and iOS apps built for real users', icon: Smartphone },
];

export default function Navbar({
  currentRoute,
  onNavigate,
  onOpenBooking,
  dark = true,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownId | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const lockScrollY = useRef(0);
  const skipRestoreRef = useRef(false);

  const marketingActive = currentRoute.type === 'vertical' && MARKETING_ITEMS.some((i) => i.id === currentRoute.id);
  const softwareActive = currentRoute.type === 'vertical' && SOFTWARE_ITEMS.some((i) => i.id === currentRoute.id);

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

  useEffect(() => {
    if (!mobileOpen) return;

    lockScrollY.current = window.scrollY;
    const { body, documentElement } = document;
    const previous = {
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyWidth: body.style.width,
      htmlOverflow: documentElement.style.overflow,
    };

    documentElement.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${lockScrollY.current}px`;
    body.style.width = '100%';

    return () => {
      documentElement.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
      body.style.position = previous.bodyPosition;
      body.style.top = previous.bodyTop;
      body.style.width = previous.bodyWidth;
      if (!skipRestoreRef.current) {
        window.scrollTo(0, lockScrollY.current);
      }
      skipRestoreRef.current = false;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navigateTo = (route: PageRoute) => {
    skipRestoreRef.current = true;
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const shell = dark
    ? {
        header: scrolled
          ? 'bg-[#151818]/92 backdrop-blur-md border-white/10'
          : 'bg-[#151818]/80 backdrop-blur-sm border-transparent',
        nav: 'text-white/70',
        triggerIdle: 'hover:text-white',
        triggerActive: 'bg-white/10 text-white',
        panel: 'bg-[#1B1F1E] border-white/10 shadow-2xl shadow-black/50',
        panelLabel: 'text-white/40',
        itemIdle: 'hover:bg-white/[0.06]',
        itemActive: 'bg-white/[0.08]',
        itemTitle: 'text-white',
        itemSubtitle: 'text-white/55',
        iconIdle: 'bg-white/[0.06] text-[#B9EF82]',
        iconActive: 'bg-[#B9EF82] text-[#151818]',
        mobileShell: 'bg-[#151818] border-white/10',
        mobileText: 'text-white/80 hover:text-[#B9EF82]',
        divider: 'border-white/10',
        focus: 'focus-visible:outline-[#B9EF82]',
      }
    : {
        header: scrolled
          ? 'bg-[#F7F7F4]/95 backdrop-blur-md border-slate-900/10'
          : 'bg-[#F7F7F4]/88 backdrop-blur-sm border-transparent',
        nav: 'text-slate-700',
        triggerIdle: 'hover:text-[#0B0F17]',
        triggerActive: 'bg-slate-900/8 text-[#0B0F17]',
        panel: 'bg-white border-slate-900/10 shadow-xl',
        panelLabel: 'text-slate-400',
        itemIdle: 'hover:bg-[#F7F7F4]',
        itemActive: 'bg-[#F7F7F4]',
        itemTitle: 'text-[#0B0F17]',
        itemSubtitle: 'text-slate-500',
        iconIdle: 'bg-[#F3F3EE] text-[#0B0F17]',
        iconActive: 'bg-[#B8F135] text-[#0B0F17]',
        mobileShell: 'bg-[#F7F7F4] border-slate-900/10',
        mobileText: 'text-[#0B0F17] hover:text-[#529d44]',
        divider: 'border-slate-900/10',
        focus: 'focus-visible:outline-[#B8F135]',
      };

  return (
    <>
      <header
        ref={navRef}
        className={`${mobileOpen ? 'fixed inset-x-0' : 'sticky'} top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 border-b ${shell.header}`}
      >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Acticos brand logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo({ type: 'home' });
          }}
          className={`shrink-0 flex items-center rounded-md ${shell.focus} focus-visible:outline-2 focus-visible:outline-offset-4`}
          aria-label="Acticos Infotech home"
        >
          {dark ? (
            <img
              src={acticosLogoLight}
              alt="Acticos Infotech"
              className="h-14 sm:h-16 w-auto max-w-[260px] object-contain object-left"
            />
          ) : (
            <img
              src={acticosLogo}
              alt="Acticos Infotech"
              className="h-14 sm:h-16 w-auto max-w-[260px] object-contain object-left"
            />
          )}
        </a>

        {/* Zone 2: Primary navigation */}
        <nav
          className={`hidden md:flex items-center gap-6 text-sm font-medium relative ${shell.nav}`}
          aria-label="Primary"
        >
          {/* Marketing Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'marketing'}
              onClick={() => setOpenDropdown((prev) => (prev === 'marketing' ? null : 'marketing'))}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${shell.focus} focus-visible:outline-2 focus-visible:outline-offset-2 ${
                openDropdown === 'marketing' || marketingActive ? shell.triggerActive : shell.triggerIdle
              }`}
            >
              <span>Marketing &amp; Media</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${openDropdown === 'marketing' ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {openDropdown === 'marketing' && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute left-0 top-full mt-7 w-[min(460px,calc(100vw-2rem))] rounded-2xl border p-2.5 grid grid-cols-1 gap-1.5 z-50 ${shell.panel}`}
                  role="menu"
                >
                  {MARKETING_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = currentRoute.type === 'vertical' && currentRoute.id === item.id;
                    return (
                      <button key={item.id} type="button" role="menuitem" onClick={() => navigateTo({ type: 'vertical', id: item.id })} className={`flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${active ? shell.itemActive : shell.itemIdle}`}>
                        <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${active ? shell.iconActive : `${shell.iconIdle} group-hover:bg-[#B9EF82] group-hover:text-[#151818]`}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className={`text-sm font-semibold leading-snug ${shell.itemTitle}`}>{item.title}</div>
                          <div className={`text-xs leading-relaxed mt-1 ${shell.itemSubtitle}`}>{item.subtitle}</div>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Software Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'software'}
              onClick={() => setOpenDropdown((prev) => (prev === 'software' ? null : 'software'))}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${shell.focus} focus-visible:outline-2 focus-visible:outline-offset-2 ${
                openDropdown === 'software' || softwareActive ? shell.triggerActive : shell.triggerIdle
              }`}
            >
              <span>Software &amp; Development</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${openDropdown === 'software' ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {openDropdown === 'software' && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute left-1/2 top-full mt-7 -translate-x-1/2 w-[min(660px,calc(100vw-2rem))] rounded-2xl border p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 z-50 ${shell.panel}`}
                  role="menu"
                >
                  {SOFTWARE_ITEMS.map((item, i) => {
                    const Icon = item.icon;
                    const active = currentRoute.type === 'vertical' && currentRoute.id === item.id;
                    return (
                      <button key={item.id} type="button" role="menuitem" onClick={() => navigateTo({ type: 'vertical', id: item.id })} className={`flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${i === SOFTWARE_ITEMS.length - 1 ? 'sm:col-span-2' : ''} ${active ? shell.itemActive : shell.itemIdle}`}>
                        <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${active ? shell.iconActive : `${shell.iconIdle} group-hover:bg-[#B9EF82] group-hover:text-[#151818]`}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className={`text-sm font-semibold leading-snug ${shell.itemTitle}`}>{item.title}</div>
                          <div className={`text-xs leading-relaxed mt-1 ${shell.itemSubtitle}`}>{item.subtitle}</div>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Work */}
          <button
            type="button"
            onClick={() => navigateTo({ type: 'work' })}
            className={`px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${shell.focus} focus-visible:outline-2 focus-visible:outline-offset-2 ${
              currentRoute.type === 'work' ? shell.triggerActive : shell.triggerIdle
            }`}
          >
            Work
          </button>

          {/* Company Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'company'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'company' ? null : 'company'))
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${shell.focus} focus-visible:outline-2 focus-visible:outline-offset-2 ${
                openDropdown === 'company' || currentRoute.type === 'company' || currentRoute.type === 'tools'
                  ? shell.triggerActive
                  : shell.triggerIdle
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
                  className={`absolute left-1/2 top-full mt-7 -translate-x-1/2 w-[min(560px,calc(100vw-2rem))] rounded-2xl border p-2.5 grid grid-cols-2 gap-3 z-50 ${shell.panel}`}
                  role="menu"
                >
                  <div>
                    <div
                      className={`font-mono text-[11px] uppercase tracking-wider px-2.5 pt-1 mb-1.5 ${shell.panelLabel}`}
                    >
                      About
                    </div>
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => navigateTo({ type: 'company', id: 'about' })}
                        className={`w-full flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${shell.itemIdle}`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${shell.iconIdle} group-hover:bg-[#B9EF82] group-hover:text-[#151818]`}
                        >
                          <Building2 className="w-4 h-4" />
                        </span>
                        <div>
                          <div className={`text-sm font-semibold leading-snug ${shell.itemTitle}`}>
                            About Us
                          </div>
                          <div
                            className={`text-xs leading-relaxed mt-1 ${shell.itemSubtitle}`}
                          >
                            Learn more about our company, mission, and vision
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => navigateTo({ type: 'company', id: 'certificates' })}
                        className={`w-full flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${shell.itemIdle}`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${shell.iconIdle} group-hover:bg-[#B9EF82] group-hover:text-[#151818]`}
                        >
                          <ShieldCheck className="w-4 h-4" />
                        </span>
                        <div>
                          <div className={`text-sm font-semibold leading-snug ${shell.itemTitle}`}>
                            Certificates
                          </div>
                          <div
                            className={`text-xs leading-relaxed mt-1 ${shell.itemSubtitle}`}
                          >
                            Explore our certifications, compliance, and recognitions
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => navigateTo({ type: 'company', id: 'contact' })}
                        className={`w-full flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${shell.itemIdle}`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${shell.iconIdle} group-hover:bg-[#B9EF82] group-hover:text-[#151818]`}
                        >
                          <Mail className="w-4 h-4" />
                        </span>
                        <div>
                          <div className={`text-sm font-semibold leading-snug ${shell.itemTitle}`}>
                            Contact Us
                          </div>
                          <div
                            className={`text-xs leading-relaxed mt-1 ${shell.itemSubtitle}`}
                          >
                            Get in touch with our team for support and inquiries
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div>
                    <div
                      className={`font-mono text-[11px] uppercase tracking-wider px-2.5 pt-1 mb-1.5 ${shell.panelLabel}`}
                    >
                      Explore
                    </div>
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => navigateTo({ type: 'company', id: 'team' })}
                        className={`w-full flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${shell.itemIdle}`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${shell.iconIdle} group-hover:bg-[#B9EF82] group-hover:text-[#151818]`}
                        >
                          <Users className="w-4 h-4" />
                        </span>
                        <div>
                          <div className={`text-sm font-semibold leading-snug ${shell.itemTitle}`}>
                            Team
                          </div>
                          <div
                            className={`text-xs leading-relaxed mt-1 ${shell.itemSubtitle}`}
                          >
                            Meet the leadership and people behind our success
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => navigateTo({ type: 'company', id: 'careers' })}
                        className={`w-full flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${shell.itemIdle}`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${shell.iconIdle} group-hover:bg-[#B9EF82] group-hover:text-[#151818]`}
                        >
                          <Briefcase className="w-4 h-4" />
                        </span>
                        <div>
                          <div className={`text-sm font-semibold leading-snug ${shell.itemTitle}`}>
                            Careers
                          </div>
                          <div
                            className={`text-xs leading-relaxed mt-1 ${shell.itemSubtitle}`}
                          >
                            Join our growing team and build your future with us
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => navigateTo({ type: 'tools' })}
                        className={`w-full flex items-start gap-3.5 p-2.5 rounded-xl transition-colors text-left cursor-pointer group ${shell.itemIdle}`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${shell.iconIdle} group-hover:bg-[#B9EF82] group-hover:text-[#151818]`}
                        >
                          <Wrench className="w-4 h-4" />
                        </span>
                        <div>
                          <div className={`text-sm font-semibold leading-snug ${shell.itemTitle}`}>
                            Tools
                          </div>
                          <div
                            className={`text-xs leading-relaxed mt-1 ${shell.itemSubtitle}`}
                          >
                            Free calculators and generators for your business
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
            className={`px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${shell.focus} focus-visible:outline-2 focus-visible:outline-offset-2 ${
              currentRoute.type === 'newsroom' ? shell.triggerActive : shell.triggerIdle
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
              onOpenBooking('Project Consultation');
            }}
            className={`hidden sm:inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 text-sm font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${shell.focus} focus-visible:outline-2 focus-visible:outline-offset-2 ${
              dark
                ? 'bg-[#B9EF82] text-[#151818] hover:bg-[#a9e46d]'
                : currentRoute.type === 'demo'
                  ? 'bg-[#B8F135] text-white'
                  : 'text-white bg-[#0B0F17] hover:bg-slate-800'
            }`}
          >
            <span>Book a Demo</span>
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                dark ? 'bg-[#151818] text-[#B9EF82]' : 'bg-[#B8F135] text-[#0B0F17]'
              }`}
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 ${
              dark
                ? 'border-white/15 text-white hover:bg-white/5 focus-visible:outline-[#B9EF82]'
                : 'border-slate-900/10 text-[#0B0F17] hover:bg-slate-900/5 focus-visible:outline-[#B8F135]'
            } ${mobileOpen ? (dark ? 'bg-white/10' : 'bg-slate-900/5') : ''}`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="mobile-menu"
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`fixed inset-x-0 top-20 bottom-0 z-40 flex flex-col border-t md:hidden ${shell.mobileShell}`}
            >
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-5"
              >
                <div className="space-y-6">
                  {[
                    { label: 'Marketing & Media', items: MARKETING_ITEMS.map((item) => ({ label: item.title, active: currentRoute.type === 'vertical' && currentRoute.id === item.id, onClick: () => navigateTo({ type: 'vertical', id: item.id }) })) },
                    { label: 'Software & Development', items: SOFTWARE_ITEMS.map((item) => ({ label: item.title, active: currentRoute.type === 'vertical' && currentRoute.id === item.id, onClick: () => navigateTo({ type: 'vertical', id: item.id }) })) },
                  ].map((group) => (
                    <div key={group.label}>
                      <div className={`px-3 font-mono text-[10px] uppercase tracking-[0.16em] ${shell.panelLabel}`}>
                        {group.label}
                      </div>
                      <div className="mt-1.5 space-y-1">
                        {group.items.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={item.onClick}
                            className={`flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                              dark
                                ? item.active
                                  ? 'bg-[#B9EF82]/10 text-[#B9EF82]'
                                  : 'text-white/80 hover:bg-white/[0.06] hover:text-white'
                                : item.active
                                  ? 'bg-[#B8F135]/20 text-[#0B0F17]'
                                  : 'text-[#0B0F17] hover:bg-slate-900/[0.04]'
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className={`border-t pt-5 ${shell.divider}`}>
                    <div className={`px-3 font-mono text-[10px] uppercase tracking-[0.16em] ${shell.panelLabel}`}>
                      Company
                    </div>
                    <div className="mt-1.5 grid grid-cols-2 gap-1">
                      {[
                        { label: 'About Us', route: { type: 'company', id: 'about' } as PageRoute },
                        { label: 'Certificates', route: { type: 'company', id: 'certificates' } as PageRoute },
                        { label: 'Team', route: { type: 'company', id: 'team' } as PageRoute },
                        { label: 'Careers', route: { type: 'company', id: 'careers' } as PageRoute },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => navigateTo(item.route)}
                          className={`flex min-h-11 items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                            dark
                              ? 'text-white/80 hover:bg-white/[0.06] hover:text-white'
                              : 'text-[#0B0F17] hover:bg-slate-900/[0.04]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={`border-t pt-5 ${shell.divider}`}>
                    <div className={`px-3 font-mono text-[10px] uppercase tracking-[0.16em] ${shell.panelLabel}`}>
                      Explore
                    </div>
                    <div className="mt-1.5 grid grid-cols-2 gap-1">
                      {[
                        { label: 'Work', route: { type: 'work' } as PageRoute },
                        { label: 'Tools', route: { type: 'tools' } as PageRoute },
                        { label: 'Newsroom', route: { type: 'newsroom' } as PageRoute },
                        { label: 'Contact Us', route: { type: 'company', id: 'contact' } as PageRoute },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => navigateTo(item.route)}
                          className={`flex min-h-11 items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                            dark
                              ? 'text-white/80 hover:bg-white/[0.06] hover:text-white'
                              : 'text-[#0B0F17] hover:bg-slate-900/[0.04]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`shrink-0 border-t px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] ${
                  dark ? 'border-white/10 bg-[#151818]' : 'border-slate-900/10 bg-[#F7F7F4]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking('Project Consultation');
                  }}
                  className={`flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    dark
                      ? 'bg-[#B9EF82] text-[#151818] hover:bg-[#a9e46d]'
                      : 'bg-[#B8F135] text-[#0B0F17] hover:bg-[#a9e46d]'
                  }`}
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
