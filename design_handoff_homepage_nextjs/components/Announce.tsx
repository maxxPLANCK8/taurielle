/**
 * Slim top announcement bar. Sits above the nav on every page.
 */
export default function Announce() {
  return (
    <div className="flex items-center justify-between gap-6 bg-onyx-deep border-b border-line-soft px-7 sm:px-12 lg:px-24 py-[11px] text-[10.5px] uppercase tracking-label text-ivory-dim">
      <span>BEAUTY. POWER. HERITAGE.</span>
      <span className="hidden sm:block w-px h-3 bg-line-soft" />
      <span>COMPLIMENTARY SHIPPING ON ORDERS $150+</span>
    </div>
  );
}
