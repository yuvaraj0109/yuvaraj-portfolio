import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TypewriterSubtitleProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}

export function TypewriterSubtitle({
  phrases,
  typingSpeed = 62,
  deletingSpeed = 34,
  pauseMs = 1850,
}: TypewriterSubtitleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting' | 'waiting'>(
    'typing',
  );

  useEffect(() => {
    if (prefersReducedMotion || phrases.length === 0) return;

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timeoutId: number;

    if (phase === 'typing') {
      if (displayText.length < currentPhrase.length) {
        const jitter = Math.floor(Math.random() * 18);
        timeoutId = window.setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        }, typingSpeed + jitter);
      } else {
        setPhase('pausing');
        return;
      }
    } else if (phase === 'pausing') {
      timeoutId = window.setTimeout(() => {
        setPhase('deleting');
      }, pauseMs);
    } else if (phase === 'deleting') {
      if (displayText.length > 0) {
        timeoutId = window.setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        setPhase('waiting');
        return;
      }
    } else {
      timeoutId = window.setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setPhase('typing');
      }, 320);
    }

    return () => window.clearTimeout(timeoutId);
  }, [
    displayText,
    deletingSpeed,
    pauseMs,
    phase,
    phraseIndex,
    phrases,
    prefersReducedMotion,
    typingSpeed,
  ]);

  const text = prefersReducedMotion ? phrases[0] ?? '' : displayText;

  return (
    <div
      className="mt-4 min-h-[3.3rem] sm:min-h-[2.3rem]"
      aria-live="polite"
      aria-atomic="true"
    >
      <p className="font-mono text-[clamp(0.95rem,1.65vw,1.25rem)] font-medium leading-[1.45] tracking-[-0.01em] text-[#38BDF8]">
        <span>{text}</span>
        <span
          aria-hidden="true"
          className="typewriter-cursor ml-0.5 inline-block h-[1.12em] w-[2.5px] translate-y-[0.16em] rounded-[1px] bg-[#22D3EE]"
        />
      </p>
    </div>
  );
}
