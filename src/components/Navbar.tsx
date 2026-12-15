"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LangToggle, useLang } from "@/lib/i18n";
import { profile } from "@/data/profile";

const links = [
  { href: "/", label: { zh: "關於我", en: "About" } },
  { href: "/interests", label: { zh: "興趣", en: "Interests" } },
  { href: "/projects", label: { zh: "作品集", en: "Projects" } },
  { href: "/experiences", label: { zh: "更多經歷", en: "Experience" } },
];

export default function Navbar() {
  const { t } = useLang();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-y-2 px-6 py-4">
        <Link
          href="/"
          className="whitespace-nowrap font-serif text-base font-semibold hover:text-accent"
        >
          {profile.displayName}
        </Link>
        <LangToggle className="sm:order-last" />
        <ul className="flex w-full gap-4 sm:ml-auto sm:mr-6 sm:w-auto whitespace-nowrap text-sm text-muted sm:gap-6">
          {links.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`border-b-2 pb-0.5 transition-colors ${
                    isActive
                      ? "border-accent text-accent"
                      : "border-transparent hover:border-accent/40 hover:text-accent"
                  }`}
                >
                  {t(link.label)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
