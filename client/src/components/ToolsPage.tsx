import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { PageRoute } from '../data/acticosData';
import { TOOL_CATEGORIES, TOOLS, type ToolItem } from '../data/studioData';

interface ToolsPageProps {
  onNavigate: (route: PageRoute) => void;
}

function ToolCard({ tool }: { tool: ToolItem }) {
  const Icon = tool.icon;

  return (
    <article
      className="group flex h-full min-w-0 flex-col rounded-[20px] border border-white/10 bg-[#1B1F1E] p-6 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#B9EF82]/35 hover:bg-[#1F2422]"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#B9EF82]/20 bg-[#B9EF82]/10 text-[#B9EF82]">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B9EF82]">
            {tool.category}
          </div>
          <h3 className="mt-1.5 text-[1.1rem] font-semibold leading-snug tracking-[-0.01em] text-white">
            {tool.title}
          </h3>
          <p className="mt-2 text-[15px] leading-7 text-white/60">{tool.description}</p>
        </div>
      </div>
    </article>
  );
}

export default function ToolsPage({ onNavigate }: ToolsPageProps) {
  return (
    <div className="bg-[#101312] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#151818] pb-14 pt-8 md:pb-16 md:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.08]"
          style={{
            background:
              'radial-gradient(55% 100% at 80% 0%, #B9EF82 0%, transparent 70%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-[1280px] px-6 md:px-10"
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/45">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-white/25" aria-hidden="true" />
            <span className="text-white/75">Free tools</span>
          </nav>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B9EF82]" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B9EF82]">
              Free tools
            </span>
          </div>

          <h1
            className="mt-5 max-w-4xl font-bold leading-[1.04] tracking-[-0.035em] text-white"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
          >
            Free tools for business owners{' '}
            <span className="font-editorial-italic font-medium text-[#B9EF82]">
              &amp; marketers.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
            Fast, accurate and private — everything runs in your browser. No sign-up,
            no uploads, no limits.
          </p>
        </motion.div>
      </section>

      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-20">
        {TOOL_CATEGORIES.map((category, index) => {
          const items = TOOLS.filter((tool) => tool.category === category.name);
          const gridClass =
            category.name === 'Business'
              ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4'
              : 'grid grid-cols-1 gap-5 md:grid-cols-3';

          return (
            <section
              key={category.name}
              id={category.slug}
              className={`scroll-mt-28 ${index === 0 ? '' : 'mt-16 md:mt-20'}`}
            >
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-white md:text-[1.75rem]">
                  {category.name}
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/35 tabular-nums">
                  {items.length} {items.length === 1 ? 'tool' : 'tools'}
                </span>
              </div>

              <div className={gridClass}>
                {items.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
