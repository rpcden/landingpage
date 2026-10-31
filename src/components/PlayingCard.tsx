import { Club, Diamond, Heart, Spade } from "lucide-react";

const SUITS = {
  spade: Spade,
  heart: Heart,
  diamond: Diamond,
  club: Club,
} as const;

export type Suit = keyof typeof SUITS;

function Index({ rank, suit }: { rank: string; suit: Suit }) {
  const Icon = SUITS[suit];
  return (
    <span className="flex flex-col items-center leading-none text-gold">
      <span className="font-display text-lg font-semibold">{rank}</span>
      <Icon className="mt-0.5 size-3" fill="currentColor" strokeWidth={1.5} />
    </span>
  );
}

export function PlayingCard({
  rank,
  suit,
  className = "",
}: {
  rank: string;
  suit: Suit;
  className?: string;
}) {
  const Icon = SUITS[suit];
  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[5/7] w-[92px] rounded-[10px] border border-gold/70 bg-linear-to-br from-[#12241d] to-[#0a100e] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.85),0_0_26px_-10px_rgba(0,200,150,0.5)] before:pointer-events-none before:absolute before:inset-1 before:rounded-[7px] before:border before:border-gold/20 ${className}`}
    >
      <span className="absolute top-1 left-1.5">
        <Index rank={rank} suit={suit} />
      </span>
      <Icon
        className="absolute top-1/2 left-1/2 size-9 -translate-x-1/2 -translate-y-1/2 text-jade/90"
        fill="currentColor"
        strokeWidth={1}
      />
      <span className="absolute right-1.5 bottom-1 rotate-180">
        <Index rank={rank} suit={suit} />
      </span>
    </div>
  );
}
