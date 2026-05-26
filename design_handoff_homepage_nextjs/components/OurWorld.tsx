import Link from "next/link";

type Cat = {
  name: string;
  tag: string;
  img: string;
  href: string;
  raw?: boolean; // user-supplied, already-graded image
};

const CATS: Cat[] = [
  {
    name: "Interior Design",
    tag: "Curated Spaces",
    img: "/images/interior-design.png",
    href: "/shop?cat=interior",
    raw: true,
  },
  {
    name: "Home Decor",
    tag: "Timeless Objects",
    img: "/images/home-decor.png",
    href: "/shop?cat=decor",
    raw: true,
  },
  {
    name: "Beauty & Ritual",
    tag: "Sensory Luxury",
    img: "/images/beauty.png",
    href: "/shop?cat=beauty",
    raw: true,
  },
  {
    name: "Adornment",
    tag: "Wear Your Heritage",
    img: "/images/adornment.png",
    href: "/shop?cat=adornment",
    raw: true,
  },
  {
    name: "Cultural Living",
    tag: "Heritage in Every Detail",
    img: "/images/cultural.png",
    href: "/shop?cat=cultural",
    raw: true,
  },
  {
    name: "Atmosphere",
    tag: "Scent. Energy. Presence.",
    img: "/images/atmosphere.png",
    href: "/shop?cat=atmosphere",
    raw: true,
  },
];

export default function OurWorld() {
  return (
    <section
      id="our-world"
      className="bg-onyx px-7 sm:px-12 lg:px-24 py-32"
    >
      <header className="text-center mb-16">
        <h2
          className="font-serif font-normal uppercase"
          style={{
            fontSize: "clamp(28px, 2.5vw, 36px)",
            letterSpacing: "0.32em",
          }}
        >
          Our World
        </h2>
        <span className="divider-gold" />
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[18px]">
        {CATS.map((c) => (
          <Link
            key={c.name}
            href={c.href}
            className="relative aspect-[0.78/1] cursor-pointer group"
          >
            <div
              className={`img-frame hover ${c.raw ? "raw" : ""} w-full h-full`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt="" />
              <div className="scrim" />
            </div>
            <div className="absolute inset-0 flex flex-col justify-end p-5 z-[4]">
              <div className="text-[13px] tracking-[0.18em] uppercase text-ivory font-medium mb-1">
                {c.name}
              </div>
              <div className="font-serif italic text-[13px] text-ivory-dim/85 mb-3.5">
                {c.tag}
              </div>
              <div className="text-[18px] text-gold leading-none transition-transform duration-300 group-hover:translate-x-2">
                →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
