"use client";

import { focusRing } from "@/components/Editorial";

/** Key in localStorage; read before paint by the script in app/layout.tsx. */
const storageKey = "theme";

/**
 * Switches between light and dark and remembers the choice. Both icons are in
 * the page and CSS shows the right one, so nothing changes during hydration:
 * a moon in light mode, a sun in dark mode.
 */
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Storage unavailable (e.g. private mode): the choice lasts for this page only.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark"
      className={`inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-button border border-border bg-card text-foreground transition-colors hover:bg-background-soft ${focusRing}`}
    >
      <svg aria-hidden="true" className="size-[19px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
      </svg>
      <svg aria-hidden="true" className="hidden size-[19px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}
