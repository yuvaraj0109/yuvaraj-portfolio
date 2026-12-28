import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <p className="font-mono text-xs tabular-nums tracking-[0.06em] text-[#38BDF8]">
        {index}
      </p>
      <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F1F5F9]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[15px] leading-[1.72] text-[#94A3B8]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
