import { Hand } from "@/components/Hand";
import { Qualifier } from "@/components/Qualifier";
import { SITE } from "@/lib/config";

export default function Home() {
  return (
    <main
      id="main"
      className="relative z-0 flex flex-1 flex-col items-center px-5 pt-2 pb-12"
    >
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <Hand />
        <h1 className="mt-6 text-balance bg-linear-to-b from-[#f6e7a8] via-gold to-[#9b7a1a] bg-clip-text font-display text-[clamp(2rem,9.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[0.06em] text-transparent">
          Welcome to RPCDEN
        </h1>
        <p className="mt-3 font-display text-lg text-paper/90 sm:text-xl">
          {SITE.tagline}
        </p>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-paper/80 sm:text-base">
          {SITE.description}
        </p>
        <p
          className="mt-4 rounded-xl border border-gold/25 bg-white/[0.03] px-4 py-3 text-left text-xs leading-relaxed text-mist sm:text-sm"
          role="note"
        >
          {SITE.recreationalDisclosure}
        </p>
        <p className="mt-4 text-sm text-mist">
          Before we continue, we have one quick question.
        </p>
      </div>
      <Qualifier />
    </main>
  );
}
