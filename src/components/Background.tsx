import { Club, Diamond, Heart } from "lucide-react";
import type { CSSProperties } from "react";
import { PokerChip } from "./PokerChip";

type DriftStyle = CSSProperties & { "--d": string; "--r": string };

function drift(left: string, top: string, d: string, r: string): DriftStyle {
  return { left, top, "--d": d, "--r": r };
}

/**
 * Static, pure-CSS backdrop: emerald glow, felt grain, a faint table rail and a
 * handful of slow-drifting chips and suits. No JavaScript, transform-only
 * animation, so it stays cheap on low-end phones.
 */
export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-5%,rgba(6,61,46,0.95),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_105%,rgba(6,61,46,0.55),transparent_70%)]" />
      <div className="felt absolute inset-0 opacity-[0.07] mix-blend-screen" />

      {/* Table rail */}
      <div className="absolute top-[44%] left-1/2 h-[112vh] w-[170vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-gold/[0.12]" />
      <div className="absolute top-[44%] left-1/2 h-[98vh] w-[152vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-jade/[0.08]" />

      {/* Drifting chips and suits */}
      <div className="drift absolute" style={drift("5%", "20%", "13s", "-12deg")}>
        <PokerChip variant="emerald" className="size-11 opacity-60" />
      </div>
      <div className="drift absolute" style={drift("83%", "58%", "15s", "10deg")}>
        <PokerChip variant="gold" className="size-14 opacity-50" />
      </div>
      <div
        className="drift absolute hidden sm:block"
        style={drift("13%", "78%", "11s", "6deg")}
      >
        <PokerChip variant="onyx" className="size-10 opacity-60" />
      </div>
      <div className="drift absolute" style={drift("86%", "17%", "17s", "8deg")}>
        <Heart className="size-7 text-gold/15" fill="currentColor" strokeWidth={0} />
      </div>
      <div className="drift absolute" style={drift("9%", "56%", "14s", "-6deg")}>
        <Diamond className="size-6 text-jade/15" fill="currentColor" strokeWidth={0} />
      </div>
      <div
        className="drift absolute hidden sm:block"
        style={drift("78%", "82%", "16s", "-8deg")}
      >
        <Club className="size-8 text-gold/15" fill="currentColor" strokeWidth={0} />
      </div>

      {/* Edge vignette keeps focus on the centre column */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(8,11,10,0.75)_100%)]" />
    </div>
  );
}
