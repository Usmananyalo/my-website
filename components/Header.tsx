"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { focusRing } from "@/components/Editorial";
import ThemeToggle from "@/components/ThemeToggle";
import { headerName, navLinks } from "@/data/site";

/**
 * Name, links and the theme button, as in docs/home-design-v2.html. Below
 * 800px the links are behind a Menu button and open as a list under the bar.
 */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="border-b border-border bg-background">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-x-6 py-[13px]">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={`inline-flex min-h-11 items-center rounded-sm text-[18px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-accent ${focusRing}`}
          >
            {headerName}
          </Link>

          <nav
            id={menuId}
            aria-label="Main"
            className={`${open ? "block" : "hidden"} order-last w-full pb-2 nav:order-none nav:block nav:w-auto nav:pb-0`}
          >
            <ul className="flex flex-col nav:flex-row nav:flex-wrap nav:gap-x-[clamp(14px,1.9vw,26px)]">
              {navLinks.map((link) => {
                const current = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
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

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((o) => !o)}
              className={`inline-flex min-h-11 cursor-pointer items-center rounded-button border border-border bg-card px-4 text-[15px] font-medium text-foreground transition-colors hover:bg-background-soft nav:hidden ${focusRing}`}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
