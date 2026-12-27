import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Locale, PortfolioContent } from '../content';

interface NavbarProps {
  content: PortfolioContent['nav'];
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
}

export function Navbar({ content, locale, onToggleLocale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#6D42E5] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {content.skipToContent}
      </a>

      <nav
        aria-label="Navigation principale"
        data-layer="nav"
        className="mx-auto flex max-w-4xl items-center justify-between gap-2 rounded-full border border-white/10 bg-[#0D0D12]/85 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-4"
      >
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#6D42E5] font-mono text-[11px] font-bold text-white">
            MA
          </span>
          <span className="font-heading text-xs font-bold tracking-wider text-white sm:text-sm">
            {content.brand}
          </span>
        </a>

        <ul className="hidden items-center gap-5 md:flex">
          {content.links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="text-xs font-medium text-[#B8B8C4] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full border border-[#9D7BFF]/35 bg-[#9D7BFF]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#C8B6FF] transition-colors hover:border-[#9D7BFF]/60 hover:text-white lg:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#9D7BFF]" aria-hidden="true" />
            <span>{content.availability}</span>
          </a>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => onToggleLocale('fr')}
              aria-pressed={locale === 'fr'}
              className={`rounded-full px-2 py-0.5 transition-colors ${
                locale === 'fr'
                  ? 'bg-[#6D42E5] font-semibold text-white'
                  : 'text-[#A1A1AE] hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onToggleLocale('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-full px-2 py-0.5 transition-colors ${
                locale === 'en'
                  ? 'bg-[#6D42E5] font-semibold text-white'
                  : 'text-[#A1A1AE] hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? content.closeMenuLabel : content.menuLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#D4D4DD] transition-colors hover:border-white/25 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="mx-auto mt-2 max-w-4xl rounded-2xl border border-white/10 bg-[#0E0E14]/95 p-4 shadow-2xl backdrop-blur-md md:hidden"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#9D7BFF]/35 bg-[#9D7BFF]/10 px-3 py-1 font-mono text-[11px] text-[#C8B6FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9D7BFF]" aria-hidden="true" />
            <span>{content.availability}</span>
          </div>
          <ul className="flex flex-col gap-1">
            {content.links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[#E4E4EC] transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
