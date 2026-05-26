import Link from "next/link";
import BrandMark from "./BrandMark";

const Social = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <a
    href="#"
    aria-label={label}
    className="w-4 h-4 text-ivory-dim hover:text-gold transition-colors"
  >
    {children}
  </a>
);

export default function Footer() {
  return (
    <footer className="bg-onyx-deep border-t border-line-soft px-7 sm:px-12 lg:px-24 pt-[72px]">
      <div className="grid grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr_1.4fr] gap-12 pb-14 pt-16">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <Link
            href="/"
            className="flex flex-col items-start gap-2 cursor-pointer"
          >
            <BrandMark />
            <span className="font-serif text-[18px] text-ivory tracking-wordmark pl-[0.42em]">
              TAURIELLE
            </span>
          </Link>
          <p className="text-[13px] leading-[1.7] text-ivory-dim max-w-[240px] mt-4">
            A luxury design house of beauty, heritage, and intentional living.
          </p>
          <div className="flex gap-4 mt-7">
            <Social label="Instagram">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="2" y="2" width="12" height="12" rx="3" />
                <circle cx="8" cy="8" r="3" />
                <circle cx="11.5" cy="4.5" r="0.7" fill="currentColor" />
              </svg>
            </Social>
            <Social label="Pinterest">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="8" cy="8" r="6.5" />
                <path d="M7 5 Q11 5 11 8 Q11 10.5 9 10.5 Q7.5 10.5 7.5 9 L6.5 13.5" />
              </svg>
            </Social>
            <Social label="TikTok">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M9 2 V10 Q9 12 7 12 Q5 12 5 10 Q5 8 7 8" />
                <path d="M9 2 Q9 4 11 5" />
              </svg>
            </Social>
            <Social label="Email">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="2" y="3.5" width="12" height="9" rx="0.5" />
                <path d="M2.5 4 L8 9 L13.5 4" />
              </svg>
            </Social>
          </div>
        </div>

        <FooterCol heading="Explore">
          <FooterLink href="/services">Design Services</FooterLink>
          <FooterLink href="/shop">Shop</FooterLink>
          <FooterLink href="/shop">Collections</FooterLink>
          <FooterLink href="/journal">Journal</FooterLink>
          <FooterLink href="/about">About Us</FooterLink>
        </FooterCol>

        <FooterCol heading="Customer Care">
          <FooterLink href="#">FAQ</FooterLink>
          <FooterLink href="#">Shipping &amp; Returns</FooterLink>
          <FooterLink href="#">Care Guide</FooterLink>
          <FooterLink href="#">Privacy Policy</FooterLink>
          <FooterLink href="#">Terms &amp; Conditions</FooterLink>
        </FooterCol>

        <FooterCol heading="Contact">
          <FooterLink href="mailto:hello@taurielle.com">
            hello@taurielle.com
          </FooterLink>
          <FooterLink href="#">United States ▾</FooterLink>
          <FooterLink href="tel:+10000000000">+1 (000) 000-0000</FooterLink>
        </FooterCol>

        {/* Ambient image — flush with footer bottom on large screens */}
        <div className="hidden lg:block relative self-end -mb-[72px] -mr-24 h-[200px]">
          <div className="img-frame raw h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/footer.png" alt="" />
          </div>
        </div>
      </div>

      <div className="border-t border-line-soft py-6 text-center text-[11px] tracking-[0.22em] uppercase text-ivory-dim opacity-70">
        © Taurielle 2026 · All rights reserved.
      </div>
    </footer>
  );
}

function FooterCol({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h5 className="text-[10.5px] tracking-eyebrow uppercase text-gold font-medium mb-5">
        {heading}
      </h5>
      <ul className="list-none flex flex-col gap-3 p-0">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        className="text-[13px] text-ivory-dim/85 hover:text-gold transition-colors"
      >
        {children}
      </a>
    </li>
  );
}
