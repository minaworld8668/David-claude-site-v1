import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const affiliations = [
  { abbr: 'AMA', sub: 'American Marketing Association' },
  { abbr: 'UW–Madison', sub: 'University of Wisconsin' },
  { abbr: 'Javari', sub: '& Partners' },
  { abbr: 'X', sub: 'The X Project' },
];

export default function AffiliationsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="bg-black py-14 md:py-20 lg:py-28 px-4 md:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-fluid-h2 text-white tracking-tight text-center mb-12 md:mb-16"
          style={{ fontFamily: "'Instrument Serif', serif" }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Research • Industry • Impact
        </motion.h2>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 lg:gap-20">
          {affiliations.map((a, i) => (
            <motion.div
              key={a.abbr}
              className="liquid-glass rounded-2xl px-6 py-5 md:px-8 md:py-6 text-center opacity-[0.65] hover:opacity-100 transition-opacity duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 0.65, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <p
                className="text-white font-light tracking-tight leading-none"
                style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.1rem, 2vw + 0.2rem, 2rem)' }}
              >
                {a.abbr}
              </p>
              <p
                className="text-white/50 tracking-widest uppercase mt-1"
                style={{ fontSize: 'clamp(0.55rem, 0.7vw, 0.65rem)' }}
              >
                {a.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
