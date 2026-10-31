type Variant = "emerald" | "onyx" | "gold";

const PALETTE: Record<Variant, { body: string; spot: string; ring: string }> = {
  emerald: { body: "#063D2E", spot: "#D4AF37", ring: "#00C896" },
  onyx: { body: "#0C1210", spot: "#00C896", ring: "#D4AF37" },
  gold: { body: "#B8962E", spot: "#080B0A", ring: "#F1DC8A" },
};

export function PokerChip({
  variant = "emerald",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  const { body, spot, ring } = PALETTE[variant];
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="50" cy="50" r="48" fill={body} stroke={ring} strokeWidth="1.5" />
      {/* 10 edge spots: circumference of r=41 is ~257.6, so 12.88 x 20 */}
      <circle
        cx="50"
        cy="50"
        r="41"
        fill="none"
        stroke={spot}
        strokeWidth="9"
        strokeDasharray="12.88 12.88"
      />
      <circle cx="50" cy="50" r="31" fill={body} stroke={ring} strokeWidth="1.5" />
      <circle
        cx="50"
        cy="50"
        r="25"
        fill="none"
        stroke={ring}
        strokeWidth="0.75"
        strokeOpacity="0.6"
      />
      <path
        d="M50 37 L53.5 46.5 L63 50 L53.5 53.5 L50 63 L46.5 53.5 L37 50 L46.5 46.5 Z"
        fill={ring}
      />
    </svg>
  );
}
