import { motion } from 'framer-motion';
import {
  Award,
  Cloud,
  ExternalLink,
  FileBadge,
  Network,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  VERIFIED_CERTIFICATES,
  getCategoryCount,
  type CertificateCategory,
} from '../data/certificates';

interface CertificationsProps {
  onExploreCertificates: (category?: CertificateCategory) => void;
}

const PORTAL_PILLS: {
  category: CertificateCategory;
  label: string;
  className: string;
}[] = [
  {
    category: 'Cisco',
    label: `Cisco · ${getCategoryCount('Cisco')}`,
    className:
      'border-[#38BDF8]/30 bg-[#38BDF8]/[0.09] text-[#7DD3FC] hover:border-[#38BDF8]/65 hover:bg-[#38BDF8]/15',
  },
  {
    category: 'AWS',
    label: `AWS · ${getCategoryCount('AWS')}`,
    className:
      'border-amber-400/30 bg-amber-400/[0.09] text-amber-300 hover:border-amber-400/65 hover:bg-amber-400/15',
  },
  {
    category: 'Microsoft',
    label: `Microsoft · ${getCategoryCount('Microsoft')}`,
    className:
      'border-[#8B5CF6]/35 bg-[#8B5CF6]/[0.1] text-[#C4B5FD] hover:border-[#8B5CF6]/70 hover:bg-[#8B5CF6]/20',
  },
  {
    category: 'Hackathons',
    label: `Hackathons · ${getCategoryCount('Hackathons')}`,
    className:
      'border-emerald-400/30 bg-emerald-400/[0.09] text-emerald-300 hover:border-emerald-400/65 hover:bg-emerald-400/15',
  },
  {
    category: 'Internships',
    label: `Internships · ${getCategoryCount('Internships')}`,
    className:
      'border-[#22D3EE]/30 bg-[#22D3EE]/[0.09] text-[#67E8F9] hover:border-[#22D3EE]/65 hover:bg-[#22D3EE]/15',
  },
];

const HIGHLIGHT_CARDS: {
  category: CertificateCategory;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Cloud;
}[] = [
  {
    category: 'AWS',
    tag: 'Cloud & AI',
    title: `${getCategoryCount('AWS')} Active AWS`,
    subtitle: 'Cloud, AI & Developer',
    description:
      'Active AWS credentials across Cloud Practitioner, AI Practitioner, and Developer – Associate.',
    icon: Cloud,
  },
  {
    category: 'Cisco',
    tag: 'Networking',
    title: `${getCategoryCount('Cisco')} Cisco Academy`,
    subtitle: 'CCNA, Python & Modern AI',
    description:
      'Completed CCNA ITN, SRWE, and ENSA alongside Networking Basics, Security & Connectivity, Modern AI, and Python Essentials 1.',
    icon: Network,
  },
  {
    category: 'Hackathons',
    tag: 'Innovation',
    title: `${getCategoryCount('Hackathons')} Hackathons`,
    subtitle: 'National & Inter-Collegiate',
    description:
      "Participated in Adobe University Hackathon, Megathon '26, Build.Forge, Eclipse Hackathon, and Ford Planet Action.",
    icon: Trophy,
  },
  {
    category: 'Internships',
    tag: 'Experience',
    title: `${getCategoryCount('Internships')} Internships`,
    subtitle: 'Completion Certificates',
    description:
      'Verified certificates from DLK Software Solutions, Navodita Infotech, Zidio Development, Elevate Labs, 1M1B, and IBM SkillsBuild.',
    icon: FileBadge,
  },
];

export function Certifications({ onExploreCertificates }: CertificationsProps) {
  return (
    <section
      id="achievements"
      className="relative border-t border-white/[0.06] bg-[#080B14] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/[0.05] via-[#38BDF8]/[0.06] to-[#8B5CF6]/[0.07] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/[0.08] px-3.5 py-1 shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)]">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
              Verified Credentials
            </span>
          </div>

          <h2 className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl md:text-[44px] md:leading-[1.12]">
            Achievements
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#94A3B8] md:text-base">
            Industry certifications, hackathons, Microsoft credentials, and
            internship completion certificates — organized in one interactive
            vault.
          </p>
        </motion.div>

        {/* Featured Portal Card (inspired by reference screenshot) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel relative mt-12 overflow-hidden rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#0D1529]/95 via-[#0B1122]/95 to-[#12122A]/95 p-7 shadow-[0_24px_70px_-28px_rgba(56,189,248,0.3)] md:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-[#22D3EE]/15 via-[#38BDF8]/12 to-[#8B5CF6]/18 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/[0.09] px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#38BDF8] uppercase">
                  Interactive Certificate Vault
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold tracking-[-0.02em] text-[#F8FAFC] md:text-3xl">
                Certificate Gallery
              </h3>

              <p className="mt-2.5 text-sm leading-[1.7] text-[#94A3B8] md:text-[15px]">
                Browse all {VERIFIED_CERTIFICATES.length} verified certificates
                across Cisco, AWS, Microsoft, hackathons, internships, and
                courses with instant preview, category filtering, and downloads.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {PORTAL_PILLS.map((pill) => (
                  <button
                    key={pill.category}
                    type="button"
                    onClick={() => onExploreCertificates(pill.category)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${pill.className}`}
                  >
                    <Award className="h-3 w-3" />
                    <span>{pill.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onExploreCertificates('Cisco')}
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#060913] shadow-[0_14px_34px_-12px_rgba(56,189,248,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>Explore Certificates</span>
                <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* 4-Card Category Highlight Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHT_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.category}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onExploreCertificates(card.category)}
                className="group glass-panel flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0D1324]/90 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/45 hover:shadow-[0_16px_40px_-18px_rgba(56,189,248,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/[0.09] text-[#38BDF8] transition-colors group-hover:border-[#38BDF8]/50 group-hover:bg-[#38BDF8]/15">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>

                  <p className="mt-4 font-mono text-[11px] font-medium text-[#38BDF8]">
                    [{card.tag}]
                  </p>

                  <h3 className="font-display mt-1.5 text-xl font-bold leading-snug text-[#F8FAFC] transition-colors group-hover:text-white">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-[#7DD3FC]">
                    {card.subtitle}
                  </p>

                  <p className="mt-3 text-[13px] leading-[1.6] text-[#94A3B8]">
                    {card.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5">
                  <span>View {card.category}</span>
                  <span aria-hidden="true">→</span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
