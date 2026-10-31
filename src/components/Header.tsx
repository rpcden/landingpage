import { Spade } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
      <Link
        href="/"
        aria-label="RPCDEN home"
        className="inline-flex items-center gap-2.5"
      >
        <Spade
          className="size-5 text-gold"
          fill="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <span className="font-display text-lg font-semibold tracking-[0.3em] text-paper">
          RPCDEN
        </span>
      </Link>
      <span
        className="rounded-full border border-gold/50 px-2.5 py-0.5 text-xs font-semibold tracking-wider text-gold"
        aria-label="Adults only, 18 plus"
      >
        18+
      </span>
    </header>
  );
}
