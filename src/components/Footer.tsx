export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-14 md:py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-4 md:gap-6">
        <h2
          className="text-white"
          style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.5rem, 3vw + 0.5rem, 2.5rem)' }}
        >
          David Nguyen
        </h2>
        <p
          className="text-white/60 tracking-widest uppercase"
          style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.8rem)' }}
        >
          Transformation Architect
        </p>
        <p
          className="text-white/40 tracking-widest uppercase"
          style={{ fontSize: 'clamp(0.6rem, 0.8vw, 0.75rem)' }}
        >
          Researcher • CEO • AMA Member
        </p>

        <div className="w-16 h-px bg-white/10 my-4 md:my-6" />

        <p
          className="italic text-white/40 max-w-lg leading-relaxed"
          style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(0.875rem, 1.3vw + 0.1rem, 1.125rem)' }}
        >
          "The future belongs to those who transform innovation into human progress."
        </p>

        <div className="flex justify-between items-center w-full mt-8 md:mt-10 text-white/20" style={{ fontSize: 'clamp(0.6rem, 0.8vw, 0.75rem)' }}>
          <span>© 2025 David Nguyen</span>
          <span>Transformation Architect</span>
        </div>
      </div>
    </footer>
  );
}
