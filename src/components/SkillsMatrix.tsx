import { useState } from 'react';
import { ArrowUpRight, Link2 } from 'lucide-react';
import type { PortfolioContent } from '../content';

interface SkillsMatrixProps {
  content: PortfolioContent['skills'];
}

export function SkillsMatrix({ content }: SkillsMatrixProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const visibleDomains =
    selectedFilter === 'all'
      ? content.domains
      : content.domains.filter((d) => d.filterKey === selectedFilter);

  return (
    <section
      id="competences"
      className="mx-auto max-w-6xl scroll-mt-24 border-t border-white/8 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mb-8" data-layer="skills-header">
        <p className="section-index">{content.sectionIndex}</p>
        <p className="kicker mt-4">{content.kicker}</p>
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {content.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AE] sm:text-[15px]">
          {content.subtitle}
        </p>
      </div>

      {/* Domain filter pills */}
      <div
        role="group"
        aria-label={content.title}
        data-layer="skills-filters"
        className="mb-7 flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedFilter('all')}
          aria-pressed={selectedFilter === 'all'}
          className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
            selectedFilter === 'all'
              ? 'bg-[#6D42E5] font-semibold text-white'
              : 'border border-white/10 bg-[#101016] text-[#B4B4C2] hover:border-white/25 hover:text-white'
          }`}
        >
          {content.allFilterLabel} ({content.domains.length})
        </button>

        {content.domains.map((domain) => {
          const active = selectedFilter === domain.filterKey;
          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => setSelectedFilter(domain.filterKey)}
              aria-pressed={active}
              className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#6D42E5] font-semibold text-white'
                  : 'border border-white/10 bg-[#101016] text-[#B4B4C2] hover:border-white/25 hover:text-white'
              }`}
            >
              {domain.title}
            </button>
          );
        })}
      </div>

      {/* Domain Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleDomains.map((domain) => (
          <article
            key={domain.id}
            data-layer={`skill-domain-${domain.filterKey}`}
            className="card-surface flex min-w-0 flex-col rounded-xl p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded border border-[#9D7BFF]/30 bg-[#8B5CF6]/12 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C8B6FF]">
                {domain.title}
              </span>
              <span className="font-mono text-[11px] text-[#8A8A9A]">{domain.code}</span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#A1A1AE]">{domain.summary}</p>

            <ul className="mt-4 divide-y divide-white/8 border-t border-white/8">
              {domain.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <span className="min-w-0 font-medium text-[#EFEFF4]">{skill.name}</span>
                  <a
                    href={skill.href}
                    target={skill.external ? '_blank' : undefined}
                    rel={skill.external ? 'noreferrer' : undefined}
                    title={`${content.proofPrefix} ${skill.proofLabel}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded border border-white/10 bg-[#0A0A0F] px-2 py-0.5 font-mono text-[10px] text-[#C8C8D6] transition-colors hover:border-[#9D7BFF]/50 hover:text-white"
                  >
                    <span className="max-w-[165px] truncate">{skill.proofLabel}</span>
                    {skill.external ? (
                      <ArrowUpRight className="h-3 w-3 shrink-0 text-[#9D7BFF]" aria-hidden="true" />
                    ) : (
                      <Link2 className="h-3 w-3 shrink-0 text-[#9D7BFF]" aria-hidden="true" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
