# Handoff: Taurielle — Homepage (Next.js + Tailwind)

## Overview
Production-ready scaffold for the **Taurielle** luxury brand homepage — a cinematic, warm, dark, intentionally-spaced landing page for a luxury African lifestyle house.

Brand promise: **Beauty. Power. Heritage.** Not flashy — deeply refined. Reference influences: Axel Vervoordt, Loro Piana, African luxury.

## About the Design Files
This bundle is a **runnable Next.js + Tailwind project**, not just documentation. The components have been ported from the original HTML prototype (see `/reference/index.html` and `/reference/styles.css`) into idiomatic React + Tailwind. Treat them as a starting point — feel free to refactor into the codebase's existing patterns (e.g. shadcn primitives, a different image component, a CMS-driven content layer). The exact colors, typography, spacing, image grade, and layout are the authoritative reference.

If you replace `<img>` with `next/image`, keep the `.img-frame` wrapper — the warm color grade is applied through it.

## Fidelity
**High-fidelity (hifi).** Colors, type, spacing, image color-grading, and interaction states are all final. The reference HTML in `/reference/` is the pixel-perfect source of truth; this scaffold mirrors it.

## Quickstart
```bash
cd design_handoff_homepage_nextjs
npm install
npm run dev
```
Open <http://localhost:3000>. You should see the full homepage rendered exactly as in `/reference/index.html`.

## File Map
```
design_handoff_homepage_nextjs/
├── app/
│   ├── layout.tsx          Cormorant Garamond + Inter loaded via next/font
│   ├── page.tsx            Composes the 6 homepage sections
│   └── globals.css         Image-grade primitive, link-arrow, scroll-tag, hero vignette
├── components/
│   ├── BrandMark.tsx       Alchemical monogram SVG (reused in nav + footer)
│   ├── Announce.tsx        Top announcement bar
│   ├── Nav.tsx             Top nav — left links / center brand / right links + icons
│   ├── Hero.tsx            Full-screen cinematic hero
│   ├── Philosophy.tsx      Light split section ("Design is emotional.")
│   ├── OurWorld.tsx        6-tile category grid
│   ├── FeaturedRow.tsx     3-col: featured project | image | newsletter
│   └── Footer.tsx          Dark footer with brand, links, ambient image
├── public/images/          All homepage imagery (10 files, see Assets)
├── reference/              Original HTML + CSS — the pixel-perfect source
├── tailwind.config.ts      Color, font, letter-spacing tokens
├── package.json
├── next.config.mjs
├── postcss.config.mjs
└── tsconfig.json
```

## Sections (in render order)

### 1. Announce
Single horizontal bar above the nav. Black background (`onyx-deep`), ivory-dim 10.5px uppercase text with 0.28em tracking. Two phrases separated by a 1×12px vertical divider.

