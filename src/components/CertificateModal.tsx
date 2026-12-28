import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  ExternalLink,
  Hash,
  X,
} from 'lucide-react';
import type { CertificateItem } from '../data/certificates';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  positionLabel?: string;
}

export function CertificateModal({
  certificate,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  positionLabel,
}: CertificateModalProps) {
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && hasPrev && onPrev) onPrev();
      if (event.key === 'ArrowRight' && hasNext && onNext) onNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, hasNext, hasPrev, onClose, onNext, onPrev]);

  const handleDownload = async () => {
    if (!certificate?.fileUrl) return;
    setDownloading(true);
    try {
      const response = await fetch(certificate.fileUrl);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download =
        certificate.downloadFilename ??
        certificate.fileUrl.split('/').pop() ??
        'certificate';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      const link = document.createElement('a');
      link.href = certificate.fileUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#04060C]/88 p-4 backdrop-blur-md md:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#0B1020] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.92),0_0_0_1px_rgba(139,92,246,0.14)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0D1324]/95 px-5 py-4 md:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#38BDF8]">
                    {certificate.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10.5px] font-medium text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    {certificate.status}
                  </span>
                  {positionLabel ? (
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {positionLabel}
                    </span>
                  ) : null}
                </div>

                <h3
                  id="certificate-dialog-title"
                  className="font-display mt-2 text-lg font-bold leading-snug text-[#F8FAFC] md:text-xl"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] text-[#CBD5E1] transition-colors hover:border-[#38BDF8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Preview Body */}
            <div className="flex-1 overflow-y-auto p-5 md:p-7">
              {certificate.previewImage ? (
                <div className="flex items-center justify-center overflow-hidden rounded-xl border border-white/[0.1] bg-white p-2 shadow-inner">
                  <img
                    src={certificate.previewImage}
                    alt={`${certificate.title} certificate`}
                    className="max-h-[56vh] w-auto max-w-full rounded-lg object-contain"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#0F172A] via-[#0B1020] to-[#080B14] px-6 py-14 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                    {certificate.category === 'AWS' ? (
                      <Cloud className="h-8 w-8" strokeWidth={1.6} />
                    ) : (
                      <Award className="h-8 w-8" strokeWidth={1.6} />
                    )}
                  </div>
                  <p className="font-display mt-4 text-xl font-bold text-[#F1F5F9]">
                    {certificate.shortIssuer}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#38BDF8]">
                    {certificate.status} Credential
                  </p>
                  {certificate.availabilityNote ? (
                    <p className="mt-3 max-w-md text-xs leading-[1.65] text-[#94A3B8]">
                      {certificate.availabilityNote}
                    </p>
                  ) : null}
                </div>
              )}

              {/* Metadata */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-white/[0.08] bg-[#0D1324]/70 px-4 py-3">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
                    Issuer
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#E2E8F0]">
                    {certificate.issuer}
                  </p>
                </div>

                {certificate.date ? (
                  <div className="rounded-lg border border-white/[0.08] bg-[#0D1324]/70 px-4 py-3">
                    <p className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
                      <Calendar className="h-3 w-3" />
                      <span>Date</span>
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#E2E8F0]">
                      {certificate.date}
                    </p>
                  </div>
                ) : null}

                {certificate.credentialId ? (
                  <div className="rounded-lg border border-white/[0.08] bg-[#0D1324]/70 px-4 py-3">
                    <p className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
                      <Hash className="h-3 w-3" />
                      <span>Credential ID</span>
                    </p>
                    <p className="mt-1 truncate font-mono text-[11px] font-medium text-[#38BDF8]">
                      {certificate.credentialId}
                    </p>
                  </div>
                ) : null}
              </div>

              <p className="mt-4 text-sm leading-[1.7] text-[#CBD5E1]">
                {certificate.description}
              </p>
            </div>

            {/* Footer Controls */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0D1324]/95 px-5 py-4 md:px-7">
              <div className="flex items-center gap-2">
                {onPrev && onNext ? (
                  <>
                    <button
                      type="button"
                      onClick={onPrev}
                      disabled={!hasPrev}
                      aria-label="Previous certificate"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      disabled={!hasNext}
                      aria-label="Next certificate"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {certificate.fileUrl ? (
                  <>
                    <button
                      type="button"
                      onClick={handleDownload}
                      disabled={downloading}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#8B5CF6] px-4 py-1.5 text-xs font-semibold text-[#060913] transition-all hover:brightness-110 disabled:opacity-60"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{downloading ? 'Preparing…' : 'Download'}</span>
                    </button>
                    <a
                      href={certificate.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-1.5 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/75 hover:bg-[#38BDF8]/20 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>Open Original</span>
                    </a>
                  </>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
