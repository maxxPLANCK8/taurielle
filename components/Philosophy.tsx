export default function Philosophy() {
  return (
    <section className="grid lg:grid-cols-[1fr_1.4fr] bg-ivory text-onyx min-h-[540px]">
      <div className="flex flex-col justify-center px-10 lg:px-24 py-24">
        <div className="mb-9 text-[10px] tracking-eyebrow uppercase opacity-60">
          Our Philosophy
        </div>
        <h2
          className="font-serif font-light leading-none mb-9"
          style={{
            fontSize: "clamp(48px, 5vw, 76px)",
            letterSpacing: "-0.005em",
          }}
        >
          Design is
          <br />
          <span className="italic">emotional.</span>
        </h2>
        <p className="text-[15px] leading-[1.75] text-[#3a342d] max-w-[360px] mb-11">
          At Taurielle, we create intentional spaces, objects, and rituals that
          connect you to your identity and elevate the way you live, feel, and
          exist.
        </p>
        <a href="/about" className="link-arrow text-onyx">
          Learn Our Story <span className="arrow" />
        </a>
      </div>
      <div className="img-frame raw min-h-[360px] lg:min-h-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/philosophy.png"
          alt="Warm interior with arched alcove and vase"
        />
      </div>
    </section>
  );
}
