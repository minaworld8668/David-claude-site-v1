export default function TrustedBySection() {
  const logos = [
    { name: 'Pepsi',         src: '/logos-processed/pepsi.png' },
    { name: 'Coca-Cola',     src: '/logos-processed/coca-cola.png' },
    { name: 'Tiger Beer',    src: '/logos-processed/tiger-beer.png' },
    { name: 'Heineken',      src: '/logos-processed/heineken.svg' },
    { name: 'Nokia',         src: '/logos-processed/nokia.png' },
    { name: 'Katinat',       src: '/logos-processed/katinat.png' },
    { name: 'NTT DOCOMO',    src: '/logos-processed/ntt-docomo.png' },
    { name: 'Tim Hortons',   src: '/logos-processed/tim-hortons.png' },
    { name: 'Embraer',       src: '/logos-processed/embraer.png' },
    { name: 'British Airways', src: '/logos-processed/british-airways.png' },
    { name: 'Dior',          src: '/logos-processed/dior.png' },
    { name: 'Dunhill',       src: '/logos-processed/dunhill.png' },
    { name: 'Davidoff',      src: '/logos-processed/davidoff.png' },
    { name: 'Vespa',         src: '/logos-processed/vespa.png' },
    { name: 'UW–Madison',    src: '/logos-processed/uw-madison.png' },
    { name: 'AMA',           src: '/logos-processed/ama.png' },
    { name: 'Poca',          src: '/logos-processed/poca.png' },
  ];

  return (
    <section className="bg-black py-16 md:py-20 px-6 overflow-hidden">
      <p className="text-white/40 text-xs tracking-widest uppercase text-center mb-10">
        Trusted By
      </p>
      <div className="flex flex-wrap justify-center items-center gap-10 md:gap-14 max-w-5xl mx-auto">
        {logos.map((logo) => (
          <div
            key={logo.name}
            className="opacity-[0.55] hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
            style={{ height: '40px' }}
            title={logo.name}
          >
            <img
              src={logo.src}
              alt={logo.name}
              style={{
                height: '40px',
                width: 'auto',
                maxWidth: '140px',
                objectFit: 'contain',
                filter: 'brightness(0) invert(1)',
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
