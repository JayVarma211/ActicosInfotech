import { ArrowUpRight, BarChart3, Boxes, Workflow } from 'lucide-react';
import { PageRoute } from '../data/acticosData';
import { useCms } from '../cms/CmsProvider';

interface VerticalsSectionProps {
  onOpenBooking: (presetTopic?: string) => void;
  onNavigate: (route: PageRoute) => void;
  selectedVerticalId?: string | null;
}

const MARKETING_IDS = ['digital-marketing', 'social-media-creative', 'media-production'];
const SOFTWARE_IDS = [
  'custom-crm-development',
  'erp-software-development',
  'business-automation-integrations',
  'website-web-app-development',
  'mobile-app-development',
];

const EXPERTISE = [
  {
    icon: BarChart3,
    title: 'Custom CRM',
    text: 'Manage leads, clients, sales, and follow-ups in a system shaped around your process.',
  },
  {
    icon: Boxes,
    title: 'Custom ERP',
    text: 'Bring operations, finance, inventory, and HR into one reliable source of truth.',
  },
  {
    icon: Workflow,
    title: 'Built around you',
    text: 'We connect your tools, automate workflows, and give your team clear visibility.',
  },
];

const MARKETING_SPANS = [
  'md:col-span-3 lg:col-span-2',
  'md:col-span-3 lg:col-span-2',
  'md:col-span-6 lg:col-span-2',
];

const SOFTWARE_SPANS = [
  'md:col-span-3 xl:col-span-2',
  'md:col-span-3 xl:col-span-2',
  'md:col-span-3 xl:col-span-2',
  'md:col-span-3 xl:col-span-3',
  'md:col-span-6 xl:col-span-3',
];

function ServiceCard({
  index,
  title,
  description,
  deliverables,
  onClick,
  className = '',
}: {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`service-card group relative flex h-full min-w-0 flex-col rounded-[20px] border border-white/10 bg-[#1A1E1D] p-6 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#B9EF82]/35 hover:bg-[#1E2322] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82] cursor-pointer md:p-7 ${className}`}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="inline-flex h-9 min-w-[2.25rem] items-center justify-center rounded-lg border border-white/8 bg-white/[0.04] px-2 font-mono text-[12px] tracking-[0.08em] text-[#B9EF82] tabular-nums">
          {index}
        </span>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 transition-colors duration-200 group-hover:border-[#B9EF82]/50 group-hover:bg-[#B9EF82] group-hover:text-[#151818]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <div className="service-card__body">
        <div className="min-w-0">
          <h3 className="service-card__title text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-white">
            {title}
          </h3>

          <p className="service-card__desc mt-3 text-[15px] leading-7 text-white/58">
            {description}
          </p>
        </div>

        <div className="service-card__deliverables mt-6 border-t border-white/10 pt-5">
          <ul className="space-y-2.5">
            {deliverables.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-3 text-[13px] leading-6 text-white/72">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#B9EF82]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-white/70 transition-colors duration-200 group-hover:text-[#B9EF82]">
        <span>View service</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </button>
  );
}

export default function VerticalsSection({ onNavigate }: VerticalsSectionProps) {
  const { services } = useCms();
  const byId = new Map(services.map((s) => [s.id, s]));
  const marketing = MARKETING_IDS.map((id) => byId.get(id)).filter(Boolean);
  const software = SOFTWARE_IDS.map((id) => byId.get(id)).filter(Boolean);

  return (
    <section id="solutions" className="home-section relative border-b border-white/10 bg-[#151818] scroll-mt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.07]" style={{ background: 'radial-gradient(60% 100% at 20% 0%, #B9EF82 0%, transparent 70%)' }} />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Core expertise */}
        <div className="grid grid-cols-1 items-start gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-bold leading-[1.08] tracking-[-0.025em] text-white" style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}>
              Custom CRM and ERP development,{' '}
              <span className="font-editorial-italic font-medium text-[#B9EF82]">built for how you work.</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="max-w-xl text-base leading-8 text-white/62 md:text-[17px]">
              We centralise your data, automate routine work, and give your team a clear system for sales, operations, and growth.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-3 md:gap-6">
          {EXPERTISE.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-[20px] border border-white/10 bg-[#1A1E1D] p-6 md:p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#B9EF82]/20 bg-[#B9EF82]/10 text-[#B9EF82]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-[1.15rem] font-semibold tracking-tight text-white">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-white/60">{item.text}</p>
              </div>
            );
          })}
        </div>

        {/* Marketing & Media */}
        <div id="services" className="home-subsection scroll-mt-20">
          <div className="mb-8 grid grid-cols-1 items-start gap-6 md:mb-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2 className="font-bold leading-[1.08] tracking-[-0.025em] text-white" style={{ fontSize: 'clamp(2rem, 3.2vw, 3.1rem)' }}>
                Visibility, content, and{' '}
                <span className="font-editorial-italic font-medium text-[#B9EF82]">brand growth.</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-white/60 md:text-[17px] lg:col-span-5">
              From performance marketing to social creative and media production, we help your business get noticed and stay memorable.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:gap-6">
            {marketing.map((service, i) => service && (
              <ServiceCard
                key={service.id}
                index={String(i + 1).padStart(2, '0')}
                title={service.title}
                description={service.description}
                deliverables={service.deliverables}
                onClick={() => onNavigate({ type: 'vertical', id: service.id })}
                className={MARKETING_SPANS[i]}
              />
            ))}
          </div>
        </div>

        {/* Software & Development */}
        <div className="home-subsection">
          <div className="mb-8 grid grid-cols-1 items-start gap-6 md:mb-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2 className="font-bold leading-[1.08] tracking-[-0.025em] text-white" style={{ fontSize: 'clamp(2rem, 3.2vw, 3.1rem)' }}>
                Systems that make work{' '}
                <span className="font-editorial-italic font-medium text-[#B9EF82]">simpler.</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-white/60 md:text-[17px] lg:col-span-5">
              Custom CRM, ERP, automation, websites, and mobile apps — planned, built, and supported by one accountable team.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:gap-6">
            {software.map((service, i) => service && (
              <ServiceCard
                key={service.id}
                index={String(i + 1).padStart(2, '0')}
                title={service.title}
                description={service.description}
                deliverables={service.deliverables}
                onClick={() => onNavigate({ type: 'vertical', id: service.id })}
                className={SOFTWARE_SPANS[i]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
