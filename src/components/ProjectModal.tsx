import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectRecord } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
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
          aria-labelledby="project-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#04060C]/86 p-4 backdrop-blur-md md:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0B1020] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.88)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.16] bg-[#080B14]/85 text-[#F1F5F9] backdrop-blur transition-colors hover:border-[#38BDF8] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080B14]">
              <SafeImage
                src={project.image}
                alt={project.imageAlt}
                fallbackLabel={project.shortTitle}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent"
              />
            </div>

            <div className="p-6 md:p-9">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#94A3B8]">
                <span className="font-mono tabular-nums text-[#38BDF8]">
                  Project {project.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.context}</span>
                {project.period ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {project.period}
                    </span>
                  </>
                ) : null}
              </div>

              <h3
                id="project-dialog-title"
                className="mt-3 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#F1F5F9] md:text-[1.8rem]"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-xs leading-[1.6] text-[#7DD3FC]">
                {project.technologies.join(' · ')}
              </p>

              <div className="mt-6 space-y-6 border-t border-white/[0.08] pt-6">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#F1F5F9]">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-[1.75] text-[#CBD5E1]">
                    {project.description}
                  </p>
                </div>

                {project.features && project.features.length > 0 ? (
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F1F5F9]">
                      Key Capabilities
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm leading-[1.6] text-[#CBD5E1] sm:grid-cols-2">
                      {project.features.map((feature, idx) => (
                        <li key={feature} className="flex gap-2.5">
                          <span className="pt-0.5 font-mono text-xs tabular-nums text-[#38BDF8]">
                            0{idx + 1}
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {project.collaborationNote ? (
                  <div className="rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/[0.1] p-4 text-xs leading-[1.65] text-[#DDD6FE]">
                    {project.collaborationNote}
                  </div>
                ) : null}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-5 py-2 text-sm font-semibold text-[#060913] transition-all hover:brightness-110"
                  >
                    <Github className="h-4 w-4" />
                    <span>{project.githubLabel ?? 'GitHub'}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[42px] shrink-0 items-center whitespace-nowrap rounded-lg border border-white/[0.14] px-5 py-2 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/70"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
