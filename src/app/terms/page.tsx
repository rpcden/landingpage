import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the RPCDEN website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <section>
        <h2>Using this site</h2>
        <p>
          By using this site you agree to these terms. This site is a short
          qualification step before a WhatsApp conversation with us. It is not an
          offer of any product, and nothing here promises prizes, winnings or
          any particular outcome.
        </p>
      </section>

      <section>
        <h2>Who can continue</h2>
        <ul>
          <li>You must be 18 or older.</li>
          <li>
            You must be legally allowed to take part under the laws where you
            live. Rules differ between countries and regions, and you are
            responsible for checking them.
          </li>
          <li>
            You must already know how to play Poker. This experience is not
            designed for beginners.
          </li>
        </ul>
        <p>
          Confirming these points when asked must be truthful. We may stop a
          conversation if they turn out not to be.
        </p>
      </section>

      <section>
        <h2>Availability</h2>
        <p>
          We may change, pause or stop this site at any time. We do not promise
          that it will always be available or free of errors.
        </p>
      </section>

      <section>
        <h2>Third-party services</h2>
        <p>
          WhatsApp and Meta are run by other companies. Their terms apply when
          you use them, and we are not responsible for their services.
        </p>
      </section>

      <section>
        <h2>Liability</h2>
        <p>
          To the extent the law allows, we are not liable for losses that come
          from using this site or relying on its content.
        </p>
      </section>
    </LegalPage>
  );
}
