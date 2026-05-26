import Nav from "./Nav";

export default function Hero() {
  return (
    <section
      aria-label="Taurielle introduction"
      className="relative flex min-h-screen min-h-[100svh] flex-col overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]"
    >
      <div className="hero-bg absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <Nav />

      <div className="absolute inset-x-0 top-[60%] z-10 -translate-y-1/2 flex flex-col items-center text-center px-7 sm:px-12 lg:px-24">
        <div className="hero-reveal mb-6 font-sans text-[11px] font-normal uppercase tracking-wordmark text-ivory/90">
          Welcome to Taurielle
        </div>

        <h1
          className="hero-reveal hero-reveal-delay mx-auto font-serif font-light uppercase leading-[0.95] text-ivory"
          style={{
            fontSize: "clamp(4rem, 7vw, 6rem)",
            textShadow: "0 2px 30px rgba(0,0,0,0.4)",
          }}
        >
          BEAUTY YOU
          <br />
          LIVE IN.
        </h1>

        {/* Gold divider: 40px × 1px, #C9A96E, opacity 0.4 */}
        <span
          className="hero-reveal hero-reveal-delay"
          style={{ display: "block", width: 40, height: 1, background: "#C9A96E", opacity: 0.4, margin: "20px auto" }}
        />

        <p className="hero-reveal hero-reveal-delay mb-10 max-w-[460px] font-serif text-[19px] italic leading-[1.55] text-ivory-dim font-light">
          A luxury design house where interiors,
          <br />
          rituals, and heritage become a way of living.
        </p>

        <a
          href="#our-world"
          className="hero-reveal hero-reveal-late inline-flex items-center justify-center border border-ivory/80 px-9 py-4 font-sans text-[11px] font-normal uppercase tracking-label text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-onyx"
        >
          Discover Our World
        </a>
      </div>

      <div className="scroll-tag hidden sm:flex">Scroll to Explore</div>
    </section>
  );
}
