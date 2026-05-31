import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { number: '15+', label: 'Years Experience' },
  { number: '200+', label: 'AI Learners Empowered' },
  { number: '10+', label: 'Global Brands Served' },
  { number: '2', label: 'Continents Connected' },
];

export default function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="bg-black py-16 md:py-28 lg:py-40 px-4 md:px-6 overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-white/40 tracking-widest uppercase mb-5 md:mb-6"
          style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.8rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Experience &amp; Impact
        </motion.p>

        <motion.h2
          className="text-fluid-h1 text-white leading-[1.1] tracking-tight mb-12 md:mb-16"
          style={{ fontFamily: "'Instrument Serif', serif" }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Global Experience.
          <br />
          Academic Rigor.
          <br />
          Human Impact.
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="liquid-glass rounded-3xl p-5 md:p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <p
                className="text-white font-light tracking-tight"
                style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(2rem, 4vw + 0.5rem, 4rem)' }}
              >
                {stat.number}
              </p>
              <p
                className="text-white/40 tracking-widest uppercase mt-2"
                style={{ fontSize: 'clamp(0.6rem, 0.8vw, 0.75rem)' }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
