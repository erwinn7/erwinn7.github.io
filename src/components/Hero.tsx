import { ArrowRight } from 'lucide-react';
import type { PortfolioContent } from '../content';

interface HeroProps {
  content: PortfolioContent['hero'];
  availability: string;
}

export function Hero({ content, availability }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pt-32"
    >
      {/* Mobile / tablet availability pill (visible when hidden in navbar < lg) */}
      <div className="mb-4 flex justify-start lg:hidden" data-layer="hero-availability">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#9D7BFF]/35 bg-[#9D7BFF]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#C8B6FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9D7BFF]" aria-hidden="true" />
          {availability}
        </span>
      </div>

      {/* Giant outlined PORTFOLIO wordmark spanning full width */}
      <div
        aria-hidden="true"
        data-layer="hero-wordmark"
        className="portfolio-wordmark pointer-events-none select-none overflow-hidden text-center text-[clamp(4.1rem,16.8vw,13.5rem)] font-bold uppercase tracking-[0.02em]"
      >
        {content.wordmark}
      </div>

      {/* Main 3-column hero composition matching the reference rhythm */}
      <div className="relative -mt-1 grid grid-cols-1 items-start gap-10 sm:-mt-4 md:grid-cols-12 md:gap-7 lg:-mt-9 lg:gap-8">
        {/* Column 1: Greeting, Name Block, Role, Hook, CTAs, Metrics */}
        <div className="min-w-0 md:col-span-6 lg:col-span-5">
          <p
            data-layer="hero-greeting"
            className="font-script -mb-2 ml-1 text-2xl font-bold text-[#F4F4F6] sm:text-3xl"
            style={{ transform: 'rotate(-2deg)', transformOrigin: 'left bottom' }}
          >
            {content.greeting}
          </p>

          <h1
            data-layer="hero-name"
            className="inline-block bg-[#6D42E5] px-4 py-1.5 font-display text-5xl font-bold uppercase leading-none tracking-wide text-white shadow-[0_12px_40px_rgba(109,66,229,0.32)] sm:px-5 sm:py-2 sm:text-6xl lg:text-7xl"
          >
            {content.name}
          </h1>

          <div className="mt-5" data-layer="hero-role">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#121218] px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#E4E4EC]">
              <span className="h-2 w-2 rounded-full bg-[#9D7BFF]" aria-hidden="true" />
              {content.role}
            </span>
          </div>

          <p
            data-layer="hero-hook"
            className="mt-5 max-w-md text-sm leading-relaxed text-[#B4B4C2] sm:text-[15px]"
          >
            {content.hookParts.map((part, idx) =>
              part.strong ? (
                <strong key={idx} className="font-semibold text-white">
                  {part.text}
                </strong>
              ) : (
                <span key={idx}>{part.text}</span>
              ),
            )}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3" data-layer="hero-ctas">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#6D42E5] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#5B33CC]"
            >
              <span>{content.primaryCta}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#projets"
              className="inline-flex items-center rounded-md border border-white/15 bg-[#121218] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#E8E8F0] transition-colors hover:border-[#9D7BFF]/50 hover:text-white"
            >
              {content.secondaryCta}
            </a>
          </div>

          {/* 3 Verifiable Metrics */}
          <dl
            data-layer="hero-metrics"
            className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-5"
          >
            {content.metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <dt className="sr-only">{metric.label}</dt>
                <dd
                  className={`font-heading text-xl font-bold tracking-tight sm:text-2xl ${
                    metric.accent ? 'text-[#9D7BFF]' : 'text-white'
                  }`}
                >
                  {metric.value}
                </dd>
                <p className="mt-0.5 text-[11px] leading-snug text-[#9C9CA8]">{metric.label}</p>
              </div>
            ))}
          </dl>
        </div>

        {/* Column 2: Portrait on Coral Red Backdrop (neutral editorial placeholder) */}
        <div className="flex justify-center md:col-span-6 lg:col-span-4 lg:pt-8">
          <figure
            data-layer="hero-portrait"
            className="relative w-full max-w-[300px] sm:max-w-[320px]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/10 bg-gradient-to-b from-[#6B42E0] to-[#4E2BB8] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              {/* Subtle architectural grid inside the coral portrait frame */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(7,7,9,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,7,9,0.35) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Stylized neutral silhouette + editorial monogram ready for reference/photo.jpg */}
              <svg
                viewBox="0 0 320 400"
                className="relative h-full w-full"
                role="img"
                aria-label={`Meldi AHISSOU — ${content.portraitPlaceholderCaption}`}
              >
                <defs>
                  <linearGradient id="portraitShade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#121218" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#070709" stopOpacity="1" />
                  </linearGradient>
                </defs>
                {/* Crisp subtle corner registration ticks */}
                <path
                  d="M18 34 V18 H34 M286 18 H302 V34 M18 366 V382 H34 M286 382 H302 V366"
                  stroke="#070709"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  fill="none"
                />
                {/* Head */}
                <circle cx="160" cy="146" r="54" fill="url(#portraitShade)" />
                {/* Shoulders / collar silhouette */}
                <path
                  d="M52 400 C56 306, 98 256, 160 256 C222 256, 264 306, 268 400 Z"
                  fill="url(#portraitShade)"
                />
                {/* Subtle geometric tie/collar accent */}
                <path
                  d="M140 258 L160 296 L180 258"
                  stroke="#F4F4F6"
                  strokeOpacity="0.22"
                  strokeWidth="2"
                  fill="none"
                />
                {/* Monogram */}
                <text
                  x="160"
                  y="156"
                  textAnchor="middle"
                  fill="#F4F4F6"
                  fillOpacity="0.2"
                  fontFamily="Oswald, sans-serif"
                  fontSize="36"
                  fontWeight="700"
                  letterSpacing="4"
                >
                  MA
                </text>
              </svg>

              {/* Top subtle placeholder badge */}
              <div className="absolute right-3 top-3 rounded-sm bg-[#0A0A0E]/75 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#D8D8E4] backdrop-blur-sm">
                {content.portraitPlaceholderCaption}
              </div>

              {/* Bottom caption strip */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-center rounded-sm border border-white/15 bg-[#0A0A0E]/92 px-3 py-1.5 backdrop-blur-sm">
                <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#F4F4F6]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9D7BFF]" aria-hidden="true" />
                  {content.portraitStatus}
                </span>
              </div>
            </div>
          </figure>
        </div>

        {/* Column 3: 3 Numbered Strengths + Stack Preview */}
        <div className="min-w-0 md:col-span-12 lg:col-span-3 lg:pt-6">
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:gap-5">
            {content.highlights.map((item) => (
              <li
                key={item.number}
                data-layer={`hero-highlight-${item.number}`}
                className="border-t border-white/10 pt-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#9D7BFF]">
                    {item.number}
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#8F8F9E]">
                    {item.tag}
                  </span>
                </div>
                <h2 className="mt-1.5 font-heading text-base font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AE]">{item.description}</p>
              </li>
            ))}
          </ol>

          <ul
            aria-label="Technologies clés"
            data-layer="hero-stack"
            className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4"
          >
            {content.stackPreview.map((tech) => (
              <li
                key={tech}
                className="rounded border border-white/10 bg-[#121218] px-2 py-0.5 font-mono text-[11px] text-[#C8C8D4]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
