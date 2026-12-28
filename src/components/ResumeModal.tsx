import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Download,
  ExternalLink,
  Loader2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { DEVELOPER, RESUME_ASSET } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const ZOOM_STEPS = [75, 100, 125, 150];

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [zoomIndex, setZoomIndex] = useState(1); // 100% default
  const [pageStatus, setPageStatus] = useState<'ready' | 'error'>('ready');
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  const zoomPercent = ZOOM_STEPS[zoomIndex];

  useEffect(() => {
    if (!open) return;
    setPageStatus('ready');
    setDownloadError(null);
    setZoomIndex(1);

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
  }, [open, onClose]);

  const handleDownloadPdf = async () => {
    setDownloadError(null);
    setDownloading(true);
    try {
      const response = await fetch(RESUME_ASSET.pdfUrl, { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const blob = await response.blob();
      if (blob.size === 0) {
        throw new Error('Empty PDF file');
      }
      const pdfBlob =
        blob.type === 'application/pdf'
          ? blob
          : new Blob([blob], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(pdfBlob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = RESUME_ASSET.downloadFilename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    } catch {
      setDownloadError(
        'Could not download the PDF automatically. Use the Open button to view and save it directly from your browser.',
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#04060C]/86 p-3 backdrop-blur-md sm:p-5 md:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B1020] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.9)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B1020] px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <h3
                  id="resume-dialog-title"
                  className="truncate font-display text-base font-semibold tracking-[-0.015em] text-[#F1F5F9] sm:text-lg"
                >
                  {DEVELOPER.name} — Resume (PDF)
                </h3>
                <p className="truncate text-xs text-[#94A3B8]">
                  {DEVELOPER.title} · {DEVELOPER.shortLocation}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloading}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-3.5 py-1.5 text-xs font-semibold text-[#060913] transition-all hover:brightness-110 disabled:cursor-wait disabled:opacity-75 sm:px-4"
                >
                  {downloading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  <span>{downloading ? 'Preparing...' : 'Download PDF'}</span>
                </button>

                <a
                  href={RESUME_ASSET.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.14] px-3.5 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Open</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.14] text-[#F1F5F9] transition-colors hover:border-[#38BDF8] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {downloadError ? (
              <div
                role="alert"
                className="flex items-center gap-2 border-b border-red-400/25 bg-red-500/10 px-5 py-2.5 text-xs text-[#FECACA]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-300" />
                <span>{downloadError}</span>
              </div>
            ) : null}

            <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] bg-[#080B14] px-4 py-2 text-xs text-[#94A3B8] sm:px-6">
              <span className="font-mono tabular-nums">
                {RESUME_ASSET.pages.length === 1
                  ? 'Page 1 of 1'
                  : `${RESUME_ASSET.pages.length} Pages`}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomIndex((idx) => Math.max(0, idx - 1))}
                  disabled={zoomIndex === 0}
                  aria-label="Zoom out"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.1] text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[44px] text-center font-mono text-[11px] tabular-nums text-[#E2E8F0]">
                  {zoomPercent}%
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setZoomIndex((idx) =>
                      Math.min(ZOOM_STEPS.length - 1, idx + 1),
                    )
                  }
                  disabled={zoomIndex === ZOOM_STEPS.length - 1}
                  aria-label="Zoom in"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.1] text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                {zoomIndex !== 1 ? (
                  <button
                    type="button"
                    onClick={() => setZoomIndex(1)}
                    aria-label="Reset zoom"
                    className="ml-1 inline-flex h-7 items-center gap-1 rounded-md border border-white/[0.1] px-2 text-[11px] text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/60 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#060912] p-4 sm:p-6 md:p-8">
              {pageStatus === 'error' ? (
                <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-xl border border-white/[0.1] bg-[#0B1020] p-8 text-center">
                  <AlertCircle className="h-8 w-8 text-[#FCA5A5]" />
                  <h4 className="mt-4 font-display text-base font-semibold text-[#F1F5F9]">
                    Unable to display resume preview
                  </h4>
                  <p className="mt-2 text-xs leading-[1.65] text-[#94A3B8]">
                    The PDF preview image could not load right now. You can
                    retry loading it or open the PDF file directly in a new tab.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPageStatus('ready');
                        setRetryKey((k) => k + 1);
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.14] px-4 py-1.5 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Retry</span>
                    </button>
                    <a
                      href={RESUME_ASSET.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#38BDF8] px-4 py-1.5 text-xs font-semibold text-[#060913] hover:brightness-110"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open PDF</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mx-auto flex flex-col items-center gap-6">
                  {RESUME_ASSET.pages.map((page) => (
                    <div
                      key={`${page.pageNumber}-${retryKey}`}
                      style={{
                        width:
                          zoomPercent <= 100
                            ? `${Math.min(760, 760 * (zoomPercent / 100))}px`
                            : `${760 * (zoomPercent / 100)}px`,
                        maxWidth: zoomPercent <= 100 ? '100%' : 'none',
                      }}
                      className="overflow-hidden rounded-lg border border-white/[0.12] bg-white shadow-[0_24px_70px_-18px_rgba(0,0,0,0.85)] transition-[width] duration-200"
                    >
                      <img
                        src={page.src}
                        alt={page.alt}
                        referrerPolicy="no-referrer"
                        onLoad={() => setPageStatus('ready')}
                        onError={() => setPageStatus('error')}
                        className="block h-auto w-full select-none"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
