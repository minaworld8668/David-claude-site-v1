import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const initiatives = [
  {
    title: 'Green Escape',
    description: 'Applying artificial intelligence and customer experience strategy to unlock scalable growth and stronger customer engagement.',
  },
  {
    title: 'Petlove',
    description: 'Leveraging innovation, data, and customer insights to improve operational performance and long-term customer loyalty.',
  },
  {
    title: 'The X-Files',
    description: 'Exploring practical frameworks for AI adoption that accelerate organizational transformation and future readiness.',
  },
];

export default function InitiativesSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="bg-black py-16 md:py-28 lg:py-40 px-4 md:px-6 overflow-hidden bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-fluid-h2 text-white tracking-tight mb-12 md:mb-16"
          style={{ fontFamily: "'Instrument Serif', serif" }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Selected Transformation Initiatives
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          {initiatives.map((item, i) => (
            <motion.div
              key={item.title}
              className="liquid-glass rounded-3xl p-6 md:p-8 lg:p-10 group hover:bg-white/5 transition-colors"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
            >
              <div className="flex justify-end mb-5">
                <div className="liquid-glass rounded-full p-2 text-white/60">
                  <ArrowUpRight size={15} />
                </div>
              </div>
              <h3
                className="text-white tracking-tight mb-4"
                style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.1rem, 2vw + 0.2rem, 1.5rem)' }}
              >
                {item.title}
              </h3>
              <p className="text-white/50 leading-relaxed" style={{ fontSize: 'clamp(0.8rem, 1vw + 0.05rem, 0.9rem)' }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
