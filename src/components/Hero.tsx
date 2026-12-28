import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Code2,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { DEVELOPER } from '../data/portfolio';
import { SafeImage } from './SafeImage';
import { TypewriterSubtitle } from './TypewriterSubtitle';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 subtle-grid opacity-55 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_26%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[700px] ambient-mesh"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/[0.08] px-3.5 py-1.5 text-xs font-medium text-[#BAE6FD]"
            >
              <span>{DEVELOPER.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#F8FAFC]"
            >
              Hi, I&apos;m{' '}
              <span className="animated-gradient-text">{DEVELOPER.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              <TypewriterSubtitle phrases={DEVELOPER.typewriterPhrases} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-[15px] leading-[1.78] text-[#94A3B8] md:text-base"
            >
              {DEVELOPER.heroSummary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-6 py-2.5 text-sm font-semibold text-[#060913] transition-all duration-150 hover:brightness-110 hover:shadow-[0_0_28px_-4px_rgba(56,189,248,0.55)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/[0.08]"
              >
                <Mail className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.75} />
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-5 text-sm text-[#94A3B8]"
            >
              <a
                href={DEVELOPER.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[#F1F5F9]"
              >
                <Github className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.75} />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <a
                href={DEVELOPER.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[#F1F5F9]"
              >
                <Linkedin className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.75} />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <a
                href={DEVELOPER.hackerrankUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[#F1F5F9]"
              >
                <Code2 className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.75} />
                <span>HackerRank</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative w-full max-w-[390px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[28px] bg-gradient-to-tr from-[#38BDF8]/22 via-transparent to-[#8B5CF6]/26 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B1020] p-2.5 shadow-[0_28px_85px_-20px_rgba(8,11,20,0.95)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[11px] bg-[radial-gradient(ellipse_78%_66%_at_50%_36%,rgba(56,189,248,0.2)_0%,rgba(139,92,246,0.22)_46%,#080B14_92%)]">
                  <SafeImage
                    src={DEVELOPER.profileImage}
                    alt={DEVELOPER.profileImageAlt}
                    fallbackLabel={DEVELOPER.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080B14]/88 via-[#080B14]/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                    <div>
                      <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                        {DEVELOPER.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#BAE6FD]">
                        {DEVELOPER.shortLocation}
                      </p>
                    </div>
                    <p className="font-mono text-[11px] tabular-nums text-[#CBD5E1]">
                      B.E. CSE · {DEVELOPER.graduation}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
