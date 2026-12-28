export type CertificateCategory =
  | 'Cisco'
  | 'AWS'
  | 'Microsoft'
  | 'Hackathons'
  | 'Internships'
  | 'Courses & More';

export type SpecificCertificateCategory = CertificateCategory;

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  shortIssuer: string;
  category: SpecificCertificateCategory;
  date?: string;
  credentialId?: string;
  status: string;
  description: string;
  previewImage?: string;
  fileUrl?: string;
  downloadFilename?: string;
  fileType?: 'pdf' | 'image';
  availabilityNote?: string;
}

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'Cisco',
  'AWS',
  'Microsoft',
  'Hackathons',
  'Internships',
  'Courses & More',
];

export const VERIFIED_CERTIFICATES: CertificateItem[] = [
  // ── AWS (3 Active) ───────────────────────────────────────────────────────
  {
    id: 'aws-dva',
    title: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    category: 'AWS',
    date: '7 Dec 2026',
    credentialId: 'eb69697256244db69edea90921d6da97',
    status: 'Active',
    description:
      'Active associate-level AWS certification focused on developing, deploying, and debugging cloud-based applications on AWS (valid through 7 Dec 2029).',
    previewImage:
      '/src/assets/certificates/AWS_Certified_Developer_-_Associate_certificate_7e2f930f.jpg',
    fileUrl:
      '/assets/aistudio/AWS_Certified_Developer_-_Associate_certificate_7e2f930f.pdf',
    downloadFilename: 'Yuvaraj_G_AWS_Developer_Associate.pdf',
    fileType: 'pdf',
  },
  {
    id: 'aws-aip',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    category: 'AWS',
    date: '5 Dec 2026',
    credentialId: '02536065dc6b4e72a17dcdc3076d0d58',
    status: 'Active',
    description:
      'Active AWS certification covering foundational artificial intelligence, machine learning, and generative AI concepts on AWS (valid through 5 Dec 2029).',
    previewImage:
      '/src/assets/certificates/AWS_Certified_AI_Practitioner_certificate__1__3483cc9b.jpg',
    fileUrl:
      '/assets/aistudio/AWS_Certified_AI_Practitioner_certificate__1__3483cc9b.pdf',
    downloadFilename: 'Yuvaraj_G_AWS_AI_Practitioner.pdf',
    fileType: 'pdf',
  },
  {
    id: 'aws-cp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    category: 'AWS',
    date: '29 Oct 2026',
    credentialId: '4de658363fae45b9a13c86384dc9ae05',
    status: 'Active',
    description:
      'Active AWS certification validating foundational knowledge of AWS Cloud concepts, core services, billing, and security (valid through 29 Oct 2029).',
    previewImage:
      '/src/assets/certificates/AWS_Certified_Cloud_Practitioner_certificate_564d6fa0.jpg',
    fileUrl:
      '/assets/aistudio/AWS_Certified_Cloud_Practitioner_certificate_564d6fa0.pdf',
    downloadFilename: 'Yuvaraj_G_AWS_Cloud_Practitioner.pdf',
    fileType: 'pdf',
  },

  // ── Cisco (7) ────────────────────────────────────────────────────────────
  {
    id: 'cisco-ccna-ensa',
    title: 'CCNA: Enterprise Networking, Security, and Automation',
    issuer: 'Cisco Networking Academy · Easwari Engineering College',
    shortIssuer: 'Cisco',
    category: 'Cisco',
    date: '14 Dec 2026',
    credentialId: '6f6ed038-10af-4236-9e26-0dcdb4d77f95',
    status: 'Completed',
    description:
      'Completed CCNA Enterprise Networking, Security, and Automation through Easwari Engineering College and the Cisco Networking Academy program.',
    previewImage:
      '/src/assets/certificates/CCNA-_Enterprise_Networking-_Security-_and_Automation_certificate_sekaryuvarajy-gmail-com_6f6ed038-10af-4236-9e26-0dcdb4d77f95_9aa09b13.jpg',
    fileUrl:
      '/assets/aistudio/CCNA-_Enterprise_Networking-_Security-_and_Automation_certificate_sekaryuvarajy-gmail-com_6f6ed038-10af-4236-9e26-0dcdb4d77f95_9aa09b13.pdf',
    downloadFilename: 'Yuvaraj_G_CCNA_ENSA.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cisco-ccna-srwe',
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    shortIssuer: 'Cisco',
    category: 'Cisco',
    date: '25 Nov 2026',
    status: 'Completed',
    description:
      'Covered VLANs, inter-VLAN routing, STP, EtherChannel, IPv6 addressing, wireless LAN configuration, and Layer 2 security.',
    previewImage:
      '/src/assets/certificates/CCNASRWEUpdate20261125-20-j4bkl2_60464552.jpg',
    fileUrl: '/assets/aistudio/CCNASRWEUpdate20261125-20-j4bkl2_60464552.pdf',
    downloadFilename: 'Yuvaraj_G_CCNA_SRWE.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cisco-ccna-itn',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    shortIssuer: 'Cisco',
    category: 'Cisco',
    date: '22 Oct 2026',
    status: 'Completed',
    description:
      'Validated skills configuring switches, routers, IPv4/IPv6 addressing schemes, OSI model layers, and small-network security basics.',
    previewImage:
      '/src/assets/certificates/CCNAITNUpdated20261022-20-2fc3rg_5990d1b1.jpg',
    fileUrl: '/assets/aistudio/CCNAITNUpdated20261022-20-2fc3rg_5990d1b1.pdf',
    downloadFilename: 'Yuvaraj_G_CCNA_ITN.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cisco-security-support',
    title: 'Security and Connectivity Support',
    issuer: 'Cisco Networking Academy',
    shortIssuer: 'Cisco',
    category: 'Cisco',
    date: '18 Dec 2025',
    status: 'Completed',
    description:
      'Focused on wired/wireless network troubleshooting, IP/DNS/DHCP diagnostics, cybersecurity threats, and data-protection practices.',
    previewImage:
      '/src/assets/certificates/Cisco_certificate_4__security_and_connectivity_support__1_d1d29e71.jpg',
    fileUrl:
      '/assets/aistudio/Cisco_certificate_4__security_and_connectivity_support__1_d1d29e71.pdf',
    downloadFilename: 'Yuvaraj_G_Cisco_Security_Connectivity.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cisco-modern-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    shortIssuer: 'Cisco',
    category: 'Cisco',
    date: '17 Dec 2025',
    status: 'Completed',
    description:
      'Explored core AI/ML concepts, large language models, prompt engineering, multimodal prompting, and practical LLM workflows.',
    previewImage:
      '/src/assets/certificates/Cisco_3___introduction_to_modern_AI__ba2a04ba.jpg',
    fileUrl:
      '/assets/aistudio/Cisco_3___introduction_to_modern_AI__ba2a04ba.pdf',
    downloadFilename: 'Yuvaraj_G_Cisco_Modern_AI.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cisco-networking-basics',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    shortIssuer: 'Cisco',
    category: 'Cisco',
    date: '30 Nov 2024',
    status: 'Completed',
    description:
      'Covered network communication fundamentals, Ethernet protocols, IPv4/IPv6 addressing, routing basics, and wireless configuration.',
    previewImage:
      '/src/assets/certificates/Cisco_certificate_1___Networking_basics__48752086.jpg',
    fileUrl:
      '/assets/aistudio/Cisco_certificate_1___Networking_basics__48752086.pdf',
    downloadFilename: 'Yuvaraj_G_Cisco_Networking_Basics.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cisco-python-essentials-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy & OpenEDG Python Institute',
    shortIssuer: 'Cisco',
    category: 'Cisco',
    date: '28 Oct 2024',
    status: 'Completed',
    description:
      'Statement of Achievement covering Python 3 programming, algorithmic thinking, standard library fundamentals, and debugging.',
    previewImage:
      '/src/assets/certificates/Cisco_certificate_2___python_Essential_1__ce1f0a14.jpg',
    fileUrl:
      '/assets/aistudio/Cisco_certificate_2___python_Essential_1__ce1f0a14.pdf',
    downloadFilename: 'Yuvaraj_G_Cisco_Python_Essentials_1.pdf',
    fileType: 'pdf',
  },

  // ── Microsoft (4) ────────────────────────────────────────────────────────
  {
    id: 'ms-ai-workflows-chat',
    title:
      'Microsoft Applied Skills: Streamline business workflows with AI chat',
    issuer: 'Microsoft Learn',
    shortIssuer: 'Microsoft',
    category: 'Microsoft',
    date: '31 Aug 2026',
    credentialId: '3B530F0D2C80B08E',
    status: 'Verified',
    description:
      'Online verifiable Microsoft Applied Skills credential earned for streamlining business workflows with AI chat.',
    previewImage:
      '/src/assets/certificates/Credentials__-_yuvarajg-9159___Microsoft_Learn_b2effe20.jpg',
    fileUrl:
      '/assets/aistudio/Credentials__-_yuvarajg-9159___Microsoft_Learn_b2effe20.pdf',
    downloadFilename: 'Yuvaraj_G_Microsoft_AI_Chat_Workflows.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ms-foundry-agents',
    title:
      'Microsoft Applied Skills: Get started developing agents in Microsoft Foundry',
    issuer: 'Microsoft Learn',
    shortIssuer: 'Microsoft',
    category: 'Microsoft',
    date: '29 Aug 2026',
    credentialId: 'AF0A130D5FD71A51',
    status: 'Verified',
    description:
      'Online verifiable Microsoft Applied Skills credential earned for developing AI agents in Microsoft Foundry.',
    previewImage:
      '/src/assets/certificates/Microsoft_Certificate_4e831d33.jpg',
    fileUrl: '/assets/aistudio/Microsoft_Certificate_4e831d33.pdf',
    downloadFilename: 'Yuvaraj_G_Microsoft_Foundry_Agents.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ms-ai-research-agents',
    title: 'Microsoft Applied Skills: Generate reports with AI research agents',
    issuer: 'Microsoft Learn',
    shortIssuer: 'Microsoft',
    category: 'Microsoft',
    date: '29 Aug 2026',
    credentialId: '145710664F533465',
    status: 'Verified',
    description:
      'Online verifiable Microsoft Applied Skills credential earned by completing all requirements for generating reports with AI research agents.',
    previewImage:
      '/src/assets/certificates/Credentials_-_yuvarajg-9159___Microsoft_Learn_8893b1dd.jpg',
    fileUrl:
      '/assets/aistudio/Credentials_-_yuvarajg-9159___Microsoft_Learn_8893b1dd.pdf',
    downloadFilename: 'Yuvaraj_G_Microsoft_AI_Research_Agents.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ey-ms-ai-passport',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    shortIssuer: 'Microsoft',
    category: 'Microsoft',
    status: 'Completed',
    description:
      'Completed the AI Skills Passport program offered jointly by EY and Microsoft covering foundational AI and employability modules.',
    previewImage: '/src/assets/certificates/AI_SKILL_PASSPORT_006db674.jpg',
    fileUrl: '/assets/aistudio/AI_SKILL_PASSPORT_006db674.pdf',
    downloadFilename: 'Yuvaraj_G_EY_Microsoft_AI_Skills_Passport.pdf',
    fileType: 'pdf',
  },

  // ── Hackathons (5) ───────────────────────────────────────────────────────
  {
    id: 'hack-adobe',
    title: 'Adobe University Hackathon',
    issuer: 'Adobe · Unstop',
    shortIssuer: 'Adobe',
    category: 'Hackathons',
    date: '9 Aug 2026',
    status: 'Participation',
    description:
      'Participated in the Adobe University Hackathon organized by Adobe, representing SRM Easwari Engineering College, Ramapuram.',
    previewImage:
      '/src/assets/certificates/Adobe_Hackathon_Participation_Certificate_ed0150f5.jpg',
    fileUrl:
      '/assets/aistudio/Adobe_Hackathon_Participation_Certificate_ed0150f5.pdf',
    downloadFilename: 'Yuvaraj_G_Adobe_Hackathon.pdf',
    fileType: 'pdf',
  },
  {
    id: 'hack-megathon',
    title: "DRESTEIN '26 — Megathon '26",
    issuer: 'Saveetha Engineering College',
    shortIssuer: 'Saveetha',
    category: 'Hackathons',
    date: '10–12 Sep 2026',
    status: 'Participation',
    description:
      "Participated with Team Tech Titans in Megathon '26 during DRESTEIN '26, a 17th national-level inter-collegiate technical fest.",
    previewImage:
      '/src/assets/certificates/Megathon_Participation_Certificate_660b1b38.jpg',
    fileUrl: '/assets/aistudio/Megathon_Participation_Certificate_660b1b38.jpg',
    downloadFilename: 'Yuvaraj_G_Megathon_26.jpg',
    fileType: 'image',
  },
  {
    id: 'hack-buildforge',
    title: 'Build.Forge Hackathon (Round 1 – Idea Submission)',
    issuer: 'invoqe · Unstop',
    shortIssuer: 'Build.Forge',
    category: 'Hackathons',
    status: 'Participation',
    description:
      'Participated in Round 1 (Idea Submission) of the Build.Forge Hackathon organized by invoqe via Unstop.',
    previewImage:
      '/src/assets/certificates/BuildForge_Hackathon_Participation_Certificate_a569dc1f.jpg',
    fileUrl:
      '/assets/aistudio/BuildForge_Hackathon_Participation_Certificate_a569dc1f.pdf',
    downloadFilename: 'Yuvaraj_G_BuildForge_Hackathon.pdf',
    fileType: 'pdf',
  },
  {
    id: 'hack-eclipse',
    title: 'Eclipse Hackathon (Genie X Hub)',
    issuer: 'Genie Hive Private Limited · Unstop',
    shortIssuer: 'GenieHive',
    category: 'Hackathons',
    status: 'Completed',
    description:
      'Participated as part of Team Coders in the Genie X Hub Eclipse Hackathon organized by Genie Hive Private Limited.',
    previewImage:
      '/src/assets/certificates/Eclipse_Hackathon_Certificate_2e61d094.jpg',
    fileUrl:
      '/assets/aistudio/Eclipse_Hackathon_Certificate_2e61d094.pdf',
    downloadFilename: 'Yuvaraj_G_Eclipse_Hackathon.pdf',
    fileType: 'pdf',
  },
  {
    id: 'hack-planet-action',
    title: 'Planet Action — Waste Management Hackathon',
    issuer: 'Ford & Environmentalist Foundation of India (E.F.I)',
    shortIssuer: 'Ford · E.F.I',
    category: 'Hackathons',
    date: '7 Nov 2025',
    credentialId: 'EFIPAH7XI25043',
    status: 'Participation',
    description:
      'Active participation in the Planet Action waste management hackathon organized in Chennai by Ford and E.F.I.',
    previewImage:
      '/src/assets/certificates/Workshop_planet_action_ba0ae4f2.jpg',
    fileUrl: '/assets/aistudio/Workshop_planet_action_ba0ae4f2.png',
    downloadFilename: 'Yuvaraj_G_Planet_Action_Hackathon.png',
    fileType: 'image',
  },

  // ── Internships (6) ──────────────────────────────────────────────────────
  {
    id: 'intern-dlk-cert',
    title: 'Java Full Stack Internship Completion',
    issuer: 'DLK Software Solutions',
    shortIssuer: 'DLK',
    category: 'Internships',
    date: '08 Dec 2025 – 09 Mar 2026',
    status: 'Completed',
    description:
      'Official Letter of Internship Completion (dated 28 March 2026) recognizing successful completion of the Java Full Stack internship at DLK Software Solutions, Chennai.',
    previewImage:
      '/src/assets/certificates/DLK_Internship_Completion_0a7bcf7c.jpg',
    fileUrl: '/assets/aistudio/DLK_Internship_Completion_0a7bcf7c.pdf',
    downloadFilename: 'Yuvaraj_G_DLK_Internship_Completion.pdf',
    fileType: 'pdf',
  },
  {
    id: 'intern-navodita-cert',
    title: 'Full-Stack Development Internship',
    issuer: 'Navodita Infotech',
    shortIssuer: 'Navodita',
    category: 'Internships',
    date: '06 Dec 2025 – 05 Jan 2026',
    credentialId: 'CNI2512272',
    status: 'Completed',
    description:
      'Awarded for completing the Full-Stack Development Internship at Navodita Infotech (issued 07 Jan 2026).',
    previewImage:
      '/src/assets/certificates/Navodita_internship_certificate_a81f3c1b.jpg',
    fileUrl:
      '/assets/aistudio/Navodita_internship_certificate_a81f3c1b.pdf',
    downloadFilename: 'Yuvaraj_G_Navodita_Internship.pdf',
    fileType: 'pdf',
  },
  {
    id: 'intern-zidio-cert',
    title: 'Web Development Internship',
    issuer: 'Zidio Development',
    shortIssuer: 'Zidio',
    category: 'Internships',
    date: '01 Aug 2025 – 01 Sep 2025',
    credentialId: 'zid/c5bpBBTEE',
    status: 'Completed',
    description:
      'Certificate of Internship recognizing successful completion of the Web Development internship at Zidio Development (issued 07 Sep 2025).',
    previewImage:
      '/src/assets/certificates/310624104389_G_Yuvaraj_51f2b3c5.jpg',
    fileUrl: '/assets/aistudio/310624104389_G_Yuvaraj_51f2b3c5.pdf',
    downloadFilename: 'Yuvaraj_G_Zidio_Internship.pdf',
    fileType: 'pdf',
  },
  {
    id: 'intern-elevate-cert',
    title: 'Web Development Internship Program',
    issuer: 'Elevate Labs',
    shortIssuer: 'Elevate Labs',
    category: 'Internships',
    date: '01 Jan 2026 – 30 Apr 2026',
    status: 'Completed',
    description:
      'Certificate of Completion for the Web Development Internship Program at Elevate Labs (dated 30 April 2026).',
    previewImage: '/src/assets/certificates/Elevate_intern_8f5a3a52.jpg',
    fileUrl: '/assets/aistudio/Elevate_intern_8f5a3a52.pdf',
    downloadFilename: 'Yuvaraj_G_Elevate_Labs_Internship.pdf',
    fileType: 'pdf',
  },
  {
    id: 'intern-1m1b-cert',
    title: '1M1B Green Internship',
    issuer: '1M1B Green Skills Academy · AICTE · Salesforce',
    shortIssuer: '1M1B',
    category: 'Internships',
    date: 'Feb 2026 – Mar 2026',
    status: 'Completed',
    description:
      'Successfully completed the 1M1B Green Internship (30 learning hours on Developing a Sustainable Mindset + 30 hours of live project work) in partnership with AICTE and Salesforce.',
    previewImage: '/src/assets/certificates/Green_internship_f47570fe.jpg',
    fileUrl: '/assets/aistudio/Green_internship_f47570fe.pdf',
    downloadFilename: 'Yuvaraj_G_1M1B_Green_Internship.pdf',
    fileType: 'pdf',
  },
  {
    id: 'intern-ibm-quantum',
    title: 'Quantum Computing Virtual Internship',
    issuer: 'IBM SkillsBuild',
    shortIssuer: 'IBM',
    category: 'Internships',
    date: '06 Nov 2026',
    credentialId: 'PLAN-3EB60CC970BA',
    status: 'Completed',
    description:
      'Completion certificate issued via IBM SkillsBuild for finishing the Quantum Computing Virtual Internship learning plan.',
    previewImage:
      '/src/assets/certificates/Quantum_Computing_Virtual_internship_965d00df.jpg',
    fileUrl:
      '/assets/aistudio/Quantum_Computing_Virtual_internship_965d00df.pdf',
    downloadFilename: 'Yuvaraj_G_IBM_Quantum_Internship.pdf',
    fileType: 'pdf',
  },

  // ── Courses & More (7) ───────────────────────────────────────────────────
  {
    id: 'course-oracle',
    title: 'Oracle Certified Essentials',
    issuer: 'Oracle University',
    shortIssuer: 'Oracle',
    category: 'Courses & More',
    status: 'Recognized',
    description:
      'Certificate of Recognition from Oracle Corporation for completing Oracle Certified Essentials.',
    previewImage: '/src/assets/certificates/Oracle_certificate_7423e032.jpg',
    fileUrl: '/assets/aistudio/Oracle_certificate_7423e032.pdf',
    downloadFilename: 'Yuvaraj_G_Oracle_Essentials.pdf',
    fileType: 'pdf',
  },
  {
    id: 'course-mongodb',
    title: 'MongoDB Basics for Students',
    issuer: 'MongoDB',
    shortIssuer: 'MongoDB',
    category: 'Courses & More',
    date: '14 Jun 2025',
    status: 'Completed',
    description:
      'Skill credential issued by MongoDB covering core document database fundamentals for students.',
    previewImage:
      '/src/assets/certificates/MangoDB_certificate_Copy_f185183c.jpg',
    fileUrl: '/assets/aistudio/MangoDB_certificate_Copy_f185183c.pdf',
    downloadFilename: 'Yuvaraj_G_MongoDB_Basics.pdf',
    fileType: 'pdf',
  },
  {
    id: 'course-ibm-prompt',
    title: 'Crafting Precision Prompts with Generative AI',
    issuer: 'IBM SkillsBuild',
    shortIssuer: 'IBM',
    category: 'Courses & More',
    date: '01 Dec 2025',
    credentialId: 'ALM-COURSE_4058881',
    status: 'Completed',
    description:
      'Completed IBM SkillsBuild course focused on crafting effective and precise prompts for Generative AI models.',
    previewImage:
      '/src/assets/certificates/IBM_prompt_generate_ai_7fdf4f0b.jpg',
    fileUrl: '/assets/aistudio/IBM_prompt_generate_ai_7fdf4f0b.pdf',
    downloadFilename: 'Yuvaraj_G_IBM_Prompt_Generative_AI.pdf',
    fileType: 'pdf',
  },
  {
    id: 'course-hackerrank-java',
    title: 'Java (Basic) — Certificate of Accomplishment',
    issuer: 'HackerRank',
    shortIssuer: 'HackerRank',
    category: 'Courses & More',
    date: '12 Oct 2025',
    credentialId: '85B6DA350C4D',
    status: 'Verified',
    description:
      'HackerRank Certificate of Accomplishment validating foundational Java programming skills.',
    previewImage:
      '/src/assets/certificates/Java_Certificate_by_HackerRank_9e584a54.jpg',
    fileUrl: '/assets/aistudio/Java_Certificate_by_HackerRank_9e584a54.pdf',
    downloadFilename: 'Yuvaraj_G_HackerRank_Java_Basic.pdf',
    fileType: 'pdf',
  },
  {
    id: 'course-bss-python',
    title: 'Certificate in Computer Python Programming',
    issuer: 'Bharat Sevak Samaj · C.I.S Computer Education',
    shortIssuer: 'BSS',
    category: 'Courses & More',
    date: '10 Jun 2024',
    credentialId: '989690',
    status: 'Distinction',
    description:
      'Completed Certificate in Computer Python Programming (23 Feb – 24 May 2024) with Distinction in both Theory and Practicals.',
    previewImage: '/src/assets/certificates/Python_certificate_fe9fb651.jpg',
    fileUrl: '/assets/aistudio/Python_certificate_fe9fb651.jpg',
    downloadFilename: 'Yuvaraj_G_BSS_Python_Certificate.jpg',
    fileType: 'image',
  },
  {
    id: 'course-1m1b-workshop',
    title: '1M1B Activation Workshop Session',
    issuer: '1M1B Green Skills Academy · AICTE · Salesforce',
    shortIssuer: '1M1B',
    category: 'Courses & More',
    date: 'Nov 2025',
    status: 'Participation',
    description:
      'Participated in the Activation Workshop Session on green skills and technology-driven sustainability solutions under the 1M1B Green Internship.',
    previewImage:
      '/src/assets/certificates/Workshop_for_green_internship_24773aa7.jpg',
    fileUrl:
      '/assets/aistudio/Workshop_for_green_internship_24773aa7.pdf',
    downloadFilename: 'Yuvaraj_G_1M1B_Activation_Workshop.pdf',
    fileType: 'pdf',
  },
  {
    id: 'course-kratos-sql',
    title: "KRATOS '24 — SQL Code Off",
    issuer: 'Easwari Engineering College (ACE)',
    shortIssuer: 'EEC · ACE',
    category: 'Courses & More',
    date: '26 Oct 2024',
    status: 'Participation',
    description:
      "Participated in the SQL Code Off event during KRATOS '24, the national-level CSE technical symposium at Easwari Engineering College.",
    previewImage: '/src/assets/certificates/Kratos_certificate_b998f8b9.jpg',
    fileUrl: '/assets/aistudio/Kratos_certificate_b998f8b9.jpg',
    downloadFilename: 'Yuvaraj_G_Kratos24_SQL_Code_Off.jpg',
    fileType: 'image',
  },
];

export function getCategoryCount(category: CertificateCategory): number {
  return VERIFIED_CERTIFICATES.filter((c) => c.category === category).length;
}
