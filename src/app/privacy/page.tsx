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
          This site asks whether you know how to play Poker and whether you are
          an adult who is legally allowed to take part. If you are, it opens a
          WhatsApp chat with us. There are no accounts, sign-ups or forms, and
          this site does not use a database.
        </p>
      </section>

      <section>
        <h2>What we collect on this site</h2>
        <p>
          We do not ask for your name, phone number or any other personal
          details here. Your answers to the questions on the page are not saved.
          Our hosting provider may keep standard technical logs (such as IP
          address, device type and pages requested) for security and to keep
          the site running.
        </p>
      </section>

      <section>
        <h2>Optional analytics</h2>
        <p>
          If analytics is switched on, we show a consent banner. Only if you
          choose Accept do we load the Meta Pixel. It may set cookies and sends
          simple events to Meta, such as a page visit or a button choice. If you
          choose Decline, it is never loaded. Your choice is stored in your
          browser, and you can reset it by clearing this site&apos;s data in
          your browser settings.
        </p>
      </section>

      <section>
        <h2>WhatsApp</h2>
        <p>
          When you continue, you leave this site and open WhatsApp. WhatsApp
          handles your data under its own terms and privacy policy. Anything
          you send us in the chat, including your phone number, is shared with
          us and used to reply to you.
        </p>
      </section>

      <section>
        <h2>Changes and questions</h2>
        <p>
          We may update this policy from time to time. The date at the top shows
          when it last changed. For questions, message us on WhatsApp.
        </p>
      </section>
    </LegalPage>
  );
}
