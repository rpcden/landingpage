import Link from "next/link";
import { CookiePreferences } from "@/components/CookiePreferences";
import { SITE } from "@/lib/config";

const LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/responsible-play", label: "Responsible Play" },
] as const;

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-6 pb-8 text-xs text-mist">
      <p className="mx-auto mb-4 max-w-2xl text-center text-[0.7rem] leading-relaxed text-mist/90">
        {SITE.recreationalDisclosure} RPCDEN is not represented as licensed,
        registered or Meta-approved unless we publish verified proof on this
        site.
      </p>
      <div className="flex flex-col items-center gap-3 border-t border-gold/10 pt-5 sm:flex-row sm:justify-between">
        <p>
          {SITE.name} © {SITE.year}
        </p>
        <nav aria-label="Legal">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block py-2 transition-colors hover:text-paper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookiePreferences />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
