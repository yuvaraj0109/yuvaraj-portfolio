import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Blocks,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  ExternalLink,
  Github,
  KeyRound,
  Layers,
  Lock,
  Mail,
  Network,
  Wrench,
  X,
} from 'lucide-react';
import javaIcon from 'devicon/icons/java/java-original.svg';
import springIcon from 'devicon/icons/spring/spring-original.svg';
import mysqlIcon from 'devicon/icons/mysql/mysql-original.svg';
import html5Icon from 'devicon/icons/html5/html5-original.svg';
import css3Icon from 'devicon/icons/css3/css3-original.svg';
import javascriptIcon from 'devicon/icons/javascript/javascript-original.svg';
import reactIcon from 'devicon/icons/react/react-original.svg';
import viteIcon from 'devicon/icons/vite/vite-original.svg';
import tailwindIcon from 'devicon/icons/tailwindcss/tailwindcss-original.svg';
import shadcnIcon from 'devicon/icons/shadcn/shadcn-original.svg';
import nodejsIcon from 'devicon/icons/nodejs/nodejs-original.svg';
import expressIcon from 'devicon/icons/express/express-original.svg';
import mongodbIcon from 'devicon/icons/mongodb/mongodb-original.svg';
import mongooseIcon from 'devicon/icons/mongoose/mongoose-original.svg';
import axiosIcon from 'devicon/icons/axios/axios-plain.svg';
import type { ProjectRecord } from '../data/portfolio';
import { SafeImage } from './SafeImage';

type ProjectCategoryFilter =
  | 'All Projects'
  | 'Full Stack'
  | 'Cloud & Security'
  | 'Blockchain';

type ProjectCategory = Exclude<ProjectCategoryFilter, 'All Projects'>;

interface ShowcaseProject {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  image: string;
  imageAlt: string;
  shortDescription: string;
  problemStatement: string;
  engineeredSolution: string;
  keyFeatures: string[];
  architecture: string;
  cardTechnologies: string[];
  technologies: string[];
  githubUrl: string | null;
}

