import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-white/[0.06] bg-[#0B1020] py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="Achievements"
          title="Confirmed milestones"
          description="Verified accomplishments across active AWS certifications, internships, academics, and full-stack software development."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.48,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-panel flex flex-col justify-between rounded-xl border border-white/[0.09] p-7 transition-colors duration-200 hover:border-[#38BDF8]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-[#38BDF8]">
                    {item.category}
                  </p>
                  <span className="font-mono text-xs tabular-nums text-[#64748B]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold leading-[1.3] tracking-[-0.015em] text-[#F1F5F9]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.72] text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
