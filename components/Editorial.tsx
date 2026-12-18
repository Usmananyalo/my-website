import Link from "next/link";

// Shared pieces for the editorial pages (About, Ventures, Research).

/** Body text: 17–18px, about 65 characters per line (32em). */
export const bodyText =
  "max-w-[32em] text-[17px] leading-relaxed text-pretty text-muted md:text-lg";

/** Gap between sections: 56px on phones, 96px on desktop. */
export const sectionSpacing = "mt-14 md:mt-24";

/** Row layout: thin top border, narrow title column on the left. */
export const rowGrid =
  "grid gap-6 border-t border-border pt-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16";

/** Section title, the same size on every editorial section. */
export const rowTitle = "text-xl font-semibold tracking-tight md:text-lg";

const linkClass =
  "inline-block rounded font-medium text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** A link inside the site, in the accent colour. */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${linkClass} ${className}`}>
      {children}
    </Link>
  );
}

/** Section with a thin top border: title in a narrow left column, content on the right. One column on phones. */
export function Row({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`${sectionSpacing} ${rowGrid}`}
    >
      <h2 id={id} className={rowTitle}>
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Large page heading with an optional intro paragraph below. */
export function Intro({
  heading,
  text,
}: {
  heading: React.ReactNode;
  text?: string;
}) {
  return (
    <section className="pt-4 md:pt-12">
      <h1 className="max-w-4xl text-[2rem] leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {heading}
      </h1>
      {text && <p className={`mt-8 ${bodyText}`}>{text}</p>}
    </section>
  );
}
