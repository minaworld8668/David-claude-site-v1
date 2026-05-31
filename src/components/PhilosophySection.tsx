import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { VIDEOS } from '../videos';

export default function PhilosophySection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="bg-black py-16 md:py-28 lg:py-40 px-4 md:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-fluid-h1 text-white tracking-tight mb-12 md:mb-24"
          style={{ fontFamily: "'Instrument Serif', serif" }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Innovation{' '}
          <em className="italic text-white/40">x</em>{' '}
          Impact
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <motion.div
            className="rounded-3xl overflow-hidden aspect-[4/3]"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <video
              className="w-full h-full object-cover"
              muted autoPlay loop playsInline preload="auto"
              src={VIDEOS.philosophy}
            />
          </motion.div>

          <motion.div
            className="flex flex-col justify-center gap-8"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div>
              <p className="text-white/40 tracking-widest uppercase mb-4" style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.75rem)' }}>
                Enterprise Transformation
              </p>
              <p className="text-white/70 leading-relaxed" style={{ fontSize: 'clamp(0.875rem, 1.3vw + 0.1rem, 1.125rem)' }}>
                David helps organizations integrate artificial intelligence into operations, customer journeys, and strategic decision-making, transforming emerging technologies into measurable business value.
              </p>
            </div>
            <div className="w-full h-px bg-white/10" />
            <div>
              <p className="text-white/40 tracking-widest uppercase mb-4" style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.75rem)' }}>
                Human Potential
              </p>
              <p className="text-white/70 leading-relaxed" style={{ fontSize: 'clamp(0.875rem, 1.3vw + 0.1rem, 1.125rem)' }}>
                Technology creates its greatest impact when it expands opportunity. Through The X Project, more than 200 young people from underserved communities have gained practical AI skills that open pathways to meaningful work and economic participation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
