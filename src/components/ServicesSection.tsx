import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { VIDEOS } from '../videos';

const cards = [
  {
    videoUrl: VIDEOS.servicesAI,
    tag: 'AI',
    title: 'Transformation Strategy',
    description: 'Helping enterprises adopt AI responsibly and effectively to improve performance, accelerate growth, and strengthen competitive advantage.',
  },
  {
    videoUrl: VIDEOS.servicesIP,
    tag: 'IP',
    title: 'Innovation Protection',
    description: 'Protecting intellectual property assets and supporting expansion into the United States and North American markets through strategic intellectual property frameworks.',
  },
];

export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="bg-black py-16 md:py-28 lg:py-40 px-4 md:px-6 overflow-hidden bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12 md:mb-16 gap-4">
          <motion.h2
            className="text-fluid-h2 text-white tracking-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Creating Sustainable Transformation
          </motion.h2>
          <p className="text-white/40 hidden md:block shrink-0" style={{ fontSize: 'clamp(0.7rem, 0.9vw, 0.875rem)' }}>
            Core Expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className="liquid-glass rounded-3xl overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
            >
              <div className="aspect-video relative overflow-hidden">
                <video
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  muted autoPlay loop playsInline preload="auto"
                  src={card.videoUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-5 md:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/40 tracking-widest uppercase" style={{ fontSize: 'clamp(0.6rem, 0.8vw, 0.75rem)' }}>
                    {card.tag}
                  </span>
                  <div className="liquid-glass rounded-full p-2 text-white/60">
                    <ArrowUpRight size={15} />
                  </div>
                </div>
                <h3
                  className="text-white mb-3 tracking-tight"
                  style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.1rem, 2vw + 0.2rem, 1.5rem)' }}
                >
                  {card.title}
                </h3>
                <p className="text-white/50 leading-relaxed" style={{ fontSize: 'clamp(0.8rem, 1vw + 0.05rem, 0.9rem)' }}>
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
