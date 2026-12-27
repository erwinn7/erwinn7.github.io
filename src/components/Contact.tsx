import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin } from 'lucide-react';
import type { PortfolioContent } from '../content';

interface ContactProps {
  content: PortfolioContent['contact'];
}

export function Contact({ content }: ContactProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(content.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <footer
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 border-t border-white/8 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8"
    >
      <p className="section-index mb-6 text-center" data-layer="contact-index">
        {content.sectionIndex}
      </p>

      <div
        data-contact-card="true"
        className="card-surface mx-auto max-w-3xl rounded-2xl px-5 py-10 text-center sm:px-10 sm:py-14"
      >
        <div data-layer="contact-header">
          <p className="kicker">{content.kicker}</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            <span className="block">{content.titleLine1}</span>
            <span className="block">{content.titleLine2}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A8A8B6] sm:text-[15px]">
            {content.subtitle}
          </p>
        </div>

        {/* Email + Copy Button */}
        <div
          data-layer="contact-email"
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={`mailto:${content.email}`}
            className="break-all font-mono text-sm font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-[#9D7BFF] sm:text-base"
          >
            {content.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-md bg-[#6D42E5] px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#5B33CC]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{content.copiedLabel}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{content.copyLabel}</span>
              </>
            )}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? content.copiedLabel : ''}
          </span>
        </div>

        {/* Social & Resume Links */}
        <div
          data-layer="contact-links"
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={content.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0B0B10] px-4 py-2.5 font-mono text-xs text-[#E4E4EC] transition-colors hover:border-[#9D7BFF]/50 hover:text-white"
          >
            <Github className="h-4 w-4 text-[#9D7BFF]" aria-hidden="true" />
            <span>{content.githubLabel}</span>
          </a>

          <a
            href={content.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0B0B10] px-4 py-2.5 font-mono text-xs text-[#E4E4EC] transition-colors hover:border-[#9D7BFF]/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4 text-[#9D7BFF]" aria-hidden="true" />
            <span>{content.linkedinLabel}</span>
          </a>

          <a
            href={content.cvUrl}
            download={content.cvFilename}
            className="inline-flex items-center gap-2 rounded-lg border border-[#9D7BFF]/40 bg-[#8B5CF6]/12 px-4 py-2.5 font-mono text-xs font-semibold text-[#DDD2FF] transition-colors hover:border-[#9D7BFF] hover:bg-[#8B5CF6]/22 hover:text-white"
          >
            <Download className="h-4 w-4 text-[#9D7BFF]" aria-hidden="true" />
            <span>{content.cvLabel}</span>
          </a>
        </div>

        <p className="mt-10 border-t border-white/8 pt-6 font-mono text-[11px] text-[#8E8E9E]">
          {content.footerLine}
        </p>
      </div>
    </footer>
  );
}
