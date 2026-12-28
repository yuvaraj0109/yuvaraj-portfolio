import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { DEVELOPER, NAV_LINKS } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="no-print border-t border-white/[0.08] bg-[#05080F]">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F1F5F9]"
            >
              {DEVELOPER.name}
            </a>
            <p className="mt-1 text-xs text-[#94A3B8]">
              {DEVELOPER.title}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#94A3B8]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="transition-colors hover:text-[#38BDF8]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {DEVELOPER.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={DEVELOPER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#38BDF8]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={DEVELOPER.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#38BDF8]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${DEVELOPER.email}`}
              className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#38BDF8]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>

            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-[#CBD5E1] transition-colors hover:text-[#38BDF8]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
