import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PortfolioContent } from '../content';
import { useAnimationEngine } from '../animation/AnimationContext';

interface HeroProps {
  content: PortfolioContent['hero'];
  availability: string;
}

export function Hero({ content, availability }: HeroProps) {
  const { reducedMotion } = useAnimationEngine();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handleAvatarMove(e: MouseEvent<HTMLElement>) {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 8).toFixed(2)),
      ry: Number((nx * 8).toFixed(2)),
    });
  }

  function handleAvatarLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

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
            className="font-script relative z-10 mb-1.5 ml-1 text-2xl font-bold text-[#F4F4F6] sm:text-3xl"
            style={{ transform: 'rotate(-2deg)', transformOrigin: 'left bottom' }}
          >
            {content.greeting}
          </p>

          <motion.h1
            data-layer="hero-name"
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [0, 4, 0],
                    rotate: [-0.45, 0.45, -0.45],
                  }
            }
            transition={
              reducedMotion
                ? undefined
                : {
                    duration: 5.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
            whileHover={reducedMotion ? undefined : { scale: 1.025, rotate: -0.9 }}
            className="inline-block bg-[#6D42E5] px-4 py-1.5 font-display text-5xl font-bold uppercase leading-none tracking-wide text-white shadow-[0_14px_42px_rgba(109,66,229,0.34)] sm:px-5 sm:py-2 sm:text-6xl lg:text-7xl"
          >
            {content.name}
          </motion.h1>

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

        {/* Column 2: Animated Stylized Avatar Card on Violet Backdrop */}
        <div
          className="flex justify-center md:col-span-6 lg:col-span-4 lg:pt-8"
          style={{ perspective: '900px' }}
        >
          <motion.figure
            data-layer="hero-portrait"
            onMouseMove={handleAvatarMove}
            onMouseLeave={handleAvatarLeave}
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [0, -7, 0],
                    rotateX: tilt.rx,
                    rotateY: tilt.ry,
                  }
            }
            transition={
              reducedMotion
                ? undefined
                : {
                    y: { duration: 6.4, repeat: Infinity, ease: 'easeInOut' },
                    rotateX: { type: 'spring', stiffness: 180, damping: 20 },
                    rotateY: { type: 'spring', stiffness: 180, damping: 20 },
                  }
            }
            className="relative w-full max-w-[300px] sm:max-w-[320px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/14 bg-gradient-to-b from-[#6B42E0] via-[#5933C8] to-[#3E2094] shadow-[0_24px_60px_rgba(0,0,0,0.68),0_0_48px_rgba(109,66,229,0.22)]">
              {/* Architectural coordinate grid */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(7,7,11,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,7,11,0.4) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Subtle top luminous halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-[#C8B6FF]/25 blur-3xl"
              />

              {/* Finished editorial geometric avatar */}
              <svg
                viewBox="0 0 320 400"
                className="relative h-full w-full"
                role="img"
                aria-label={content.portraitAriaLabel}
              >
                <defs>
                  <linearGradient id="avatarBody" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14141F" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#07070C" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="avatarRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F4F4F6" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#C8B6FF" stopOpacity="0.08" />
                  </linearGradient>
                </defs>

                {/* Registration corner ticks */}
                <path
                  d="M18 34 V18 H34 M286 18 H302 V34 M18 366 V382 H34 M286 382 H302 V366"
                  stroke="#FFFFFF"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  fill="none"
                />

                {/* Animated orbital rings around the avatar emblem */}
                <g className="avatar-orbit">
                  <circle
                    cx="160"
                    cy="154"
                    r="86"
                    fill="none"
                    stroke="url(#avatarRing)"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                  />
                  <circle cx="246" cy="154" r="3.5" fill="#F4F4F6" fillOpacity="0.85" />
                </g>

                <g className="avatar-orbit-reverse">
                  <circle
                    cx="160"
                    cy="154"
                    r="108"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                    strokeDasharray="2 12"
                  />
                  <circle cx="52" cy="154" r="2.5" fill="#C8B6FF" fillOpacity="0.9" />
                </g>

                {/* Minimalist silhouette shoulders & collar */}
                <path
                  d="M48 400 C54 304, 98 254, 160 254 C222 254, 266 304, 272 400 Z"
                  fill="url(#avatarBody)"
                />
                {/* Crisp white shirt V-collar & subtle tie geometry */}
                <path
                  d="M134 256 L160 302 L186 256"
                  stroke="#F4F4F6"
                  strokeOpacity="0.34"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M160 278 L154 306 L160 338 L166 306 Z"
                  fill="#9D7BFF"
                  fillOpacity="0.42"
                />

                {/* Stylized head medallion with MA monogram */}
                <circle
                  cx="160"
                  cy="154"
                  r="58"
                  fill="url(#avatarBody)"
                  stroke="#C8B6FF"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
                <text
                  x="160"
                  y="167"
                  textAnchor="middle"
                  fill="#F4F4F6"
                  fillOpacity="0.86"
                  fontFamily="Oswald, sans-serif"
                  fontSize="40"
                  fontWeight="700"
                  letterSpacing="4"
                >
                  MA
                </text>
              </svg>

              {/* Bottom status strip */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-center rounded-sm border border-white/15 bg-[#0A0A0E]/92 px-3 py-1.5 backdrop-blur-sm">
                <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#F4F4F6]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9D7BFF]" aria-hidden="true" />
                  {content.portraitStatus}
                </span>
              </div>
            </div>
          </motion.figure>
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
