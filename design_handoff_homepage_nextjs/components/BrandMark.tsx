/**
 * Taurielle alchemical monogram — the small mark beside the wordmark.
 * Circle with a cross on top and a horizontal line through the middle.
 */
export default function BrandMark({
  size = 26,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      width={size}
      height={size}
      className={className}
      aria-hidden
    >
      <circle cx="16" cy="17" r="9" stroke="#C9A96E" strokeWidth="0.9" />
      <line x1="16" y1="3" x2="16" y2="8" stroke="#C9A96E" strokeWidth="0.9" />
      <line
        x1="13"
        y1="5.5"
        x2="19"
        y2="5.5"
        stroke="#C9A96E"
        strokeWidth="0.9"
      />
      <line
        x1="6"
        y1="17"
        x2="26"
        y2="17"
        stroke="#C9A96E"
        strokeWidth="0.6"
        opacity="0.9"
      />
      <circle cx="16" cy="17" r="1.1" fill="#C9A96E" />
    </svg>
  );
}
