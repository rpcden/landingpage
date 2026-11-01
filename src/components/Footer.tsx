import Link from "next/link";
import { SITE } from "@/lib/config";

const LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/responsible-play", label: "Responsible Play" },
] as const;

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-6 pb-8 text-xs text-mist">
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
          </ul>
        </nav>
      </div>
    </footer>
  );
}