const FILTER_TABS: ProjectCategoryFilter[] = [
  'All Projects',
  'Full Stack',
  'Cloud & Security',
  'Blockchain',
];

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'job-board-application',
    number: '01',
    title: 'Job Board Application',
    category: 'Full Stack',
    image: '/src/assets/images/proj_job_board_1798182477487.jpg',
    imageAlt: 'Conceptual cover illustration for Job Board Application',
    shortDescription:
      'A full-stack job board application developed using Java and Spring Boot with a MySQL database and a responsive frontend.',
    problemStatement:
      'Managing job listings and connecting frontend workflows with structured storage requires a reliable full-stack web application.',
    engineeredSolution:
      'Developed a full-stack job board application built with Java and Spring Boot on the backend, MySQL for relational database storage, and a responsive HTML5, CSS3, and JavaScript frontend.',
    keyFeatures: [
      'Java and Spring Boot backend.',
      'MySQL relational database integration.',
      'Responsive frontend built with HTML5, CSS3, and JavaScript.',
    ],
    architecture:
      'Three-tier web architecture pairing a responsive HTML5, CSS3, and JavaScript frontend with a Java and Spring Boot backend connected to a MySQL database.',
    cardTechnologies: ['Java', 'Spring Boot', 'MySQL', 'HTML5', 'JavaScript'],
    technologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
    ],
    githubUrl:
      'https://github.com/yuvaraj0109/JobBoardApplicationn/tree/main/JobBoardApplicationn',
  },
  {
    id: 'digital-healthcare-platform',
    number: '02',
    title: 'Digital Healthcare Platform',
    category: 'Full Stack',
    image: '/src/assets/images/proj_digital_healthcare_cover_1798191291214.jpg',
    imageAlt: 'Conceptual 3D artwork representing Digital Healthcare Platform',
    shortDescription:
      'An integrated diagnostic healthcare platform for browsing tests, booking appointments, making mock payments, tracking samples, and downloading lab reports.',
    problemStatement:
      'Patients, diagnostic staff, and administrators need a single integrated platform to discover diagnostic tests, coordinate appointment slots, follow sample progress, and access laboratory reports.',
    engineeredSolution:
      'Built an integrated full-stack diagnostic healthcare platform with JWT-based role authentication for Patients, Staff, and Admins, diagnostic test catalog browsing, appointment booking, mock payments, five-step patient journey tracking, PDF report upload/download, and Admin/Staff dashboards.',
    keyFeatures: [
      'JWT-based role authentication (Patient, Staff, Admin).',
      'Diagnostic test catalog.',
      'Appointment and time-slot booking.',
      'Mock payment.',
      'Five-step patient journey tracking.',
      'PDF report upload and download.',
      'Admin and Staff dashboards.',
    ],
    architecture:
      'React.js and Vite frontend styled with Tailwind CSS and Shadcn/UI, communicating via Axios and React Query with a Node.js and Express.js backend secured by JWT authentication and persisted in MongoDB Atlas through Mongoose.',
    cardTechnologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'JWT',
    ],
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Shadcn/UI',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'JWT',
      'Axios',
      'React Query',
    ],
    githubUrl: 'https://github.com/yuvaraj0109/digital-healthcare-system',
  },
  {
    id: 'trust-evaluation-cloud-aes',
    number: '03',
    title:
      'Trust Evaluation Model in Cloud Computing Using AES Algorithm and SMTP Mail',
    category: 'Cloud & Security',
    image: '/src/assets/images/proj_cloud_aes_cover_1798191292768.jpg',
    imageAlt:
      'Conceptual 3D artwork representing cloud computing security and AES encryption',
    shortDescription:
      'A cloud-computing security project focused on trust evaluation, AES-based encryption, and SMTP email integration.',
    problemStatement:
      'Cloud computing workflows require structured trust evaluation, AES-based encryption, and email integration to support secure operations.',
    engineeredSolution:
      'Developed a cloud-computing security web application using Java and Spring Boot combining trust evaluation, AES-based encryption, SMTP email integration, and MySQL database storage.',
    keyFeatures: [
      'Trust evaluation model in cloud computing.',
      'AES-based encryption.',
      'SMTP email integration.',
      'Java and Spring Boot backend with MySQL storage.',
    ],
    architecture:
      'HTML5, CSS3, and JavaScript web interface communicating with a Java and Spring Boot backend incorporating AES encryption and SMTP mail integration, backed by a MySQL database.',
    cardTechnologies: ['Java', 'Spring Boot', 'MySQL', 'AES', 'SMTP'],
    technologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'AES',
      'SMTP',
    ],
    githubUrl: 'https://github.com/yuvaraj0109/Trust-Evaluation-Model',
  },
  {
    id: 'digital-hospital-management-system',
    number: '04',
    title: 'Digital Hospital Management System',
    category: 'Full Stack',
    image: '/src/assets/images/proj_hospital_mgmt_cover_1798191293142.jpg',
    imageAlt:
      'Conceptual 3D artwork representing Digital Hospital Management System',
    shortDescription:
      'A web-based hospital management application developed to support digital hospital operations.',
    problemStatement:
      'Supporting digital hospital operations requires an organized web-based application backed by structured relational storage.',
    engineeredSolution:
      'Created a web-based hospital management application built with Java and Spring Boot, connected to a MySQL database and presented through an HTML5, CSS3, and JavaScript interface.',
    keyFeatures: [
      'Web-based application supporting digital hospital operations.',
      'Java and Spring Boot backend.',
      'MySQL relational database storage.',
    ],
    architecture:
      'Layered web application consisting of an HTML5, CSS3, and JavaScript frontend, a Java and Spring Boot backend, and a MySQL database.',
    cardTechnologies: ['Java', 'Spring Boot', 'MySQL', 'HTML5', 'JavaScript'],
    technologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
    ],
    githubUrl: 'https://github.com/yuvaraj0109/Digital-Hospital-Management',
  },
  {
    id: 'blockchain-product-authentication',
    number: '05',
    title:
      'Blockchain-Based Product Authentication and Supply Chain Traceability Using QR Code',
    category: 'Blockchain',
    image: '/src/assets/images/proj_blockchain_qr_1798182474483.jpg',
    imageAlt:
      'Conceptual cover illustration for QR code blockchain supply chain traceability',
    shortDescription:
      'A QR code-based system helping customers verify product authenticity and track movement from manufacturer to distributor, retailer, and customer.',
    problemStatement:
      'Customers need a dependable way to verify product authenticity and trace how a product moves across the supply chain from manufacturer through distributor and retailer to the end customer.',
    engineeredSolution:
      'Built a QR code-based product authentication and traceability system incorporating Manufacturer, Distributor, Retailer, and Customer roles alongside blockchain concepts and hash-based transaction traceability.',
    keyFeatures: [
      'QR code-based product verification.',
      'Product identification.',
      'Manufacturer, Distributor, Retailer, and Customer roles.',
      'Blockchain concepts.',
      'Hash-based transaction traceability.',
    ],
    architecture:
      'HTML5, CSS3, and JavaScript web interface powered by a Java and Spring Boot backend applying HashMap structures and blockchain-inspired hash traceability concepts with MySQL persistence.',
    cardTechnologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'HashMap',
      'Blockchain concepts',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'HashMap',
      'Blockchain concepts',
    ],
    githubUrl:
      'https://github.com/yuvaraj0109/Blockchain-Based-Product-Authentication',
  },
];

