export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  period?: string;
  result: string;
  location: string;
  detail: string;
}

export type SkillFilterKey =
  | 'all'
  | 'programming'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'tools'
  | 'core';

export interface SkillCategory {
  id: Exclude<SkillFilterKey, 'all'>;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectRecord {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  context: string;
  period?: string;
  description: string;
  summary: string;
  technologies: string[];
  features?: string[];
  collaborationNote?: string;
  githubUrl?: string;
  githubLabel?: string;
  image: string;
  imageAlt: string;
}

export interface InternshipRecord {
  id: string;
  organization: string;
  domain: string;
  status: string;
  period?: string;
  project?: string;
  note?: string;
  githubUrl?: string;
  githubLabel?: string;
}

export interface CertificationRecord {
  id: string;
  title: string;
  issuer: string;
  shortIssuer: string;
  group: 'aws' | 'other' | 'internship';
  track: string;
  status: string;
  note: string;
}

export interface AchievementRecord {
  id: string;
  title: string;
  category: string;
  description: string;
}

export const RESUME_ASSET = {
  pdfUrl: '/assets/aistudio/YUVARAJ_G_RESUME_f627d8d1.pdf',
  downloadFilename: 'Yuvaraj_G_Resume.pdf',
  pages: [
    {
      pageNumber: 1,
      src: '/src/assets/images/yuvaraj_resume_page_1.png',
      alt: 'Yuvaraj G Resume — Page 1',
    },
  ],
};

export const DEVELOPER = {
  name: 'Yuvaraj G',
  title: 'Aspiring Software Development Engineer',
  availability: 'Available for Software Engineering Opportunities',
  profileImage: '/src/assets/images/yuvaraj_cutout_navy.png',
  profileImageAlt:
    'Portrait of Yuvaraj G wearing a dark charcoal suit against a midnight navy and violet backdrop',
  resumePdfUrl: RESUME_ASSET.pdfUrl,
  typewriterPhrases: [
    'Aspiring Software Development Engineer',
    'Building Full-Stack Applications',
    'Exploring AI & Cloud Technologies',
    'Open to Collaborate & Build',
    'Turning Ideas Into Software',
  ],
  heroSummary:
    'Building full-stack and intelligent applications using modern technologies. Interested in developing scalable backend systems, responsive web applications and practical AI-powered solutions. Passionate about problem-solving, continuous learning and creating software that solves real-world problems.',
  careerObjective:
    'Aspiring Software Developer with a strong foundation in Java, Python, data structures, and object-oriented programming. Hands-on experience in full-stack web development using Spring Boot, Thymeleaf, MySQL, HTML, CSS, and JavaScript. Passionate about problem-solving and building secure, efficient, and scalable software solutions.',
  degree: 'B.E. Computer Science and Engineering',
  college: 'Easwari Engineering College',
  fullCollege: 'Easwari Engineering College, Ramapuram, Chennai',
  cgpa: '8.66',
  graduation: '2028',
  email: 'sekaryuvarajy@gmail.com',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  careerInterest: 'Software Engineering',
  linkedinUrl: 'https://www.linkedin.com/in/yuvarajgy',
  githubUrl: 'https://github.com/yuvaraj0109',
  hackerrankUrl: 'https://www.hackerrank.com/profile/sekaryuvarajy',
  languages: ['English', 'Tamil'],
  softSkills: [
    'Problem Solving',
    'Team Collaboration',
    'Adaptability',
    'Time Management',
  ],
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#top', id: 'top' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a Computer Science and Engineering student at Easwari Engineering College, Ramapuram, Chennai, currently maintaining a CGPA of 8.66 with expected graduation in 2028. My focus is software engineering and full-stack application development built on solid problem-solving fundamentals.',
  'On the backend, I develop applications with Java, Spring Boot, Spring MVC, Thymeleaf, and REST APIs backed by MySQL and MongoDB. On the frontend, I build clean, responsive user interfaces using React.js, HTML5, CSS3, and modern JavaScript.',
  'Alongside full-stack engineering, I actively explore AI integration and AWS cloud technologies — backed by four active AWS certifications — while staying committed to continuous learning and writing practical, maintainable software.',
];

export const EDUCATION_TIMELINE: EducationRecord[] = [
  {
    id: 'edu-be',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Easwari Engineering College, Ramapuram',
    period: 'Expected Graduation: 2028',
    result: 'CGPA: 8.66',
    location: 'Chennai, Tamil Nadu',
    detail:
      'Undergraduate engineering program focused on software engineering, data structures, object-oriented programming, backend systems, and web technologies.',
  },
  {
    id: 'edu-hsc',
    degree: 'Higher Secondary (HSLC)',
    institution: 'Chennai Higher Secondary School, Nesapakkam',
    result: 'Percentage: 88%',
    location: 'Chennai, Tamil Nadu',
    detail: 'Completed Higher Secondary education with 88% aggregate score.',
  },
  {
    id: 'edu-sslc',
    degree: 'Secondary (SSLC)',
    institution: 'Chennai Higher Secondary School, Nesapakkam',
    result: 'Percentage: 78%',
    location: 'Chennai, Tamil Nadu',
    detail: 'Completed Secondary School education with 78% aggregate score.',
  },
];

export const SKILL_FILTERS: { key: SkillFilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'programming', label: 'Programming' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'databases', label: 'Databases' },
  { key: 'tools', label: 'Tools' },
  { key: 'core', label: 'Core CS' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for problem solving and application logic',
    skills: ['Java', 'Python (Basics)'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive interfaces and interactive web experiences',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side architecture, MVC, templating, and REST APIs',
    skills: ['Spring Boot', 'Spring MVC', 'Thymeleaf', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational and document data storage systems',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, IDEs, build tools, and API testing',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Eclipse',
      'Spring Tool Suite',
      'Maven',
      'Postman',
    ],
  },
  {
    id: 'core',
    title: 'Core Computer Science',
    subtitle: 'Engineering foundations for scalable software design',
    skills: [
      'Object-Oriented Programming',
      'Data Structures and Algorithms',
      'Database Management Systems',
    ],
  },
];

export const PROJECTS: ProjectRecord[] = [
  {
    id: 'blockchain-qr',
    number: '01',
    title:
      'Blockchain-Based Product Authentication and Supply Chain Traceability Using QR Code',
    shortTitle: 'Blockchain Product Authentication & QR Traceability',
    context: 'DLK Software Solutions Internship Project',
    period: 'Dec 2025 – Mar 2026',
    summary:
      'A blockchain-based product authentication and traceability solution that helps customers verify product authenticity and track product movement across the supply chain.',
    description:
      'Developed as part of my Java Full Stack internship at DLK Software Solutions (listed as DLK Technologies on my resume). Built with Spring Boot, Thymeleaf, and MySQL, this web application supports product authentication, QR-based verification, blockchain-backed transaction records, and role-based ownership tracking across the supply chain.',
    technologies: [
      'Java',
      'Spring Boot',
      'Thymeleaf',
      'MySQL',
      'Blockchain',
      'QR Code',
    ],
    features: [
      'Product registration',
      'QR code generation',
      'Product authenticity verification',
      'Supply chain tracking',
      'Blockchain transaction records',
      'Role-based access for Admin, Manufacturer, Distributor, Retailer, and Customer',
    ],
    githubUrl: 'https://github.com/yuvaraj0109',
    githubLabel: 'GitHub',
    image: '/src/assets/images/proj_blockchain_qr_1798182474483.jpg',
    imageAlt:
      'Dark obsidian linked glass cubes with an etched violet QR matrix symbolizing blockchain supply chain verification',
  },
  {
    id: 'job-board',
    number: '02',
    title: 'Job Board Application',
    shortTitle: 'Job Board Application',
    context: 'Navodita Infotech Internship Project',
    period: 'Dec 2025 – Jan 2026',
    summary:
      'A full-stack job board web application developed during my Full Stack Development internship at Navodita Infotech.',
    description:
      'Developed during my Full Stack Development internship at Navodita Infotech. Built with Java, Spring Boot, Thymeleaf, MySQL, and Bootstrap, featuring role-based authentication and authorization for employers and job seekers, supporting job posting, job search, and application management.',
    technologies: ['Java', 'Spring Boot', 'Thymeleaf', 'MySQL', 'Bootstrap'],
    features: [
      'Role-based authentication and authorization',
      'Employer and job seeker access flows',
      'Job posting and job search',
      'Application management',
    ],
    githubUrl: 'https://github.com/yuvaraj0109',
    githubLabel: 'GitHub',
    image: '/src/assets/images/proj_job_board_1798182477487.jpg',
    imageAlt:
      'Ascending smoked frosted glass cards accented with violet rim lighting representing a structured job portal platform',
  },
  {
    id: 'ai-shopping-assistant',
    number: '03',
    title: 'Conversational AI Shopping Assistant',
    shortTitle: 'Conversational AI Shopping Assistant',
    context: 'Full Stack & AI-Powered Application',
    summary:
      'An intelligent shopping assistant that helps users discover, search, compare, and receive product recommendations through conversational interaction.',
    description:
      'Built to streamline online product discovery through natural conversational flows. Combines product catalog search, conversational interaction, requirement collection, and recommendation logic on a Java, Spring Boot, MongoDB, and React stack.',
    technologies: ['Java', 'Spring Boot', 'MongoDB', 'React'],
    features: [
      'Product catalog search',
      'Conversational interaction flow',
      'User requirement collection',
      'Product comparison and recommendation logic',
    ],
    githubUrl: 'https://github.com/yuvaraj0109',
    githubLabel: 'GitHub',
    image: '/src/assets/images/proj_ai_shopping_1798182476635.jpg',
    imageAlt:
      'Intersecting translucent smoked glass wave ribbons with violet crystalline geometry representing conversational product discovery',
  },
  {
    id: 'excel-data-analysis',
    number: '04',
    title: 'Excel Data Analysis Project',
    shortTitle: 'Excel Data Analysis Project',
    context: 'Zidio Development & Elevate Labs Internship Work',
    period: 'Aug 2025 – Sep 2025 · Jan 2026 – Apr 2026',
    summary:
      'Web development project associated with my Zidio Development and Elevate Labs internship work.',
    description:
      'Associated with my web development internships at Zidio Development and Elevate Labs.',
    collaborationNote:
      'Hosted on a collaborative repository (Vigneshwaran2502/Excelanalysis). Referenced to document my internship contribution without claiming independent ownership of the repository.',
    technologies: ['Web Development', 'Excel Data Analysis'],
    githubUrl: 'https://github.com/Vigneshwaran2502/Excelanalysis.git',
    githubLabel: 'GitHub Reference',
    image: '/src/assets/images/proj_excel_analysis_1798182476672.jpg',
    imageAlt:
      'Precision smoked glass vertical bar columns ordered symmetrically on a dark reflective grid symbolizing data analysis',
  },
];

export const INTERNSHIPS: InternshipRecord[] = [
  {
    id: 'intern-dlk',
    organization: 'DLK Software Solutions',
    domain: 'Java Full Stack',
    status: 'Completed',
    period: 'Dec 2025 – Mar 2026',
    project:
      'Blockchain-Based Product Authentication and Supply Chain Traceability Using QR Code',
  },
  {
    id: 'intern-navodita',
    organization: 'Navodita Infotech',
    domain: 'Full Stack Development',
    status: 'Completed',
    period: 'Dec 2025 – Jan 2026',
    project: 'Job Board Application',
  },
  {
    id: 'intern-zidio',
    organization: 'Zidio Development',
    domain: 'Web Development',
    status: 'Completed',
    period: 'Aug 2025 – Sep 2025',
    project: 'Excel Data Analysis project',
    githubUrl: 'https://github.com/Vigneshwaran2502/Excelanalysis.git',
    githubLabel: 'GitHub Reference',
  },
  {
    id: 'intern-elevate',
    organization: 'Elevate Labs',
    domain: 'Web Development',
    status: 'Completed',
    period: 'Jan 2026 – Apr 2026',
    project: 'Excel Data Analysis project',
    githubUrl: 'https://github.com/Vigneshwaran2502/Excelanalysis.git',
    githubLabel: 'GitHub Reference',
  },
  {
    id: 'intern-1m1b',
    organization: '1M1B Green Internship',
    domain: 'Green Skills Program',
    status: 'Successfully Completed',
    period: 'Feb 2026 – Mar 2026',
    note: 'Successfully completed the 1M1B Green Internship program.',
  },
];

export const CERTIFICATIONS: CertificationRecord[] = [
  {
    id: 'aws-cp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    group: 'aws',
    track: 'Cloud Foundations',
    status: 'Active',
    note: 'Active AWS certification validating foundational knowledge of AWS Cloud concepts, core services, and security.',
  },
  {
    id: 'aws-aip',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    group: 'aws',
    track: 'AI & ML Foundations',
    status: 'Active',
    note: 'Active AWS certification covering foundational artificial intelligence, machine learning, and generative AI concepts on AWS.',
  },
  {
    id: 'aws-dva',
    title: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    group: 'aws',
    track: 'Application Development',
    status: 'Active',
    note: 'Active associate-level AWS certification focused on developing, deploying, and debugging cloud-based applications.',
  },
  {
    id: 'aws-saa',
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    group: 'aws',
    track: 'Cloud Architecture',
    status: 'Active',
    note: 'Active associate-level AWS certification focused on designing resilient, scalable, and cost-aware cloud architectures.',
  },
  {
    id: 'cisco-python',
    title: 'Cisco Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    shortIssuer: 'Cisco',
    group: 'other',
    track: 'Programming',
    status: 'Completed',
    note: 'Certification covering core Python syntax, programming constructs, and foundational problem solving.',
  },
  {
    id: 'ms-foundry',
    title:
      'Microsoft Applied Skills – Get started developing agents in Microsoft Foundry',
    issuer: 'Microsoft',
    shortIssuer: 'Microsoft',
    group: 'other',
    track: 'AI Agents',
    status: 'Completed',
    note: 'Applied Skills credential covering foundational workflows for developing agents in Microsoft Foundry.',
  },
  {
    id: 'cert-intern-zidio',
    title: 'Zidio Development — Internship Completion Certificate',
    issuer: 'Zidio Development',
    shortIssuer: 'Zidio',
    group: 'internship',
    track: 'Web Development',
    status: 'Certificate Slot',
    note: 'Internship completion certificate slot ready for the actual Zidio Development certificate image.',
  },
  {
    id: 'cert-intern-dlk',
    title: 'DLK Software Solutions — Internship Completion Certificate',
    issuer: 'DLK Software Solutions',
    shortIssuer: 'DLK',
    group: 'internship',
    track: 'Java Full Stack',
    status: 'Certificate Slot',
    note: 'Internship completion certificate slot ready for the actual DLK Software Solutions certificate image.',
  },
  {
    id: 'cert-intern-elevate',
    title: 'Elevate Labs — Internship Completion Certificate',
    issuer: 'Elevate Labs',
    shortIssuer: 'Elevate',
    group: 'internship',
    track: 'Web Development',
    status: 'Certificate Slot',
    note: 'Internship completion certificate slot ready for the actual Elevate Labs certificate image.',
  },
  {
    id: 'cert-intern-navodita',
    title: 'Navodita Infotech — Internship Completion Certificate',
    issuer: 'Navodita Infotech',
    shortIssuer: 'Navodita',
    group: 'internship',
    track: 'Full Stack Development',
    status: 'Certificate Slot',
    note: 'Internship completion certificate slot ready for the actual Navodita Infotech certificate image.',
  },
  {
    id: 'cert-intern-1m1b',
    title: '1M1B Green Internship — Completion Certificate',
    issuer: '1M1B Green Skills Academy',
    shortIssuer: '1M1B',
    group: 'internship',
    track: 'Green Internship',
    status: 'Certificate Slot',
    note: 'Completion certificate slot ready for the actual 1M1B Green Internship certificate image.',
  },
];

export const ACHIEVEMENTS: AchievementRecord[] = [
  {
    id: 'ach-aws',
    title: 'Four Active AWS Certifications',
    category: 'Cloud & AI Credentials',
    description:
      'Hold active credentials across AWS Certified Cloud Practitioner, AI Practitioner, Developer – Associate, and Solutions Architect – Associate.',
  },
  {
    id: 'ach-1m1b',
    title: 'Successfully Completed 1M1B Green Internship',
    category: 'Program Milestone',
    description:
      'Completed the 1M1B Green Internship program focused on practical sustainability and green skills development.',
  },
  {
    id: 'ach-internships',
    title: 'Multiple Full-Stack & Web Development Internships',
    category: 'Project Experience',
    description:
      'Completed internships with DLK Software Solutions, Navodita Infotech, Zidio Development, and Elevate Labs across full-stack, blockchain traceability, and web development.',
  },
  {
    id: 'ach-engineering',
    title: 'Consistent Academic & Software Building Track',
    category: 'Computer Science',
    description:
      'Maintaining an 8.66 CGPA in B.E. Computer Science and Engineering at Easwari Engineering College while building full-stack, AI-powered, and cloud-oriented applications.',
  },
];
