import { Briefcase, GraduationCap, Globe, Sparkles, MapPin } from 'lucide-react';
import type { PortfolioContent } from '../content';

interface AboutProps {
  content: PortfolioContent['about'];
}

export function About({ content }: AboutProps) {
  return (
    <section
      id="a-propos"
      className="mx-auto max-w-6xl scroll-mt-24 border-t border-white/8 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mb-10" data-layer="about-header">
        <p className="section-index">{content.sectionIndex}</p>
        <p className="kicker mt-4">{content.kicker}</p>
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {content.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Narrative, Benin -> Corsica path, Quote, Education, Languages, Interests */}
        <div className="min-w-0 space-y-8 lg:col-span-5">
          {/* Benin -> Corsica / France milestones */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" data-layer="about-journey">
            {content.journeyBadges.map((item) => (
              <div key={item.place} className="card-surface rounded-lg p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#9D7BFF]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.step}</span>
                </div>
                <p className="mt-1 font-heading text-base font-semibold text-white">{item.place}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A1A1AE]">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[#B6B6C4] sm:text-[15px]" data-layer="about-bio">
            {content.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <blockquote
            data-layer="about-quote"
            className="border-l-2 border-[#9D7BFF] bg-[#111117]/70 py-3 pl-4 pr-3 text-sm italic leading-relaxed text-[#E4E4EC]"
          >
            {content.quote}
          </blockquote>

          {/* Education */}
          <div id="education" className="scroll-mt-24 space-y-3" data-layer="about-education">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9D7BFF]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              {content.educationTitle}
            </h3>
            <div className="space-y-3">
              {content.education.map((edu) => (
                <div key={edu.degree} className="card-surface rounded-lg p-4">
                  <p className="font-mono text-[11px] text-[#9C9CA8]">{edu.period}</p>
                  <p className="mt-1 font-heading text-sm font-semibold text-white">{edu.degree}</p>
                  <p className="mt-0.5 text-xs text-[#B6B6C4]">
                    {edu.school} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages & Interests */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" data-layer="about-meta">
            <div className="card-surface rounded-lg p-4">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9D7BFF]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {content.languagesTitle}
              </h3>
              <ul className="mt-3 space-y-2">
                {content.languages.map((lang) => (
                  <li key={lang.name} className="text-xs">
                    <span className="font-semibold text-white">{lang.name}</span>
                    <span className="block text-[#A1A1AE]">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface rounded-lg p-4">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9D7BFF]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {content.interestsTitle}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {content.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#D4D4DE]"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right column: Experience Timeline */}
        <div className="min-w-0 lg:col-span-7">
          <h3
            data-layer="about-timeline-title"
            className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9D7BFF]"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            {content.timelineTitle}
          </h3>

          <ol className="relative space-y-4 border-l border-white/12 pl-6">
            {content.experiences.map((exp, idx) => (
              <li
                key={exp.id}
                id={exp.id}
                data-layer={`exp-card-${idx}`}
                className="card-surface relative scroll-mt-24 rounded-lg p-4 sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-5 h-2.5 w-2.5 rounded-full border-2 border-[#070709] bg-[#9D7BFF]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-heading text-base font-semibold text-white">{exp.role}</h4>
                  <span className="font-mono text-[11px] text-[#9D7BFF]">{exp.period}</span>
                </div>
                <p className="mt-1 font-mono text-xs text-[#C2C2CE]">
                  {exp.company} <span className="text-[#787886]">· {exp.location}</span>
                </p>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#A6A6B4] sm:text-[13px]">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#9D7BFF]/80" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
