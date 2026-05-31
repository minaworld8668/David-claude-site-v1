import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowRight, Link2, Mail } from 'lucide-react';
import { VIDEOS } from '../videos';

export default function Index() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeRafRef = useRef<number | null>(null);

  function cancelFade() {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }

  function animateOpacity(
    el: HTMLVideoElement,
    from: number,
    to: number,
    duration: number,
    onDone?: () => void
  ) {
    cancelFade();
    const start = performance.now();
    el.style.opacity = String(from);
    function step(now: number) {
      const t = Math.min((now - start) / duration, 1);
      el.style.opacity = String(from + (to - from) * t);
      if (t < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
        onDone?.();
      }
    }
    fadeRafRef.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    function handleCanPlay() {
      if (!video) return;
      video.play().catch(() => {});
      animateOpacity(video, 0, 1, 500);
    }
    function handleTimeUpdate() {
      if (!video) return;
      const remaining = video.duration - video.currentTime;
      if (remaining <= 0.55 && parseFloat(video.style.opacity || '1') > 0.01) {
        animateOpacity(video, parseFloat(video.style.opacity || '1'), 0, 500);
      }
    }
    function handleEnded() {
      if (!video) return;
      video.style.opacity = '0';
      setTimeout(() => {
        if (!video) return;
        video.currentTime = 0;
        video.play().catch(() => {});
        animateOpacity(video, 0, 1, 500);
      }, 100);
    }
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    return () => {
      cancelFade();
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Shared spring for button interactions
  const tap = { scale: 0.95 };

  return (
    <section className="min-h-[100svh] overflow-hidden relative flex flex-col bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-contain object-center"
        muted
        autoPlay
        playsInline
        preload="auto"
        style={{ opacity: 0 }}
        src={VIDEOS.hero}
      />
      {/* Dark overlay (~50%) to make the headline pop over the video */}
      <div className="absolute inset-0 z-0 bg-black/50" />
      <div className="absolute inset-x-0 top-0 z-0 h-48 bg-gradient-to-b from-black/70 to-transparent" />

      {/* Navbar */}
      <motion.nav
        className="relative z-20 px-4 py-4 md:px-6 md:py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="liquid-glass rounded-full max-w-5xl mx-auto px-4 py-3 md:px-6 flex items-center justify-between">
          <div className="flex items-center min-w-0">
            <Globe size={22} color="white" className="shrink-0" />
            <span
              className="text-white italic ml-2 truncate"
              style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.05rem, 1.8vw + 0.3rem, 1.5rem)' }}
            >
              David Nguyen
            </span>
            <div className="hidden lg:flex items-center gap-7 ml-8">
              {['Transformation', 'Research', 'The X Project'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="relative text-white/80 hover:text-white italic transition-colors whitespace-nowrap group"
                  style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(0.95rem, 1.3vw, 1.15rem)' }}
                >
                  {link}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-5 shrink-0">
            <button
              className="text-white italic hidden md:block hover:text-white/70 transition-colors"
              style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(0.95rem, 1.3vw, 1.15rem)' }}
            >
              Book a Call
            </button>
            <motion.button
              className="liquid-glass rounded-full px-5 py-2 md:px-7 text-white italic whitespace-nowrap"
              style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(0.95rem, 1.3vw, 1.15rem)' }}
              whileHover={{ scale: 1.06, backgroundColor: 'rgba(255,255,255,0.12)' }}
              whileTap={tap}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              Contact
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Hero content — vertically centered with safe top spacing */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-6 pt-8 pb-10 md:pt-10 text-center">
        <motion.h1
          className="text-fluid-hero text-white tracking-tight leading-[1.05] mb-5 max-w-5xl drop-shadow-[0_2px_30px_rgba(0,0,0,0.6)]"
          style={{ fontFamily: "'Instrument Serif', serif" }}
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          Where Innovation Meets{' '}
          <em className="italic">Human Potential</em>
        </motion.h1>

        <motion.p
          className="text-white/70 font-medium tracking-wide mb-8 md:mb-10 max-w-2xl px-2"
          style={{ fontSize: 'clamp(0.7rem, 1.2vw + 0.1rem, 1rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          Transformation Architect | CEO, Javari &amp; Partners | Doctoral Researcher, University of Wisconsin–Madison
        </motion.p>

        {/* Email / CTA pill */}
        <motion.div
          className="max-w-xl w-full mb-8 md:mb-10 px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="liquid-glass rounded-full pl-4 md:pl-6 pr-2 py-2 flex items-center gap-3 transition-shadow duration-300 focus-within:shadow-[0_0_0_1px_rgba(255,255,255,0.3)]">
            <input
              type="email"
              placeholder="Book a Conversation"
              className="flex-1 bg-transparent text-white placeholder:text-white/40 outline-none min-w-0"
              style={{ fontSize: 'clamp(0.75rem, 1.2vw, 0.875rem)' }}
            />
            <motion.button
              aria-label="Submit"
              className="bg-white rounded-full p-2.5 md:p-3 text-black shrink-0"
              whileHover={{ scale: 1.12, rotate: -8 }}
              whileTap={tap}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.div>

        <motion.p
          className="leading-relaxed px-2 max-w-2xl mb-6 md:mb-8 text-white/75"
          style={{ fontSize: 'clamp(0.75rem, 1.1vw + 0.1rem, 0.9rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          Doctoral researcher at the University of Wisconsin–Madison, CEO of Javari &amp; Partners, member of the American Marketing Association, and advisor helping organizations unlock growth through artificial intelligence, customer experience, and intellectual property strategy.
        </motion.p>

        <motion.button
          className="liquid-glass rounded-full px-6 py-2.5 md:px-8 md:py-3 text-white font-medium"
          style={{ fontSize: 'clamp(0.75rem, 1vw, 0.875rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          whileHover={{ scale: 1.06, backgroundColor: 'rgba(255,255,255,0.12)' }}
          whileTap={tap}
        >
          My Vision
        </motion.button>
      </div>

      {/* Social icons */}
      <motion.div
        className="relative z-10 flex justify-center gap-3 md:gap-4 pb-8 md:pb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.85 }}
      >
        {[
          { icon: <Link2 size={18} />, label: 'LinkedIn' },
          { icon: <Globe size={18} />, label: 'Website' },
          { icon: <Mail size={18} />, label: 'Email' },
        ].map(({ icon, label }) => (
          <motion.button
            key={label}
            aria-label={label}
            className="liquid-glass rounded-full p-3 md:p-4 text-white/80 hover:text-white"
            whileHover={{ scale: 1.15, y: -4, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={tap}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            {icon}
          </motion.button>
        ))}
      </motion.div>
    </section>
  );
}
