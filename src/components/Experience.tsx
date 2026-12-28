import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Blocks,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
  LayoutGrid,
  Leaf,
  LineChart,
  List,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type ExperienceCategory =
  | 'All Experiences'
  | 'Software Development'
  | 'Data Analytics'
  | 'Blockchain'
  | 'Sustainability';

type SpecificCategory = Exclude<ExperienceCategory, 'All Experiences'>;

type ViewMode = 'interactive' | 'overview';

interface VerifiedExperience {
  id: string;
  number: string;
  organization: string;
  organizationNote?: string;
  role: string;
  typeBadge: 'Internship' | 'Program';
  category: SpecificCategory;
  duration: string;
  status: string;
  shortDescription: string;
  projectTitle?: string;
  description: string;
  contributions: string[];
  highlights?: string[];
  technologies?: string[];
  teamMembers?: string[];
  repoUrl?: string;
  repoLabel?: string;
  repoNote?: string;
}

const FILTER_OPTIONS: ExperienceCategory[] = [
  'All Experiences',
  'Software Development',
  'Data Analytics',
  'Blockchain',
  'Sustainability',
];

const CATEGORY_ICON_MAP: Record<SpecificCategory, LucideIcon> = {
  'Software Development': Code2,
  'Data Analytics': LineChart,
  Blockchain: Blocks,
  Sustainability: Leaf,
};

const VERIFIED_EXPERIENCES: VerifiedExperience[] = [
  {
    id: 'exp-zidio',
    number: '01',
    organization: 'Zidio Development',
    role: 'Web Development Internship',
    typeBadge: 'Internship',
    category: 'Data Analytics',
    duration: 'August 2025 – September 2025',
    status: 'Completed',
    shortDescription:
      'Completed web development internship centered on the Excel Analysis Project.',
    description:
      'Completed a Web Development internship at Zidio Development focused on the Excel Analysis Project.',
    contributions: [
      'Worked on the Excel Analysis Project during the internship period.',
      'Documented web development and Excel data analysis work referenced in the collaborative repository.',
    ],
    technologies: ['Web Development', 'Excel Data Analysis'],
    repoUrl: 'https://github.com/Vigneshwaran2502/Excelanalysis.git',
    repoLabel: 'GitHub Reference',
    repoNote:
      'Hosted on a collaborative repository (Vigneshwaran2502/Excelanalysis). Linked strictly as a reference for internship work without claiming sole ownership.',
  },
  {
    id: 'exp-dlk',
    number: '02',
    organization: 'DLK Software Solutions',
    organizationNote: 'Listed as DLK Technologies on resume',
    role: 'Java Full Stack Internship',
    typeBadge: 'Internship',
    category: 'Blockchain',
    duration: 'December 2025 – March 2026',
    status: 'Completed',
    shortDescription:
      'Blockchain-Based Product Authentication and Supply Chain Traceability Using QR Code.',
    description:
      'Completed a Java Full Stack internship at DLK Software Solutions focused on Blockchain-Based Product Authentication and Supply Chain Traceability Using QR Code.',
    contributions: [
      'Developed a full-stack web application using Spring Boot, Thymeleaf, and MySQL for secure product authentication, QR-based verification, and supply chain traceability.',
      'Implemented role-based modules and blockchain-backed transaction logging to track product ownership transfers and maintain transparent audit trails.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Thymeleaf',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'QR Code',
      'Blockchain concepts',
    ],
  },
  {
    id: 'exp-navodita',
    number: '03',
    organization: 'Navodita Infotech',
    role: 'Full Stack Development Internship',
    typeBadge: 'Internship',
    category: 'Software Development',
    duration: 'December 2025 – January 2026',
    status: 'Completed',
    shortDescription:
      'Job Board Application built using Java and Spring Boot.',
    description:
      'Completed a Full Stack Development internship at Navodita Infotech focused on building a Job Board Application using Java and Spring Boot.',
    contributions: [
      'Developed a full-stack job board application using Java, Spring Boot, Thymeleaf, MySQL, and Bootstrap.',
      'Implemented role-based authentication and authorization for employers and job seekers, supporting job posting, job search, and application management.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Thymeleaf',
      'MySQL',
      'Bootstrap',
    ],
    repoUrl:
      'https://github.com/yuvaraj0109/JobBoardApplicationn/tree/main/JobBoardApplicationn',
    repoLabel: 'Project Repository',
  },
  {
    id: 'exp-1m1b',
    number: '04',
    organization: '1M1B Green Skills Academy',
    role: 'Green Skills Intern',
    typeBadge: 'Internship',
    category: 'Sustainability',
    duration: 'February 2026 – March 2026',
    status: 'Completed',
    projectTitle: 'Low Carbon Case Study Dashboard',
    shortDescription:
      'Collaborated on developing a Low Carbon Case Study Dashboard analyzing carbon emission reduction strategies using Excel and Tableau.',
    description:
      'Collaborated on developing a data-driven dashboard to analyze and visualize carbon emission reduction strategies through real-world sustainability case studies.',
    contributions: [
      'Collected environmental and carbon emission datasets from publicly available sources.',
      'Used Microsoft Excel for data cleaning, preprocessing and organizing datasets.',
      'Analyzed carbon emissions, energy consumption and sustainability data.',
      'Developed interactive Tableau dashboards to visualize environmental data.',
      'Created comparative visualizations covering renewable energy, sustainable transportation and energy-efficient buildings.',
      'Presented emission trends using charts, maps and case study comparisons.',
    ],
    highlights: [
      'Interactive carbon emission visualizations.',
      'US emissions map visualization.',
      'Case study comparison dashboard.',
      'Carbon reduction analysis.',
      'Renewable energy and sustainable transportation insights.',
      'Energy-efficient building analysis.',
    ],
    technologies: [
      'Tableau',
      'Microsoft Excel',
      'Data Analysis',
      'Data Cleaning',
      'Data Visualization',
    ],
    teamMembers: ['Yuvaraj G', 'Vishal M', 'Yuvaraj R'],
  },
];

