import Link from "next/link";
import BrandMark from "./BrandMark";

const Caret = () => (
  <svg viewBox="0 0 10 10" className="w-2 h-2 opacity-80">
    <path d="M1 3 L5 7 L9 3" stroke="currentColor" strokeWidth="1" fill="none" />
  </svg>
);

const NavLink = ({
  href,
  children,
  withCaret,
}: {
  href: string;
  children: React.ReactNode;
  withCaret?: boolean;
}) => (
  <Link
    href={href}
    className="inline-flex items-center gap-1.5 text-[11px] tracking-chip uppercase font-normal text-ivory hover:text-gold transition-colors"
  >
    {children}
    {withCaret && <Caret />}
  </Link>
);

const IconButton = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <button
    aria-label={label}
    className="inline-flex items-center gap-1.5 p-1.5 text-ivory hover:text-gold transition-colors"
  >
    {children}
  </button>
);

export default function Nav() {
  return (
    <nav className="relative z-10 grid grid-cols-[1fr_auto_1fr] items-center px-7 sm:px-12 lg:px-24 py-5">
      {/* Left links */}
      <div className="flex items-center gap-9">
        <NavLink href="/services" withCaret>
          Design Services
        </NavLink>
        <NavLink href="/shop" withCaret>
          Shop
        </NavLink>
        <NavLink href="#our-world" withCaret>
          Our World
        </NavLink>
      </div>

      {/* Centered brand */}
      <Link
        href="/"
        className="flex flex-col items-center gap-2 cursor-pointer"
      >
        <BrandMark />
        <span className="font-serif text-[22px] text-ivory tracking-wordmark pl-[0.42em]">
          TAURIELLE
        </span>
      </Link>

      {/* Right links + icons */}
      <div className="flex items-center justify-end gap-9">
        <NavLink href="/journal">Journal</NavLink>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/contact">Contact</NavLink>

        <IconButton label="Search">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          >
            <circle cx="6" cy="6" r="4.5" />
            <line x1="9.5" y1="9.5" x2="13" y2="13" />
          </svg>
        </IconButton>
        <IconButton label="Account">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          >
            <circle cx="7" cy="5" r="2.5" />
            <path d="M2 13 Q2 9 7 9 Q12 9 12 13" />
          </svg>
        </IconButton>
        <IconButton label="Cart">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          >
            <path d="M2.5 4 H11.5 L10.5 12 H3.5 Z" />
            <path d="M5 4 Q5 1.5 7 1.5 Q9 1.5 9 4" />
          </svg>
          <span className="text-[11px]">0</span>
        </IconButton>
      </div>
    </nav>
  );
}
