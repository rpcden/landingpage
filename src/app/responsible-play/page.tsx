import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Responsible Play",
  description: "Guidance for enjoying poker responsibly in a recreational community.",
  alternates: { canonical: "/responsible-play" },
};

export default function ResponsiblePlayPage() {
  return (
    <LegalPage title="Responsible Play">
      <section>
        <h2>Recreational first</h2>
        <p>
          RPCDEN is meant for enjoyment and learning. {SITE.recreationalDisclosure}{" "}
          Treat poker as a pastime, not a way to solve money worries or earn
          income.
        </p>
      </section>

      <section>
        <h2>Healthy habits</h2>
        <ul>
          <li>Set time limits before you play or chat, and stick to them.</li>
          <li>Take regular breaks. Do not play when upset, tired or impaired.</li>
          <li>
            If any game involves points or chips, use them only as agreed in
            the community — not as a substitute for real-money gambling.
          </li>
          <li>Be honest about your experience level and eligibility.</li>
          <li>Step away if it stops being fun.</li>
        </ul>
      </section>

      <section>
        <h2>Adults only, and only where it&apos;s legal</h2>
        <p>
          RPCDEN is for people aged 18 and over. Rules about poker and online
          games differ by country and, in India, by state. Check the law where
          you live before you take part, including under current central and
          state rules.
        </p>
      </section>

      <section>
        <h2>If play or gaming feels out of control</h2>
        <p>
          Signs can include hiding how much you play, neglecting work or
          relationships, or feeling anxious when you cannot play. If this sounds
          familiar, talk to someone you trust or a qualified counsellor or
          health professional. In India, you can also reach national helplines
          for mental health support; verify current numbers with official
          sources.
        </p>
      </section>
    </LegalPage>
  );
}
