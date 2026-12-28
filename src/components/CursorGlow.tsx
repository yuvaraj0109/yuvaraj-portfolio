import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-320);
  const rawY = useMotionValue(-320);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    const handleMove = (event: MouseEvent) => {
      rawX.set(event.clientX - 240);
      rawY.set(event.clientY - 240);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReducedMotion, rawX, rawY]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-0 hidden h-[480px] w-[480px] rounded-full opacity-55 lg:block"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.55 }}
      transition={{ duration: 0.6 }}
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,rgba(139,92,246,0.06)_38%,transparent_72%)]" />
    </motion.div>
  );
}
