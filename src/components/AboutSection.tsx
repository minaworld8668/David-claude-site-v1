import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="bg-black pt-20 md:pt-32 lg:pt-44 pb-10 md:pb-14 px-4 md:px-6 overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-white/40 tracking-widest uppercase mb-5 md:mb-6"
          style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.8rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About David
        </motion.p>

        <motion.h2
          className="text-fluid-h1 text-white leading-[1.1] tracking-tight mb-6 md:mb-8"
          style={{ fontFamily: "'Instrument Serif', serif" }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <em className="italic text-white/60">Connecting innovation and purpose</em>
          <br className="hidden md:block" />
          <em className="italic text-white/60"> for leaders who build, transform,</em>
          <br />
          <em className="italic text-white/60">and create lasting impact.</em>
        </motion.h2>

        <motion.p
          className="max-w-2xl text-white/50 leading-relaxed"
          style={{ fontSize: 'clamp(0.875rem, 1.3vw + 0.1rem, 1.125rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          David Nguyen is a doctoral researcher at the University of Wisconsin–Madison, CEO of Javari &amp; Partners, member of the American Marketing Association, and transformation advisor helping organizations navigate the future through technology, strategy, and human development.
        </motion.p>
      </div>
    </section>
  );
}
