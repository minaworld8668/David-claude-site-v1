import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { VIDEOS } from '../videos';

export default function FeaturedVideoSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="bg-black pt-6 md:pt-10 pb-20 md:pb-32 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="rounded-3xl overflow-hidden aspect-video relative"
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <video
            className="w-full h-full object-cover"
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
            src={VIDEOS.featured}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col md:flex-row items-end justify-between gap-6">
            <div className="liquid-glass rounded-2xl p-6 md:p-8 max-w-md w-full md:w-auto">
              <p className="text-white/50 text-xs tracking-widest uppercase mb-3">
                A Global Perspective
              </p>
              <p className="text-white text-sm md:text-base leading-relaxed">
                For more than 15 years, David Nguyen has worked with leading brands across Asia Pacific, helping organizations unlock growth through customer experience, innovation strategy, digital transformation, and intellectual property development.
              </p>
            </div>

            <motion.button
              className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium shrink-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Journey
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
