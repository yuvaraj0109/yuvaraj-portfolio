import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  GitCommitHorizontal,
  Trophy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

interface AchievementCardItem {
  id: string;
  target: number;
  suffix: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
  gradientClass: string;
}

const ABOUT_SUMMARY_PARAGRAPHS = [
  "I'm a B.E. Computer Science and Engineering student at Easwari Engineering College, Ramapuram, Chennai, maintaining an 8.66 CGPA with expected graduation in 2028. Driven by strong fundamentals in software engineering and problem-solving, I enjoy turning complex ideas into dependable applications.",
  'My hands-on experience spans Java, Spring Boot, React, and relational databases such as MySQL and PostgreSQL, alongside practical work in AI integration and AWS cloud technologies.',
  'Through internships, hackathons, and continuous DSA practice, I focus on writing clean, scalable code and growing into a well-rounded Software Development Engineer.',
];

const ACHIEVEMENT_CARDS: AchievementCardItem[] = [
  {
    id: 'major-projects',
    target: 7,
    suffix: '+',
    title: 'Major Projects',
    description: 'Full-stack, AI and Blockchain Applications.',
    icon: FolderGit2,
    gradientClass: 'from-[#22D3EE] via-[#38BDF8] to-[#818CF8]',
  },
  {
    id: 'internships',
    target: 8,
    suffix: '+',
    title: 'Internships & Experience',
    description: 'Professional Experience & Technical Exposure.',
    icon: Briefcase,
    gradientClass: 'from-[#38BDF8] via-[#60A5FA] to-[#8B5CF6]',
  },
  {
    id: 'dsa-problems',
    target: 364,
    suffix: '+',
    title: 'DSA Problems Solved',
    description: 'LeetCode – Easy, Medium & Hard.',
    icon: Code2,
    href: 'https://leetcode.com/u/sekaryuvaraj/',
    gradientClass: 'from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6]',
  },
  {
    id: 'hackathons',
    target: 8,
    suffix: '+',
    title: 'Hackathons',
    description: 'Innovation, Collaboration & Problem Solving.',
    icon: Trophy,
    gradientClass: 'from-[#60A5FA] via-[#818CF8] to-[#8B5CF6]',
  },
  {
    id: 'certifications',
    target: 25,
    suffix: '+',
    title: 'Courses & Certifications',
    description: 'Technical Certifications & Continuous Learning.',
    icon: Award,
    gradientClass: 'from-[#22D3EE] via-[#38BDF8] to-[#6366F1]',
  },
  {
    id: 'github-contributions',
    target: 65,
    suffix: '+',
    title: 'GitHub Contributions',
    description: 'Coding Activity & Open Source Development.',
    icon: GitCommitHorizontal,
    gradientClass: 'from-[#38BDF8] via-[#818CF8] to-[#A78BFA]',
  },
];

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? target : 0,
  );

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    let frameId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [isInView, prefersReducedMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

interface AboutProps {
  onOpenResume: () => void;
}

export function About({ onOpenResume }: AboutProps) {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-[#0B1020] py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeading
                index="About Me"
                title="Passionate About Building Meaningful Software"
              />

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-7 space-y-4 text-[15px] leading-[1.75] text-[#94A3B8] md:text-[15.5px]"
              >
                {ABOUT_SUMMARY_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-8"
            >
              <button
                type="button"
                onClick={onOpenResume}
                className="group inline-flex items-center gap-2.5 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/70 hover:bg-[#38BDF8]/15 hover:text-white hover:shadow-[0_10px_28px_-12px_rgba(56,189,248,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <FileText className="h-4 w-4 text-[#38BDF8] transition-transform duration-200 group-hover:scale-105" />
                <span>View Full Resume</span>
              </button>
            </motion.div>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2 sm:grid-rows-3">
              {ACHIEVEMENT_CARDS.map((card, index) => {
                const Icon = card.icon;
                const cardClasses =
                  'glass-panel group relative flex h-full min-h-[158px] flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/40 hover:shadow-[0_16px_40px_-16px_rgba(56,189,248,0.32),0_0_0_1px_rgba(139,92,246,0.18)]';

                const innerContent = (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-gradient-to-br from-[#22D3EE]/12 via-[#38BDF8]/10 to-[#8B5CF6]/12 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <span
                        className={`font-display bg-gradient-to-r ${card.gradientClass} bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-[42px] md:leading-none`}
                      >
                        <AnimatedCounter
                          target={card.target}
                          suffix={card.suffix}
                        />
                      </span>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-white/[0.04] text-[#38BDF8] transition-colors duration-300 group-hover:border-[#38BDF8]/35 group-hover:bg-[#38BDF8]/10 group-hover:text-[#22D3EE]">
                        <Icon className="h-[18px] w-[18px]" />
                      </div>
                    </div>

                    <div className="relative z-10 mt-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-[15px] font-semibold text-[#F1F5F9] transition-colors duration-200 group-hover:text-white">
                          {card.title}
                        </h3>
                        {card.href && (
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
                          />
                        )}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.55] text-[#94A3B8]">
                        {card.description}
                      </p>
                    </div>
                  </>
                );

                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.5,
                      delay: 0.06 * index,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="h-full"
                  >
                    {card.href ? (
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${card.target}${card.suffix} ${card.title} — ${card.description} (opens LeetCode profile in a new tab)`}
                        className={`${cardClasses} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]`}
                      >
                        {innerContent}
                      </a>
                    ) : (
                      <div className={cardClasses}>{innerContent}</div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
