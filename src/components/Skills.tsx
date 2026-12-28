import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';
import javaIcon from 'devicon/icons/java/java-original.svg';
import pythonIcon from 'devicon/icons/python/python-original.svg';
import html5Icon from 'devicon/icons/html5/html5-original.svg';
import css3Icon from 'devicon/icons/css3/css3-original.svg';
import javascriptIcon from 'devicon/icons/javascript/javascript-original.svg';
import reactIcon from 'devicon/icons/react/react-original.svg';
import tailwindIcon from 'devicon/icons/tailwindcss/tailwindcss-original.svg';
import springIcon from 'devicon/icons/spring/spring-original.svg';
import mysqlIcon from 'devicon/icons/mysql/mysql-original.svg';
import mongodbIcon from 'devicon/icons/mongodb/mongodb-original.svg';
import gitIcon from 'devicon/icons/git/git-original.svg';
import githubIcon from 'devicon/icons/github/github-original.svg';
import vscodeIcon from 'devicon/icons/vscode/vscode-original.svg';
import eclipseIcon from 'devicon/icons/eclipse/eclipse-original.svg';

type SkillFilter =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Tools';

type SkillCategory = Exclude<SkillFilter, 'All'>;

interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: ReactNode;
  iconContainerClass?: string;
}

const FILTER_OPTIONS: SkillFilter[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'Database',
  'Tools',
];

function DeviconImg({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-6 w-6 object-contain ${className}`}
    />
  );
}

function ThymeleafIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        fill="#005F0F"
        stroke="#4ADE80"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M17 7C12.2 7 8.4 9.7 7.1 14.3c-.1.6-.2 1.2-.2 1.8.6 0 1.2-.1 1.8-.2C13.3 14.6 16 10.8 16.9 7Z"
        fill="#4ADE80"
      />
      <path
        d="M7.2 16.8c2-2.2 4.4-4.5 7.4-6.9"
        stroke="#052E16"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SKILLS: SkillItem[] = [
  // Programming
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    icon: <DeviconImg src={javaIcon} alt="Java" />,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    icon: <DeviconImg src={pythonIcon} alt="Python" />,
  },

  // Frontend
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    icon: <DeviconImg src={html5Icon} alt="HTML5" />,
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    icon: <DeviconImg src={css3Icon} alt="CSS3" />,
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    icon: <DeviconImg src={javascriptIcon} alt="JavaScript" className="rounded-[4px]" />,
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    icon: <DeviconImg src={reactIcon} alt="React.js" />,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    icon: <DeviconImg src={tailwindIcon} alt="Tailwind CSS" />,
  },

  // Backend
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    category: 'Backend',
    icon: <DeviconImg src={springIcon} alt="Spring Boot" />,
  },
  {
    id: 'thymeleaf',
    name: 'Thymeleaf',
    category: 'Backend',
    icon: <ThymeleafIcon />,
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'Backend',
    icon: <ArrowLeftRight className="h-5 w-5 text-[#38BDF8]" strokeWidth={1.9} />,
    iconContainerClass: 'border-[#38BDF8]/25 bg-[#38BDF8]/[0.08]',
  },

  // Database
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    icon: (
      <DeviconImg
        src={mysqlIcon}
        alt="MySQL"
        className="brightness-125 contrast-110"
      />
    ),
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    icon: <DeviconImg src={mongodbIcon} alt="MongoDB" />,
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    icon: <DeviconImg src={gitIcon} alt="Git" />,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    icon: (
      <DeviconImg
        src={githubIcon}
        alt="GitHub"
        className="brightness-0 invert opacity-95"
      />
    ),
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    icon: <DeviconImg src={vscodeIcon} alt="VS Code" />,
  },
  {
    id: 'eclipse',
    name: 'Eclipse',
    category: 'Tools',
    icon: (
      <DeviconImg
        src={eclipseIcon}
        alt="Eclipse"
        className="drop-shadow-[0_0_8px_rgba(167,139,250,0.3)]"
      />
    ),
    iconContainerClass: 'border-white/[0.14] bg-white/[0.08]',
  },
  {
    id: 'sts',
    name: 'Spring Tool Suite (STS)',
    category: 'Tools',
    icon: <DeviconImg src={springIcon} alt="Spring Tool Suite (STS)" />,
    iconContainerClass: 'border-[#6DB33F]/30 bg-[#6DB33F]/[0.1]',
  },
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');

  const filteredSkills =
    activeFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] bg-[#080B14] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/[0.06] via-[#38BDF8]/[0.07] to-[#8B5CF6]/[0.07] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/[0.08] px-3.5 py-1 shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)]">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
              Core Competencies
            </span>
          </div>

          <h2 className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl md:text-[44px] md:leading-[1.12]">
            Technical Skills
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#94A3B8] md:text-base">
            My technical toolkit for building scalable applications and
            intelligent software solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:text-sm ${
                  isActive
                    ? 'text-[#060913]'
                    : 'border border-white/[0.09] bg-[#0D1324]/80 text-[#94A3B8] hover:border-[#38BDF8]/35 hover:text-[#F1F5F9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillFilterPill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] shadow-[0_0_22px_-6px_rgba(56,189,248,0.65)]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          layout
          className="mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 8 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-white/[0.09] bg-[#0D1324]/90 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38BDF8]/45 hover:bg-[#10182E] hover:shadow-[0_14px_34px_-14px_rgba(56,189,248,0.34),0_0_0_1px_rgba(56,189,248,0.14)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 h-20 w-20 rounded-full bg-gradient-to-br from-[#22D3EE]/15 via-[#38BDF8]/10 to-[#8B5CF6]/15 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div
                  className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105 ${
                    skill.iconContainerClass ??
                    'border-white/[0.09] bg-white/[0.04] group-hover:border-[#38BDF8]/30'
                  }`}
                >
                  {skill.icon}
                </div>

                <div className="relative z-10 min-w-0 flex-1">
                  <h3 className="font-display truncate text-[15px] font-bold leading-snug text-[#F1F5F9] transition-colors duration-200 group-hover:text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#94A3B8] transition-colors duration-200 group-hover:text-[#38BDF8]/85">
                    {skill.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
