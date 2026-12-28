import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Database,
  GraduationCap,
  MapPin,
  Network,
  Code2,
  Binary,
  Terminal,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CourseworkItem {
  id: string;
  title: string;
  icon: LucideIcon;
}

const ACADEMIC_HIGHLIGHTS: string[] = [
  'Current cumulative CGPA of 8.66.',
  'Active participation in technical symposiums and hackathons.',
  'Focus on software engineering, programming and problem-solving.',
];

const CORE_COURSEWORK: CourseworkItem[] = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms (DSA)',
    icon: Binary,
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming (Java)',
    icon: Code2,
  },
  {
    id: 'dbms',
    title: 'Database Management Systems (DBMS)',
    icon: Database,
  },
  {
    id: 'os',
    title: 'Operating Systems (OS)',
    icon: Cpu,
  },
  {
    id: 'cn',
    title: 'Computer Networks (CN)',
    icon: Network,
  },
  {
    id: 'cd',
    title: 'Compiler Design (CD)',
    icon: Terminal,
  },
];

export function Education() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] bg-[#0B1020] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/[0.05] via-[#38BDF8]/[0.06] to-[#8B5CF6]/[0.07] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Centered Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/[0.08] px-3.5 py-1 shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)]">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
              Academic Background
            </span>
          </div>

          <h2 className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl md:text-[44px] md:leading-[1.12]">
            Education
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#94A3B8] md:text-base">
            Strong theoretical and practical grounding in Computer Science and
            Engineering at Easwari Engineering College.
          </p>
        </motion.div>

        {/* Single Prominent Education Card */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D1324]/95 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.68)] transition-colors duration-300 hover:border-[#38BDF8]/35"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6]"
          />

          <div className="p-6 md:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] shadow-[0_0_20px_-8px_rgba(56,189,248,0.65)]">
                  <GraduationCap className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.015em] text-[#F8FAFC] md:text-2xl">
                    Easwari Engineering College, Ramapuram, Chennai
                  </h3>

                  <p className="mt-1.5 text-[15px] font-semibold text-[#38BDF8] md:text-base">
                    B.E. Computer Science and Engineering
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#94A3B8] sm:text-[13px]">
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>2024 – 2028</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      <span>Chennai, India</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/[0.08] px-2.5 py-0.5 text-[11.5px] font-medium text-[#7DD3FC]">
                      Undergraduate (In Progress)
                    </span>
                  </div>
                </div>
              </div>

              {/* Green Highlighted CGPA Badge */}
              <div className="inline-flex shrink-0 flex-col items-start rounded-xl border border-emerald-400/35 bg-emerald-400/[0.1] px-4 py-2.5 shadow-[0_0_24px_-8px_rgba(52,211,153,0.45)] sm:items-end">
                <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-emerald-300 uppercase">
                  Current Cumulative CGPA
                </span>
                <span className="font-display mt-0.5 text-2xl font-bold leading-none tabular-nums text-emerald-400">
                  8.66
                </span>
              </div>
            </div>

            {/* Expand/Collapse Toggle Button */}
            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                aria-expanded={isExpanded}
                aria-controls="academic-details-panel"
                className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-2.5 text-xs font-semibold text-[#E2E8F0] transition-all duration-200 hover:border-[#38BDF8]/75 hover:bg-[#38BDF8]/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:text-sm"
              >
                <BookOpen className="h-4 w-4 text-[#38BDF8]" />
                <span>
                  {isExpanded
                    ? 'Hide Academic Details'
                    : 'View Academic Details'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#38BDF8] transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Expandable Academic Details */}
          <AnimatePresence initial={false}>
            {isExpanded ? (
              <motion.div
                id="academic-details-panel"
                key="academic-details"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-t border-white/[0.08] bg-[#080B14]/55"
              >
                <div className="space-y-7 p-6 md:p-8">
                  {/* Academic Highlights & Activities */}
                  <div>
                    <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.09em] text-[#22D3EE] uppercase">
                      <Award className="h-4 w-4 shrink-0" />
                      <span>Academic Highlights &amp; Activities</span>
                    </h4>
                    <ul className="mt-3.5 space-y-2.5 text-sm leading-[1.68] text-[#CBD5E1]">
                      {ACADEMIC_HIGHLIGHTS.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core Relevant Coursework */}
                  <div className="border-t border-white/[0.07] pt-6">
                    <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.09em] text-[#22D3EE] uppercase">
                      <BookOpen className="h-4 w-4 shrink-0" />
                      <span>Core Relevant Coursework</span>
                    </h4>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {CORE_COURSEWORK.map((course) => {
                        const Icon = course.icon;
                        return (
                          <div
                            key={course.id}
                            className="flex items-center gap-3 rounded-xl border border-white/[0.09] bg-[#0D1324]/90 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/40 hover:shadow-[0_10px_24px_-12px_rgba(56,189,248,0.28)]"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/[0.08] text-[#38BDF8]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="text-[13px] font-medium leading-snug text-[#E2E8F0]">
                              {course.title}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.article>
      </div>
    </section>
  );
}
