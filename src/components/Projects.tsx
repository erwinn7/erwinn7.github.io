import { useState } from 'react';
import { ExternalLink, Code2, ArrowUpRight } from 'lucide-react';
import type { FeaturedTab, PortfolioContent } from '../content';

interface ProjectsProps {
  content: PortfolioContent['projects'];
}

export function Projects({ content }: ProjectsProps) {
  const [activeTabId, setActiveTabId] = useState<FeaturedTab['id']>('problem');
  const { featured, secondary } = content;
  const activeTab = featured.tabs.find((t) => t.id === activeTabId) ?? featured.tabs[0];

  return (
    <section
      id="projets"
      className="mx-auto max-w-6xl scroll-mt-24 border-t border-white/8 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mb-10" data-layer="projects-header">
        <p className="section-index">{content.sectionIndex}</p>
        <p className="kicker mt-4">{content.kicker}</p>
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {content.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AE] sm:text-[15px]">
          {content.subtitle}
        </p>
      </div>

      {/* Featured Big Card with Tabs: Tracce PWA */}
      <article className="card-surface rounded-xl p-5 sm:p-7 lg:p-8">
        <div data-layer="project-featured-header">
          <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded border border-[#9D7BFF]/35 bg-[#9D7BFF]/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8B6FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9D7BFF]" aria-hidden="true" />
            {featured.badge}
          </span>
          <span className="font-mono text-[11px] text-[#9C9CA8]">{featured.meta}</span>
        </div>

        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 max-w-3xl">
            <h3 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#B4B4C2] sm:text-[15px]">
              {featured.summary}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={featured.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#6D42E5] px-3.5 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#5B33CC]"
            >
              <span>{featured.liveLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={featured.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-xs font-medium text-[#E4E4EC] transition-colors hover:border-[#9D7BFF]/50 hover:text-white"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{featured.repoLabel}</span>
            </a>
          </div>
        </div>
        </div>

        {/* 4 Verified Project Stats */}
        <dl
          data-layer="project-featured-stats"
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {featured.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-white/8 bg-[#0A0A0F]/90 px-4 py-3.5 text-center"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-heading text-xl font-bold text-[#9D7BFF] sm:text-2xl">
                {stat.value}
              </dd>
              <p className="mt-1 text-[11px] leading-snug text-[#9C9CA8]">{stat.label}</p>
            </div>
          ))}
        </dl>

        {/* Interactive Tabs (Problème, Architecture, Mon rôle, Code) */}
        <div className="mt-7 border-t border-white/8 pt-6" data-layer="project-featured-tabs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C9CA8]">
              {content.tabsHint}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={featured.title}
            className="mt-3 flex flex-wrap gap-2"
          >
            {featured.tabs.map((tab, idx) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-[#6D42E5] font-semibold text-white'
                      : 'border border-white/10 bg-[#0B0B10] text-[#B8B8C6] hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span className="mr-1.5 opacity-75">0{idx + 1}.</span>
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Render all panels in DOM (hidden via CSS when inactive) so all text is in DOM on load */}
          {featured.tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <div
                key={tab.id}
                id={`panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${tab.id}`}
                hidden={!isActive}
                className="mt-4 rounded-lg border border-white/10 bg-[#0A0A0F]/95 p-5"
              >
                <p className="kicker">{tab.kicker}</p>
                <h4 className="mt-1.5 font-heading text-lg font-semibold text-white">
                  {tab.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B4C2]">{tab.body}</p>

                {tab.points && (
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#C6C6D2] sm:text-[13px]">
                    {tab.points.map((point, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9D7BFF]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {tab.codeSnippet && (
                  <div className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-[#07070A]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 bg-[#101017] px-3.5 py-2">
                      <span className="font-mono text-[11px] text-[#D4D4DE]">
                        {tab.codeSnippet.filename}
                        <span className="ml-2 text-[#8F8F9E]">({tab.codeSnippet.language})</span>
                      </span>
                      <a
                        href={tab.codeSnippet.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C8B6FF] hover:text-white"
                      >
                        GitHub
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                    <pre className="code-scroll overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#D8D8E4]">
                      <code>{tab.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stack badges */}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {featured.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#D0D0DC]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </article>

      {/* 3 Secondary Project Cards (A, B, H) */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {secondary.map((project) => (
          <article
            key={project.id}
            id={project.id}
            data-layer={`project-${project.id}`}
            className="card-surface flex min-w-0 scroll-mt-24 flex-col justify-between rounded-xl p-5 sm:p-6"
          >
            <div>
              <span className="inline-block rounded border border-[#9D7BFF]/30 bg-[#9D7BFF]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C8B6FF]">
                {project.badge}
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A6A6B4] sm:text-[13px]">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#C4C4D0]">
                {project.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#9D7BFF]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-white/8 pt-4">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-white/10 bg-[#0A0A0F] px-2 py-0.5 font-mono text-[10px] text-[#C8C8D4]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#C8B6FF] transition-colors hover:text-white"
              >
                <span>{project.repoLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
