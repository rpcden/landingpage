import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the RPCDEN website and community.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <section>
        <h2>What RPCDEN is</h2>
        <p>
          RPCDEN is a community for people who enjoy poker strategy,
          recreational gameplay and learning together. This website explains
          that activity and, if you qualify, helps you start a WhatsApp
          conversation with our team. {SITE.recreationalDisclosure}
        </p>
        <p>
          Nothing on this site is an offer of gambling services, betting,
          investment, or guaranteed winnings. Community discussions and
          recreational games are subject to the rules we share in chat.
        </p>
      </section>

      <section>
        <h2>Using this site</h2>
        <p>
          By using this site you agree to these terms. The site is a
          qualification step before a WhatsApp conversation. It is not a
          contract to provide any particular game, prize, or outcome.
        </p>
      </section>

      <section>
        <h2>Who can continue</h2>
        <ul>
          <li>You must be 18 or older.</li>
          <li>
            You must be legally allowed to take part under the laws where you
            live. In India, rules can differ by state and may change; you are
            responsible for checking them, including under the Promotion and
            Regulation of Online Gaming Act, 2025 and related rules as they
            apply to you.
          </li>
          <li>
            You should already know how to play Poker. This experience is not
            designed for complete beginners.
          </li>
        </ul>
        <p>
          Selecting &quot;Yes, I know how to play Poker&quot; or ticking the
          eligibility box does not by itself establish legal eligibility. Your
          confirmations must be truthful. We may stop a conversation if they
          turn out not to be.
        </p>
      </section>

      <section>
        <h2>Regulatory status</h2>
        <p>
          Unless we publish verified documentation on this site, RPCDEN is not
          represented as licensed, registered, authorised or approved by any
          regulator or by Meta. Whether registration or recognition is required
          for your activity depends on facts and law — obtain professional
          legal advice in India before advertising or operating.
        </p>
      </section>

      <section>
        <h2>Availability</h2>
        <p>
          We may change, pause or stop this site or community access at any
          time. We do not promise that it will always be available or free of
          errors.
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
          from using this site or relying on its content. These terms are not
          legal advice.
        </p>
      </section>
    </LegalPage>
  );
}
