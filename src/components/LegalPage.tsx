import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/config";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main id="main" className="relative z-0 flex-1 px-5 pb-12">
      <article className="mx-auto w-full max-w-2xl rounded-2xl border border-gold/20 bg-[#0c1412]/85 p-6 sm:p-10">
        <Link
          href="/"
          className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm text-mist transition-colors hover:text-paper"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to RPCDEN
        </Link>
        <h1 className="font-display text-3xl font-semibold text-gold sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-mist">
          Last updated: {SITE.legalUpdated}
        </p>
        <div className="mt-8 space-y-8 text-[0.95rem] leading-relaxed text-paper/85 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-paper [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </main>
  );
}
