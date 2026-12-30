import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_TOOL_SLUGS, TOOLS } from '../data/studioData';
import { PageRoute } from '../data/acticosData';

interface ToolsPreviewSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export default function ToolsPreviewSection({ onNavigate }: ToolsPreviewSectionProps) {
  const featuredTools = FEATURED_TOOL_SLUGS.map((slug) =>
    TOOLS.find((tool) => tool.slug === slug)
  ).filter((tool): tool is (typeof TOOLS)[number] => Boolean(tool));

  return (
    <section className="home-section border-b border-white/10 bg-[#101312]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-8 pb-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              className="font-bold leading-[1.08] tracking-[-0.025em] text-white"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              Useful tools,{' '}
              <span className="font-editorial-italic font-medium text-[#B9EF82]">
                free forever.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/60 md:text-[17px]">
              Practical calculators and generators for business owners and marketers.
              No sign-up, nothing uploaded — everything runs in your browser.
            </p>
          </div>

          <div className="flex lg:col-span-5 lg:justify-end lg:pt-2">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'tools' })}
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#B9EF82]/45 hover:bg-[#B9EF82]/10 hover:text-[#B9EF82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82] cursor-pointer"
            >
              <span>All tools</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {featuredTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.slug}
                type="button"
                onClick={() => onNavigate({ type: 'tools' })}
                className="group flex h-full min-w-0 items-start gap-3.5 rounded-[18px] border border-white/10 bg-[#1B1F1E] p-4 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#B9EF82]/35 hover:bg-[#1F2422] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9EF82] cursor-pointer"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B9EF82]/20 bg-[#B9EF82]/10 text-[#B9EF82]">
                  <Icon className="h-4 w-4" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-white/40">
                      {tool.category}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/30 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B9EF82]" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-[15px] font-semibold leading-snug tracking-[-0.01em] text-white">
                    {tool.title}
                  </span>
                  <span className="mt-1.5 block text-[13px] leading-5 text-white/58">
                    {tool.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
