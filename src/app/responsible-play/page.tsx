import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Responsible Play",
  description: "Guidance for playing Poker responsibly.",
  alternates: { canonical: "/responsible-play" },
};

export default function ResponsiblePlayPage() {
  return (
    <LegalPage title="Responsible Play">
      <section>
        <h2>Play for enjoyment</h2>
        <p>
          Poker should be a pastime, not a way to make money or solve money
          worries. If it stops being enjoyable, step away.
        </p>
      </section>

      <section>
        <h2>Healthy habits</h2>
        <ul>
          <li>Decide your time and spending limits before you start, and keep to them.</li>
          <li>Only use money you can comfortably afford to lose.</li>
          <li>Never try to win back losses.</li>
          <li>Take regular breaks, and never play when upset, tired or drinking.</li>
          <li>Keep track of how much time you spend.</li>
        </ul>
      </section>

      <section>
        <h2>Adults only, and only where it&apos;s legal</h2>
        <p>
          RPCDEN is for people aged 18 and over. Rules about Poker differ by
          country and region, so check the law where you live before you take
          part.
        </p>
      </section>

      <section>
        <h2>If it stops feeling in your control</h2>
        <p>
          Signs include hiding how much you play, borrowing to play, or feeling
          anxious when you can&apos;t. If this sounds familiar, talk to someone
          you trust or a qualified counsellor or health professional. Asking for
          help early makes a difference.
        </p>
      </section>
    </LegalPage>
  );
}