export function Experience() {
  const [activeCategory, setActiveCategory] =
    useState<ExperienceCategory>('All Experiences');
  const [viewMode, setViewMode] = useState<ViewMode>('interactive');
  const [selectedId, setSelectedId] = useState<string>(
    VERIFIED_EXPERIENCES[0].id,
  );

  const filteredExperiences = useMemo(
    () =>
      activeCategory === 'All Experiences'
        ? VERIFIED_EXPERIENCES
        : VERIFIED_EXPERIENCES.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const selectedIndex = useMemo(() => {
    const idx = filteredExperiences.findIndex((item) => item.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filteredExperiences, selectedId]);

  const activeExperience =
    filteredExperiences[selectedIndex] ?? filteredExperiences[0];

  const handleCategoryChange = (category: ExperienceCategory) => {
    setActiveCategory(category);
    const nextList =
      category === 'All Experiences'
        ? VERIFIED_EXPERIENCES
        : VERIFIED_EXPERIENCES.filter((item) => item.category === category);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handlePrev = () => {
    if (selectedIndex > 0) {
      setSelectedId(filteredExperiences[selectedIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (selectedIndex < filteredExperiences.length - 1) {
      setSelectedId(filteredExperiences[selectedIndex + 1].id);
    }
  };

  const handleInspectFromOverview = (id: string) => {
    setSelectedId(id);
    setViewMode('interactive');
  };

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] bg-[#080B14] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/[0.05] via-[#38BDF8]/[0.06] to-[#8B5CF6]/[0.07] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/[0.08] px-3.5 py-1 shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)]">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
              Career Journey
            </span>
          </div>

          <h2 className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl md:text-[44px] md:leading-[1.12]">
            Experience &amp; Internships
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#94A3B8] md:text-base">
            Building practical experience through software development projects,
            technical training, data analysis and collaborative learning.
          </p>
        </motion.div>

        {/* Controls: Category Filters + View Mode Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center justify-between gap-4 lg:flex-row"
        >
          <div
            role="tablist"
            aria-label="Filter experiences by category"
            className="flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:text-[13px] ${
                    isActive
                      ? 'text-[#060913]'
                      : 'border border-white/[0.09] bg-[#0D1324]/80 text-[#94A3B8] hover:border-[#38BDF8]/35 hover:text-[#F1F5F9]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeExperienceFilterPill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] shadow-[0_0_22px_-6px_rgba(56,189,248,0.6)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive vs Overview Toggle */}
          <div
            role="group"
            aria-label="Choose experience layout view"
            className="inline-flex shrink-0 items-center rounded-lg border border-white/[0.1] bg-[#0D1324]/90 p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              aria-pressed={viewMode === 'interactive'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                viewMode === 'interactive'
                  ? 'bg-[#38BDF8]/15 text-[#38BDF8] shadow-[inset_0_0_0_1px_rgba(56,189,248,0.35)]'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Detailed View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('overview')}
              aria-pressed={viewMode === 'overview'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                viewMode === 'overview'
                  ? 'bg-[#38BDF8]/15 text-[#38BDF8] shadow-[inset_0_0_0_1px_rgba(56,189,248,0.35)]'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Overview</span>
            </button>
          </div>
        </motion.div>

        {/* Main View Area */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {viewMode === 'interactive' ? (
              <motion.div
                key="interactive-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
              >
                {/* LEFT PANEL – EXPERIENCE LIST */}
                <div
                  className="flex flex-col gap-3 lg:col-span-5"
                  aria-label="Verified experiences list"
                >
                  {filteredExperiences.map((item) => {
                    const isSelected = activeExperience?.id === item.id;
                    const CategoryIcon = CATEGORY_ICON_MAP[item.category];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        aria-current={isSelected ? 'true' : undefined}
                        className={`group relative flex w-full flex-col overflow-hidden rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                          isSelected
                            ? 'border-[#38BDF8]/55 bg-[#0F172C] shadow-[0_14px_34px_-16px_rgba(56,189,248,0.38),0_0_0_1px_rgba(139,92,246,0.18)]'
                            : 'border-white/[0.08] bg-[#0D1324]/75 hover:-translate-y-0.5 hover:border-[#38BDF8]/30 hover:bg-[#0F172C]/80'
                        }`}
                      >
                        {/* Active Selection Indicator */}
                        <span
                          aria-hidden="true"
                          className={`absolute top-0 bottom-0 left-0 w-[3px] transition-opacity duration-200 ${
                            isSelected
                              ? 'bg-gradient-to-b from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] opacity-100'
                              : 'bg-[#38BDF8]/40 opacity-0 group-hover:opacity-60'
                          }`}
                        />

                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`font-mono text-[10.5px] font-semibold tracking-[0.06em] ${
                                  isSelected
                                    ? 'text-[#38BDF8]'
                                    : 'text-[#64748B]'
                                }`}
                              >
                                {item.number}
                              </span>
                              <span className="rounded-md border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2 py-0.5 text-[10.5px] font-medium text-[#C4B5FD]">
                                {item.typeBadge}
                              </span>
                            </div>

                            <h3
                              className={`font-display mt-2 text-[15.5px] font-bold leading-snug transition-colors ${
                                isSelected
                                  ? 'text-white'
                                  : 'text-[#E2E8F0] group-hover:text-white'
                              }`}
                            >
                              {item.organization}
                            </h3>

                            <p className="mt-0.5 text-xs font-medium text-[#38BDF8]/90">
                              {item.role}
                            </p>
                          </div>

                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isSelected
                                ? 'border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#22D3EE]'
                                : 'border-white/[0.08] bg-white/[0.03] text-[#94A3B8] group-hover:text-[#38BDF8]'
                            }`}
                          >
                            <CategoryIcon className="h-4 w-4" />
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5 text-[11.5px]">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[#94A3B8]">
                            <Calendar className="h-3 w-3 text-[#64748B]" />
                            {item.duration}
                          </span>
                          <span className="text-[#94A3B8]">{item.category}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* RIGHT PANEL – EXPERIENCE DETAILS */}
                <div className="flex flex-col lg:col-span-7">
                  <div className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D1324]/95 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] md:p-8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6]"
                    />

                    <AnimatePresence mode="wait">
                      {activeExperience ? (
                        <motion.div
                          key={activeExperience.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex-1"
                        >
                          {/* Header Metadata */}
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                                {activeExperience.category}
                              </span>
                              <span className="rounded-md border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#C4B5FD]">
                                {activeExperience.status}
                              </span>
                            </div>

                            <span className="font-mono text-xs tabular-nums text-[#64748B]">
                              {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                              {String(filteredExperiences.length).padStart(
                                2,
                                '0',
                              )}
                            </span>
                          </div>

                          {/* 1. Organization Name */}
                          <h3 className="font-display mt-5 text-2xl font-bold tracking-[-0.02em] text-[#F8FAFC] md:text-[28px] md:leading-[1.2]">
                            {activeExperience.organization}
                          </h3>
                          {activeExperience.organizationNote ? (
                            <p className="mt-1 text-xs text-[#64748B]">
                              {activeExperience.organizationNote}
                            </p>
                          ) : null}

                          {/* 2. Role Title & 3. Duration */}
                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                            <span className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8]">
                              <Briefcase className="h-4 w-4" />
                              <span>{activeExperience.role}</span>
                            </span>
                            <span
                              aria-hidden="true"
                              className="hidden text-white/20 sm:inline"
                            >
                              ·
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                              <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                              <span>{activeExperience.duration}</span>
                            </span>
                          </div>

                          {/* 4. Work Description */}
                          <div className="mt-6 border-t border-white/[0.08] pt-5">
                            {activeExperience.projectTitle ? (
                              <div className="mb-3 rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/[0.06] px-3.5 py-2.5">
                                <p className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#38BDF8] uppercase">
                                  Project
                                </p>
                                <p className="font-display mt-0.5 text-[15px] font-semibold text-[#F8FAFC]">
                                  {activeExperience.projectTitle}
                                </p>
                              </div>
                            ) : null}
                            <p className="text-[14.5px] leading-[1.75] text-[#CBD5E1]">
                              {activeExperience.description}
                            </p>
                          </div>

                          {/* 5. Key Contributions & Activities */}
                          <div className="mt-6">
                            <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#22D3EE] uppercase">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                              <span>Key Contributions &amp; Activities</span>
                            </h4>
                            <ul className="mt-3 space-y-2.5 text-sm leading-[1.68] text-[#CBD5E1]">
                              {activeExperience.contributions.map((point) => (
                                <li
                                  key={point}
                                  className="flex items-start gap-2.5"
                                >
                                  <CheckCircle2
                                    aria-hidden="true"
                                    className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-400"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Optional Project Highlights */}
                          {activeExperience.highlights &&
                          activeExperience.highlights.length > 0 ? (
                            <div className="mt-6">
                              <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#22D3EE] uppercase">
                                <Sparkles className="h-4 w-4 shrink-0" />
                                <span>Project Highlights</span>
                              </h4>
                              <ul className="mt-3 grid grid-cols-1 gap-2 text-[13.5px] leading-[1.6] text-[#CBD5E1] sm:grid-cols-2">
                                {activeExperience.highlights.map((highlight) => (
                                  <li
                                    key={highlight}
                                    className="flex items-start gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                                    />
                                    <span>{highlight}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}

                          {/* 6. Technology Stack / Tools (where applicable) */}
                          {activeExperience.technologies &&
                          activeExperience.technologies.length > 0 ? (
                            <div className="mt-6">
                              <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#22D3EE] uppercase">
                                <Wrench className="h-4 w-4 shrink-0" />
                                <span>Technology Stack / Tools</span>
                              </h4>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {activeExperience.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[#E2E8F0]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ) : null}

                          {/* Optional Team Collaboration */}
                          {activeExperience.teamMembers &&
                          activeExperience.teamMembers.length > 0 ? (
                            <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#080B14]/65 p-4">
                              <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#22D3EE] uppercase">
                                <Users className="h-4 w-4 shrink-0" />
                                <span>Team Collaboration</span>
                              </h4>
                              <p className="mt-1.5 text-xs leading-[1.6] text-[#94A3B8]">
                                Collaborative team project completed with:
                              </p>
                              <div className="mt-2.5 flex flex-wrap gap-2">
                                {activeExperience.teamMembers.map((member) => (
                                  <span
                                    key={member}
                                    className="rounded-md border border-emerald-400/25 bg-emerald-400/[0.08] px-2.5 py-1 text-xs font-medium text-[#E2E8F0]"
                                  >
                                    {member}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ) : null}

                          {/* 7. Project or Repository Link (only if actual link exists) */}
                          {activeExperience.repoUrl ? (
                            <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#080B14]/70 p-4">
                              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[#F1F5F9]">
                                    {activeExperience.repoLabel ??
                                      'Project Repository'}
                                  </p>
                                  {activeExperience.repoNote ? (
                                    <p className="mt-1 text-xs leading-[1.55] text-[#94A3B8]">
                                      {activeExperience.repoNote}
                                    </p>
                                  ) : null}
                                </div>
                                <a
                                  href={activeExperience.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/75 hover:bg-[#38BDF8]/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                                >
                                  <Github className="h-3.5 w-3.5 text-[#38BDF8]" />
                                  <span>
                                    {activeExperience.repoLabel ?? 'GitHub'}
                                  </span>
                                  <ExternalLink className="h-3 w-3 opacity-80" />
                                </a>
                              </div>
                            </div>
                          ) : null}
                        </motion.div>
                      ) : null}
                    </AnimatePresence>

                    {/* Previous & Next Navigation Controls */}
                    <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        disabled={selectedIndex <= 0}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#E2E8F0] transition-all hover:border-[#38BDF8]/55 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>Previous</span>
                      </button>

                      <div className="hidden items-center gap-1.5 sm:flex">
                        {filteredExperiences.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            aria-label={`Select ${item.organization}`}
                            className={`h-1.5 rounded-full transition-all duration-200 ${
                              idx === selectedIndex
                                ? 'w-6 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6]'
                                : 'w-1.5 bg-white/20 hover:bg-white/40'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={
                          selectedIndex >= filteredExperiences.length - 1
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-2 text-xs font-semibold text-[#E2E8F0] transition-all hover:border-[#38BDF8]/75 hover:bg-[#38BDF8]/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#38BDF8]/35 disabled:hover:bg-[#38BDF8]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* OVERVIEW MODE – COMPACT TIMELINE / CARD GRID */
              <motion.div
                key="overview-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-6 md:pl-0"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-[#22D3EE] via-[#38BDF8]/60 to-[#8B5CF6]/30 md:hidden"
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {filteredExperiences.map((item, idx) => {
                    const CategoryIcon = CATEGORY_ICON_MAP[item.category];
                    return (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: idx * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group relative"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-6 -left-[22px] h-3 w-3 rounded-full border-2 border-[#38BDF8] bg-[#080B14] transition-transform duration-200 group-hover:scale-125 md:hidden"
                        />

                        <button
                          type="button"
                          onClick={() => handleInspectFromOverview(item.id)}
                          className="flex h-full w-full flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0D1324]/90 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/45 hover:shadow-[0_14px_34px_-16px_rgba(56,189,248,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-[11px] font-semibold text-[#38BDF8]">
                                  {item.number}
                                </span>
                                <span className="rounded-md border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2 py-0.5 text-[10.5px] font-medium text-[#C4B5FD]">
                                  {item.typeBadge}
                                </span>
                                <span className="text-[11px] text-[#94A3B8]">
                                  {item.category}
                                </span>
                              </div>
                              <CategoryIcon className="h-4 w-4 shrink-0 text-[#38BDF8]/80" />
                            </div>

                            <h3 className="font-display mt-3 text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-white">
                              {item.organization}
                            </h3>
                            <p className="mt-0.5 text-xs font-medium text-[#38BDF8]">
                              {item.role}
                            </p>

                            <p className="mt-3 text-[13.5px] leading-[1.65] text-[#94A3B8]">
                              {item.shortDescription}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3 text-xs">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[#94A3B8]">
                              <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                              {item.duration}
                            </span>
                            <span className="font-medium text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5">
                              View Details →
                            </span>
                          </div>
                        </button>
                      </motion.article>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