### 2. Nav (renders inside the Hero section so it sits over the image)
- Grid: `1fr | auto | 1fr` — left links / centered brand / right links + icons
- Left: Design Services ⌄, Shop ⌄, Our World ⌄
- Center: alchemical SVG monogram + wordmark `TAURIELLE` (Cormorant 22px, tracking 0.42em — note the `pl-[0.42em]` to optically center the letter-spaced word)
- Right: Journal, About, Contact + search/account/cart icon buttons (1.1 stroke)
- Hover state: link color shifts to `gold` (#C9A96E), 250ms

### 3. Hero
- Full-viewport (`min-h-screen`)
- Background: `/images/hero.png` (dark candlelit interior). Filter: `brightness(0.95) contrast(1.02) saturate(0.95)` — image is already graded, so we don't crush it
- Vignette overlay: radial darkening at the corners + top/bottom edge darkening for nav legibility
- Eyebrow "Welcome to Taurielle" (Inter 11px, 0.42em tracking)
- Headline "BEAUTY YOU / LIVE IN." — Cormorant Garamond light, `clamp(56px, 7vw, 104px)`, line-height 0.98
- Italic sub: "A luxury design house where interiors, rituals, and heritage become a way of living." (Cormorant 19px italic, max-width 460px)
- CTA: bordered ivory button "Discover Our World" → `#our-world`. Hover fills ivory, text becomes onyx
- Vertical "Scroll to Explore" label rotated -90° on the left edge

### 4. Philosophy
- Two-column light section (ivory background, onyx text)
- Left col: eyebrow "Our Philosophy", headline "Design is / *emotional.*" (mix of regular + italic), body copy max-w 360px, link-arrow "Learn Our Story"
- Right col: full-bleed art-directed image (`/images/philosophy.png` — warm arched alcove with vase). Uses `.img-frame.raw` to skip the global color grade since the image is pre-graded
- Stacks on `<lg`

### 5. Our World
- Centered header: "Our World" (Cormorant 36px tracking 0.32em, uppercase) + thin 48px gold divider underneath
- 6 category tiles in a `lg:grid-cols-6` grid (3 on tablet, 2 on mobile), aspect-ratio `0.78/1`, gap 18px
- Each tile: image + bottom-aligned overlay (uppercase name + italic tag + gold arrow). Hover: gentle ken-burns zoom + arrow slides right 8px
- Categories (in order): Interior Design · Curated Spaces / Home Decor · Timeless Objects / Beauty & Ritual · Sensory Luxury / Adornment · Wear Your Heritage / Cultural Living · Heritage in Every Detail / Atmosphere · Scent. Energy. Presence.

### 6. Featured Row
- 3 columns on `lg`: featured project card | image | newsletter
- Left card (`bg-onyx-soft`): eyebrow "Featured Project", display heading "THE / SANCTUARY", short paragraph, link-arrow "View Project"
- Middle: full-bleed `/images/sanctuary.png` (twilight architectural exterior)
- Right card (`bg-ivory text-onyx`): eyebrow "Join Our World", headline, short paragraph, email-capture form. Submit changes button to "Thank you" (handled in client component)
- Stacks vertically on `<lg`

### 7. Footer
- `bg-onyx-deep` with thin gold line top border
- 5-column grid on `lg`: brand block | Explore | Customer Care | Contact | ambient image
- Ambient image sits flush against the page bottom and right edge (negative margins)
- Bottom rule + centered copyright bar

## Design Tokens

### Colors (also in `tailwind.config.ts`)
| Token | Hex | Usage |
|---|---|---|
| `onyx` | `#1A1A1A` | Base background |
| `onyx-soft` | `#221F1C` | Featured card |
| `onyx-deep` | `#121110` | Announce, Footer |
| `ivory` | `#F5F0E8` | Primary text on dark; bg of light sections |
| `ivory-dim` | `#E8E0D2` | Secondary text |
| `gold` | `#C9A96E` | Accent — dividers, hover, eyebrows |
| `gold-soft` | `#B8985F` | — reserved |
| `forest` | `#3B4A3F` | — reserved (palette only) |
| `taupe` | `#8C7B6B` | — reserved |
| `plum` | `#5C3D4E` | — reserved |
| `rose` | `#C4907A` | — reserved |
| `smoke` | `#4A5F72` | — reserved |
| `clay` | `#8B5E3C` | Multiply overlay on images |

### Lines
- `line`: `rgba(201, 169, 110, 0.28)` — gold dividers
- `line-soft`: `rgba(245, 240, 232, 0.10)` — ivory dividers

### Typography
- **Serif** — Cormorant Garamond (300, 400, 500 + italic 300/400). Loaded via `next/font` and exposed as `--font-serif`. Use for ALL headlines and the wordmark.
- **Sans** — Inter (300, 400, 500). Exposed as `--font-sans`. Body weight is 300 (light). Labels use 400.

### Letter-spacing scale
| Token | Value | Usage |
|---|---|---|
| `tracking-chip` | `0.24em` | Nav links |
| `tracking-label` | `0.28em` | Eyebrows, buttons, announce |
| `tracking-eyebrow` | `0.32em` | Smallest 10px eyebrows |
| `tracking-wordmark` | `0.42em` | TAURIELLE wordmark, hero eyebrow |

### Headline sizes (all use Cormorant Garamond 300/400)
- Hero h1: `clamp(56px, 7vw, 104px)`, line-height 0.98
- Philosophy h2: `clamp(48px, 5vw, 76px)`, line-height 1.0
- Our World h2: `clamp(28px, 2.5vw, 36px)` (uppercase, 0.32em)
- Featured card h3: `clamp(32px, 3.2vw, 44px)`
- Newsletter h3: `clamp(28px, 2.6vw, 36px)`

### Spacing
- Page horizontal padding: `clamp(28px, 6vw, 96px)` — written in CSS as `--pad-x`; in this scaffold it's expressed as `px-7 sm:px-12 lg:px-24` for simplicity
- Section vertical padding: `py-32` (120px) for primary, `py-20` (80px) tight

### Image color grade (the brand's signature treatment)
Every `<img>` inside `.img-frame` gets:
```css
filter: brightness(0.58) contrast(1.08) saturate(0.72) sepia(0.30) hue-rotate(-6deg);
```
Plus a multi-stop clay/onyx multiply overlay via `::before`. This is what makes mismatched Unsplash photos look unified and cinematic.

**Opt-out**: add `.raw` class to `.img-frame` when the source is already perfectly art-directed (all current homepage images are art-directed). The `.raw` modifier reduces the filter to a gentle `brightness(0.96) contrast(1.02) saturate(0.98)` and disables the multiply overlay.

## Interactions & Behavior

- **Nav links**: hover → color `gold`, 250ms ease
- **CTA buttons** (bordered): hover → fill ivory/gold, text inverts, 350ms
- **Image hover** (`.hover` modifier): 1.4s ken-burns scale 1.0 → 1.05
- **Category arrow** (`→`): hover → translateX 8px, 350ms
- **Link-arrow**: hover → underline arrow grows from 36px → 54px width, 300ms
- **Newsletter form**: client-side `useState`, prevents default, button label → "Thank you" (replace with real submit handler — POST to your ESP)

## Assets

All assets live in `public/images/` and are referenced as `/images/<name>.png`:

| File | Used in |
|---|---|
| `hero.png` | Hero background — dark candlelit interior |
| `philosophy.png` | Philosophy right column — warm arched alcove with vase |
| `interior-design.png` | Our World tile 1 |
| `home-decor.png` | Our World tile 2 — two dark bronze vessels |
| `beauty.png` | Our World tile 3 — Taurielle perfume bottle (branded) |
| `adornment.png` | Our World tile 4 — brass filigree pendant |
| `cultural.png` | Our World tile 5 — spice & vessel still life |
| `atmosphere.png` | Our World tile 6 — candle & vessels still life |
| `sanctuary.png` | Featured Row middle column — twilight residence exterior |
| `footer.png` | Footer ambient image — vase, bowl, candle still life |

All images are user-supplied art-directed shots, already graded to the brand aesthetic. Tiles using these set `<div class="img-frame raw">`.

## Responsive Notes
- The HTML reference targets 1440px design width with mobile fallbacks at 1100px and 640px
- This scaffold uses Tailwind's default breakpoints (`sm` 640, `md` 768, `lg` 1024, `xl` 1280) — verify all breakpoints against the reference before shipping
- The grid drops to 3-up at `sm`, 2-up at base (no breakpoint)
- The featured row stacks at `<lg`
- The Philosophy split stacks at `<lg`
- Footer image column hides at `<lg`

## What's NOT in this scaffold (sibling pages)
The full brand site also includes **Shop, Journal, About, Design Services, Contact** pages. They share this scaffold's components (Announce, Nav, Footer, image grade, type scale, colors). When porting them, you'll be able to lift the entire `components/` and `app/globals.css` as-is — just add new page files under `app/shop/page.tsx`, etc.

See the reference HTML in the original project (or ask the design team) for those pages.

## Open Questions for Engineering
- Should the Newsletter submit hit Klaviyo / Mailchimp / your own endpoint?
- Should we use `next/image` for `public/images/*`? The `.img-frame` filter chain works either way, but `next/image` will give you LCP wins for `hero.png`
- The brand mark SVG (`BrandMark.tsx`) is hand-rolled. If marketing has a vector version, swap it in
- The cart icon shows static "0" — wire to your cart state
- Right-side nav icons (search / account / cart) are inert — wire to your existing flows