function TechIcon({ name }: { name: string }): ReactNode {
  const imgClass = 'h-3.5 w-3.5 shrink-0 object-contain';
  switch (name) {
    case 'Java':
      return <img src={javaIcon} alt="" className={imgClass} />;
    case 'Spring Boot':
      return <img src={springIcon} alt="" className={imgClass} />;
    case 'MySQL':
      return (
        <img
          src={mysqlIcon}
          alt=""
          className={`${imgClass} brightness-125 contrast-110`}
        />
      );
    case 'HTML5':
      return <img src={html5Icon} alt="" className={imgClass} />;
    case 'CSS3':
      return <img src={css3Icon} alt="" className={imgClass} />;
    case 'JavaScript':
      return (
        <img
          src={javascriptIcon}
          alt=""
          className={`${imgClass} rounded-[2px]`}
        />
      );
    case 'React.js':
      return <img src={reactIcon} alt="" className={imgClass} />;
    case 'Vite':
      return <img src={viteIcon} alt="" className={imgClass} />;
    case 'Tailwind CSS':
      return <img src={tailwindIcon} alt="" className={imgClass} />;
    case 'Shadcn/UI':
      return (
        <img
          src={shadcnIcon}
          alt=""
          className={`${imgClass} brightness-0 invert opacity-90`}
        />
      );
    case 'Node.js':
      return <img src={nodejsIcon} alt="" className={imgClass} />;
    case 'Express.js':
      return (
        <img
          src={expressIcon}
          alt=""
          className={`${imgClass} brightness-0 invert opacity-90`}
        />
      );
    case 'MongoDB Atlas':
      return <img src={mongodbIcon} alt="" className={imgClass} />;
    case 'Mongoose':
      return <img src={mongooseIcon} alt="" className={imgClass} />;
    case 'Axios':
      return (
        <img src={axiosIcon} alt="" className={`${imgClass} brightness-150`} />
      );
    case 'React Query':
      return <Network className="h-3.5 w-3.5 shrink-0 text-[#FF4154]" />;
    case 'JWT':
      return <KeyRound className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />;
    case 'AES':
      return <Lock className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />;
    case 'SMTP':
      return <Mail className="h-3.5 w-3.5 shrink-0 text-[#A78BFA]" />;
    case 'HashMap':
      return <Database className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />;
    case 'Blockchain concepts':
      return <Blocks className="h-3.5 w-3.5 shrink-0 text-[#A78BFA]" />;
    default:
      return <Code2 className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />;
  }
}

function TechBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[11.5px] font-medium text-[#CBD5E1] transition-colors duration-200 group-hover:border-[#38BDF8]/25">
      <TechIcon name={label} />
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
}

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ShowcaseProject | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="featured-project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#04060C]/85 p-4 backdrop-blur-md md:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#0B1020] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.92),0_0_0_1px_rgba(139,92,246,0.14)]"
          >
            {/* 1. Sticky Header: Project Title + Close */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0D1324]/90 px-6 py-5 md:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#38BDF8]">
                    PROJECT {project.number}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#C4B5FD]">
                    {project.category}
                  </span>
                </div>

                <h3
                  id="featured-project-modal-title"
                  className="font-display mt-2 text-xl font-bold leading-[1.28] tracking-[-0.015em] text-[#F8FAFC] md:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 md:px-7">
              {/* 2. Problem Statement */}
              <section>
                <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#22D3EE] uppercase">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Problem Statement</span>
                </h4>
                <p className="mt-2.5 text-sm leading-[1.72] text-[#CBD5E1]">
                  {project.problemStatement}
                </p>
              </section>

              {/* 3. Engineered Solution */}
              <section className="border-t border-white/[0.07] pt-6">
                <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#22D3EE] uppercase">
                  <Wrench className="h-4 w-4 shrink-0" />
                  <span>Engineered Solution</span>
                </h4>
                <p className="mt-2.5 text-sm leading-[1.72] text-[#CBD5E1]">
                  {project.engineeredSolution}
                </p>
              </section>

              {/* 4. Key Highlights & Features */}
              <section className="border-t border-white/[0.07] pt-6">
                <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#22D3EE] uppercase">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Key Highlights &amp; Features</span>
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-[1.65] text-[#CBD5E1]">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 5. Technology Architecture / Technology Stack */}
              <section className="border-t border-white/[0.07] pt-6">
                <h4 className="font-display flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#22D3EE] uppercase">
                  <Layers className="h-4 w-4 shrink-0" />
                  <span>Technology Architecture / Technology Stack</span>
                </h4>
                <p className="mt-2.5 text-sm leading-[1.72] text-[#CBD5E1]">
                  {project.architecture}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E2E8F0]"
                    >
                      <TechIcon name={tech} />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* 6. Sticky Bottom Footer: Source Code */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0D1324]/90 px-6 py-4 md:px-7">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] px-5 py-2 text-sm font-semibold text-[#060913] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              ) : (
                <span className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#94A3B8]">
                  <Clock className="h-3.5 w-3.5 text-[#A78BFA]" />
                  <span>Source Code Coming Soon</span>
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center rounded-lg border border-white/[0.14] px-4 py-2 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

interface ProjectsProps {
  onSelectProject?: (project: ProjectRecord) => void;
}

export function Projects({ onSelectProject: _onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] =
    useState<ProjectCategoryFilter>('All Projects');
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(
    null,
  );

  const visibleProjects =
    activeFilter === 'All Projects'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] bg-[#0B1020] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/[0.05] via-[#38BDF8]/[0.06] to-[#8B5CF6]/[0.07] blur-3xl"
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
              Portfolio Showcase
            </span>
          </div>

          <h2 className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl md:text-[44px] md:leading-[1.12]">
            Featured Projects
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#94A3B8] md:text-base">
            A collection of practical applications demonstrating my skills in
            full-stack development, backend engineering, cloud security and
            emerging technologies.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          role="tablist"
          aria-label="Filter featured projects by category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`relative rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:text-sm ${
                  isActive
                    ? 'text-[#060913]'
                    : 'border border-white/[0.09] bg-[#0D1324]/80 text-[#94A3B8] hover:border-[#38BDF8]/35 hover:text-[#F1F5F9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilterPill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] shadow-[0_0_22px_-6px_rgba(56,189,248,0.65)]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D1324]/95 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#38BDF8]/50 hover:shadow-[0_22px_54px_-20px_rgba(56,189,248,0.34),0_0_0_1px_rgba(139,92,246,0.22)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#080B14] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#38BDF8]"
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1324] via-[#0D1324]/25 to-transparent"
                  />

                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <span className="rounded-md border border-white/[0.14] bg-[#080B14]/80 px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-[#38BDF8] backdrop-blur">
                      PROJECT {project.number}
                    </span>
                    <span className="rounded-md border border-[#8B5CF6]/35 bg-[#080B14]/80 px-2.5 py-1 text-[10.5px] font-medium text-[#DDD6FE] backdrop-blur">
                      {project.category}
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex-1">
                    <h3 className="font-display line-clamp-2 text-[17px] font-bold leading-[1.35] tracking-[-0.01em] text-[#F8FAFC]">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-left transition-colors duration-200 hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.65] text-[#94A3B8]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.cardTechnologies.map((tech) => (
                        <TechBadge key={tech} label={tech} />
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E2E8F0] transition-all duration-200 hover:border-[#38BDF8]/75 hover:bg-[#38BDF8]/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#E2E8F0] transition-all duration-200 hover:border-[#8B5CF6]/55 hover:bg-[#8B5CF6]/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                      >
                        <Github className="h-3.5 w-3.5 text-[#A78BFA]" />
                        <span>Source Code</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
