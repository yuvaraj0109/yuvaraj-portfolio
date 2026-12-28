import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  Cloud,
  Eye,
  FileBadge,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  VERIFIED_CERTIFICATES,
  getCategoryCount,
  type CertificateCategory,
  type CertificateItem,
} from '../data/certificates';
import { CertificateModal } from './CertificateModal';

interface CertificatesPageProps {
  initialCategory?: CertificateCategory;
  onBack: () => void;
}

function getCategoryIcon(category: CertificateItem['category']) {
  switch (category) {
    case 'AWS':
      return Cloud;
    case 'Hackathons':
      return Trophy;
    case 'Internships':
      return FileBadge;
    case 'Microsoft':
      return Sparkles;
    default:
      return Award;
  }
}

export function CertificatesPage({
  initialCategory = 'Cisco',
  onBack,
}: CertificatesPageProps) {
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>(initialCategory);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const filteredCertificates = useMemo(() => {
    return VERIFIED_CERTIFICATES.filter(
      (cert) => cert.category === activeCategory,
    );
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredCertificates.findIndex((c) => c.id === selectedId);
  }, [filteredCertificates, selectedId]);

  const selectedCert =
    selectedIndex >= 0 ? filteredCertificates[selectedIndex] : null;

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F1F5F9]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080B14]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/55 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-[#38BDF8]" />
            <span>Back to Portfolio</span>
          </button>

          <span className="hidden font-mono text-xs text-[#94A3B8] sm:inline">
            Yuvaraj G · {VERIFIED_CERTIFICATES.length} Verified Credentials
          </span>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/[0.07] via-[#38BDF8]/[0.07] to-[#8B5CF6]/[0.08] blur-3xl"
        />

        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/[0.08] px-3.5 py-1 shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)]">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
              Credential Vault
            </span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl md:text-[46px] md:leading-[1.12]">
            All Certificates &amp; Credentials
          </h1>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#94A3B8] md:text-base">
            Verified credentials across Cisco Networking Academy, AWS Cloud,
            Microsoft, Hackathons, Internships, and technical courses.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="relative z-10 mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {CERTIFICATE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:text-[13px] ${
                    isActive
                      ? 'text-[#060913]'
                      : 'border border-white/[0.09] bg-[#0D1324]/85 text-[#94A3B8] hover:border-[#38BDF8]/35 hover:text-[#F1F5F9]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeCertVaultTab"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] shadow-[0_0_20px_-6px_rgba(56,189,248,0.65)]"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={`relative z-10 font-mono text-[10.5px] ${
                      isActive ? 'text-[#060913]/75' : 'text-[#64748B]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count */}
        <p className="relative z-10 mt-6 text-xs font-mono text-[#64748B]">
          Showing {filteredCertificates.length} credentials in {activeCategory}
        </p>

        {/* Certificates Grid */}
        {filteredCertificates.length === 0 ? (
          <div className="relative z-10 mt-8 rounded-2xl border border-white/[0.08] bg-[#0D1324]/70 px-6 py-16 text-center">
            <p className="font-display text-lg font-semibold text-[#F1F5F9]">
              No certificates found in this category
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="relative z-10 mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredCertificates.map((cert) => {
                const Icon = getCategoryIcon(cert.category);
                return (
                  <motion.button
                    key={cert.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setSelectedId(cert.id)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D1324]/95 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/50 hover:shadow-[0_18px_46px_-18px_rgba(56,189,248,0.34),0_0_0_1px_rgba(139,92,246,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    {cert.previewImage ? (
                      <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-white/[0.08] bg-white p-2">
                        <img
                          src={cert.previewImage}
                          alt={`${cert.title} certificate thumbnail`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-2.5 right-2.5 rounded-md border border-[#0B1020]/15 bg-[#0B1020]/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#38BDF8] backdrop-blur">
                          {cert.category}
                        </span>
                      </div>
                    ) : (
                      <div className="relative flex aspect-[16/11] w-full flex-col items-center justify-center border-b border-white/[0.08] bg-gradient-to-br from-[#0F1930] via-[#0B1020] to-[#080B14] px-5 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-6 w-6" strokeWidth={1.6} />
                        </div>
                        <span className="font-display mt-3 text-lg font-bold tracking-[-0.02em] text-[#E0F2FE]">
                          {cert.shortIssuer}
                        </span>
                        <span className="mt-1 font-mono text-[10.5px] text-[#38BDF8]/85">
                          {cert.fileUrl ? 'PDF Credential' : cert.status}
                        </span>
                        <span className="absolute top-2.5 right-2.5 rounded-md border border-white/[0.12] bg-[#080B14]/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#38BDF8] backdrop-blur">
                          {cert.category}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-[11.5px] font-medium text-[#94A3B8]">
                          {cert.issuer}
                        </p>
                        <h3 className="font-display mt-1.5 line-clamp-2 text-[15.5px] font-bold leading-snug text-[#F8FAFC] transition-colors group-hover:text-white">
                          {cert.title}
                        </h3>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3 text-xs">
                        <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                          {cert.date ? (
                            <>
                              <Calendar className="h-3 w-3 text-[#8B5CF6]" />
                              <span className="font-mono text-[11px]">
                                {cert.date}
                              </span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-300">
                                {cert.status}
                              </span>
                            </>
                          )}
                        </span>

                        <span className="inline-flex items-center gap-1 font-medium text-[#38BDF8] transition-colors group-hover:text-[#BAE6FD]">
                          <Eye className="h-3.5 w-3.5" />
                          <span>View</span>
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedId(null)}
        hasPrev={selectedIndex > 0}
        hasNext={
          selectedIndex >= 0 && selectedIndex < filteredCertificates.length - 1
        }
        onPrev={() => {
          if (selectedIndex > 0) {
            setSelectedId(filteredCertificates[selectedIndex - 1].id);
          }
        }}
        onNext={() => {
          if (
            selectedIndex >= 0 &&
            selectedIndex < filteredCertificates.length - 1
          ) {
            setSelectedId(filteredCertificates[selectedIndex + 1].id);
          }
        }}
        positionLabel={
          selectedIndex >= 0
            ? `${String(selectedIndex + 1).padStart(2, '0')} / ${String(
                filteredCertificates.length,
              ).padStart(2, '0')}`
            : undefined
        }
      />
    </div>
  );
}
