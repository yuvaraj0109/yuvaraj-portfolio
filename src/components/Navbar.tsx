import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import { DEVELOPER, NAV_LINKS } from '../data/portfolio';

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const headerRef = useRef<HTMLElement | null>(null);
  const clickLockRef = useRef<{ id: string; until: number } | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const getSections = () =>
      NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
        (el): el is HTMLElement => Boolean(el),
      );

    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const sections = getSections();
      if (sections.length === 0) return;

      const lock = clickLockRef.current;
      if (lock && Date.now() < lock.until) {
        setActiveId(lock.id);
        return;
      }
      clickLockRef.current = null;

      if (window.scrollY <= 16) {
        setActiveId(sections[0].id);
        return;
      }

      const maxScroll = document.documentElement.scrollHeight;
      if (window.scrollY + window.innerHeight >= maxScroll - 8) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const headerHeight = headerRef.current?.offsetHeight ?? 72;
      const activationLine = Math.max(
        headerHeight + 48,
        Math.min(window.innerHeight * 0.25, 220),
      );

      let current = sections[0].id;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= activationLine) {
          current = section.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    const clearClickLock = () => {
      if (clickLockRef.current) {
        clickLockRef.current = null;
        scheduleUpdate();
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', clearClickLock, { passive: true });
    window.addEventListener('touchmove', clearClickLock, { passive: true });
    window.addEventListener('scrollend', clearClickLock, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', clearClickLock);
      window.removeEventListener('touchmove', clearClickLock);
      window.removeEventListener('scrollend', clearClickLock);
    };
  }, []);

  const handleNavClick = (id: string) => {
    clickLockRef.current = { id, until: Date.now() + 900 };
    setActiveId(id);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-white/[0.08] bg-[#080B14]/82 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:h-[72px] lg:px-8">
        <a
          href="#top"
          onClick={() => handleNavClick('top')}
          className="font-display shrink-0 whitespace-nowrap text-lg font-semibold tracking-[-0.02em] text-[#F1F5F9] transition-colors hover:text-[#38BDF8]"
        >
          {DEVELOPER.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 xl:gap-5 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`relative shrink-0 whitespace-nowrap py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#38BDF8]'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 text-xs font-medium text-[#E0F2FE] transition-all duration-150 hover:border-[#38BDF8] hover:bg-[#38BDF8]/20"
          >
            <FileText className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Resume</span>
          </button>

          <a
            href={DEVELOPER.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/60 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={DEVELOPER.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/60 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3 text-xs font-medium text-[#E0F2FE]"
          >
            <FileText className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] text-[#F1F5F9] transition-colors hover:border-[#38BDF8]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-px origin-left bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#8B5CF6]"
      />

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/[0.08] bg-[#080B14]/96 px-6 py-4 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/[0.06]">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      handleNavClick(link.id);
                      setMenuOpen(false);
                    }}
                    className={`flex min-h-[44px] items-center justify-between text-[15px] font-medium transition-colors ${
                      isActive ? 'text-[#38BDF8]' : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-4 border-t border-white/[0.08] pt-4 text-sm text-[#CBD5E1]">
              <a
                href={DEVELOPER.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 hover:text-[#38BDF8]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={DEVELOPER.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 hover:text-[#38BDF8]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
