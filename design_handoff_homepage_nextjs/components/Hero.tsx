import Nav from "./Nav";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-onyx-deep">
      {/* Color-graded background image */}
      <div className="hero-bg absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero.png" alt="" />
      </div>

      {/* Nav sits inside hero so it floats over the image */}
      <Nav />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-7 sm:px-12 lg:px-24 pb-20">
        <div className="mb-7 text-[11px] tracking-wordmark uppercase text-ivory/95">
          Welcome to Taurielle
        </div>

        <h1
          className="font-serif font-light leading-[0.98] max-w-14ch mx-auto"
          style={{
            fontSize: "clamp(56px, 7vw, 104px)",
            letterSpacing: "0.005em",
            textShadow: "0 2px 30px rgba(0,0,0,0.4)",
          }}
        >
          BEAUTY YOU
          <br />
          LIVE IN.
        </h1>

        <p className="mt-9 mb-11 max-w-[460px] font-serif italic text-[19px] leading-[1.55] text-ivory-dim font-light">
          A luxury design house where interiors,
          <br />
          rituals, and heritage become a way of living.
        </p>

        <a
          href="#our-world"
          className="inline-flex items-center justify-center gap-3 px-9 py-4 border border-ivory text-ivory text-[11px] uppercase tracking-label hover:bg-ivory hover:text-onyx transition-colors duration-300"
        >
          Discover Our World
        </a>
      </div>

      <div className="scroll-tag">Scroll to Explore</div>
    </section>
  );
}
