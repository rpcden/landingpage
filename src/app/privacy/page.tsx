import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How RPCDEN handles your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>What this site does</h2>
        <p>
          This site explains RPCDEN&apos;s free recreational poker community,
          asks whether you know how to play Poker, and whether you are an adult
          who is legally allowed to take part. If you choose to continue, it
          opens WhatsApp so you can message us. There are no accounts, sign-ups
          or forms on this site, and this site does not use a database.
        </p>
      </section>

      <section>
        <h2>What we collect on this site</h2>
        <p>
          We do not ask for your name, phone number or any other personal
          details here. Your answers to the questions on the page are not saved
          on our servers. Our hosting provider may keep standard technical logs
          (such as IP address, device type and pages requested) for security and
          to keep the site running.
        </p>
      </section>

      <section>
        <h2>Optional analytics (Meta Pixel)</h2>
        <p>
          When a Meta Pixel is configured, we show a consent banner before
          loading it. Only if you choose Accept do we load the Meta Pixel,
          which may set cookies and receive event names such as a page visit or
          a button choice. We do not send personal information you type on this
          site through the Pixel — there are no such fields. If you choose
          Decline, the Pixel is not loaded and buffered events are discarded.
        </p>
        <p>
          Your choice is stored in your browser. Use &quot;Cookie choices&quot;
          in the footer to change your decision, or clear this site&apos;s data
          in your browser settings. If you previously accepted, Meta may retain
          cookies until you clear them or use Meta&apos;s ad settings; declining
          stops further events from our site.
        </p>
      </section>

      <section>
        <h2>WhatsApp</h2>
        <p>
          When you open WhatsApp, you leave this site. WhatsApp handles your
          data under its own terms and privacy policy. Anything you send in the
          chat, including your phone number, is shared with us and used to
          reply. Do not send sensitive financial or identity documents unless
          you intend to share them with us.
        </p>
      </section>

      <section>
        <h2>India</h2>
        <p>
          If you are in India, privacy and data-protection rules may apply to
          how we and our providers process information. This policy is a
          transparency summary, not legal advice. Ask us on WhatsApp if you have
          questions about your data.
        </p>
      </section>

      <section>
        <h2>Changes and questions</h2>
        <p>
          We may update this policy from time to time. The date at the top shows
          when it last changed. For questions, message us on WhatsApp after
          joining through the site.
        </p>
      </section>
    </LegalPage>
  );
}
