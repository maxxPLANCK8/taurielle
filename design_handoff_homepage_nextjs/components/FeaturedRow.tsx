"use client";

import { useState } from "react";

/**
 * Three-column row: Featured Project card | image | Newsletter signup.
 * Stacks on mobile.
 */
export default function FeaturedRow() {
  return (
    <section className="grid lg:grid-cols-[1fr_1.4fr_1fr] bg-onyx border-t border-line-soft">
      {/* Featured Project card */}
      <div className="bg-onyx-soft flex flex-col justify-between px-8 lg:px-12 py-16 border-r border-line-soft">
        <div>
          <div className="text-[10px] tracking-eyebrow uppercase text-ivory-dim">
            Featured Project
          </div>
          <h3
            className="font-serif font-normal mt-4 leading-none"
            style={{
              fontSize: "clamp(32px, 3.2vw, 44px)",
              letterSpacing: "0.01em",
            }}
          >
            THE
            <br />
            SANCTUARY
          </h3>
          <p className="text-[14px] text-ivory-dim max-w-[280px] mt-5 leading-[1.7]">
            A residence that embodies calm, warmth, and intentional living — a
            study in heritage materials and quiet luxury.
          </p>
        </div>
        <a
          href="/services#sanctuary"
          className="link-arrow text-ivory mt-8"
        >
          View Project <span className="arrow" />
        </a>
      </div>

      {/* Image */}
      <div className="relative min-h-[340px]">
        <div className="img-frame raw w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/sanctuary.png"
            alt="The Sanctuary residence at twilight"
          />
        </div>
      </div>

      {/* Newsletter */}
      <Newsletter />
    </section>
  );
}

function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-ivory text-onyx flex flex-col justify-between px-8 lg:px-12 py-16 border-l border-line-soft">
      <div>
        <div className="text-[10px] tracking-eyebrow uppercase opacity-55">
          Join Our World
        </div>
        <h3
          className="font-serif font-normal mt-4 leading-[1.05]"
          style={{
            fontSize: "clamp(28px, 2.6vw, 36px)",
            letterSpacing: "0.005em",
          }}
        >
          Be the first to receive exclusives, design inspiration, and rituals.
        </h3>
        <p className="text-[14px] text-[#4a4239] mt-4 leading-[1.7] max-w-[280px]">
          Quiet emails. Roughly once a month. Unsubscribe any time.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="mt-9 grid grid-cols-[1fr_auto] border border-onyx/20 bg-white"
      >
        <input
          type="email"
          required
          placeholder="Enter your email"
          className="bg-transparent border-0 outline-0 px-4 py-3.5 text-[13px] font-light text-onyx placeholder:text-[#8a7e70]/70"
        />
        <button
          type="submit"
          className="bg-onyx text-ivory border-0 px-6 text-[10.5px] tracking-label uppercase hover:bg-gold hover:text-onyx transition-colors"
        >
          {submitted ? "Thank you" : "Subscribe"}
        </button>
      </form>
    </div>
  );
}
