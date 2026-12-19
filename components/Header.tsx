"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { focusRing } from "@/components/Editorial";
import { navLinks, siteName } from "@/data/site";

/** Navigation links wrap onto additional rows as the available width narrows. */
export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-border bg-background">
      <div className="container-page">
        <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-x-8 py-3">
          <Link
            href="/"
            className={`inline-flex min-h-11 items-center rounded-sm text-[17px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-accent ${focusRing}`}
          >
            {siteName}
          </Link>

          <ul className="flex flex-wrap gap-x-[clamp(16px,2vw,28px)]">
            {navLinks.map((link) => {
              const current = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-sm text-[15px] transition-colors ${
                      current ? "font-semibold text-accent" : "text-foreground hover:text-accent"
                    } ${focusRing}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
