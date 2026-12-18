import Image from "next/image";
import Link from "next/link";

// Shared pieces for the editorial pages (Home, About, Ventures, Research).

/** Body text: dark, 17–18px, about 65 characters per line (32em). Grey is only for dates and small labels. */
export const bodyText =
  "max-w-[32em] text-[17px] leading-relaxed text-pretty text-foreground md:text-lg";

/** Gap between sections: 32px on phones, 48px on desktop. */
export const sectionSpacing = "mt-8 md:mt-12";

/** Title column on the left, content on the right. One column on phones. */
export const rowColumns =
  "grid gap-4 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16";

/** How a section is separated from the one above it. */
export const sectionStyles = {
  /** Thin border above, with a gap. */
  line: `${sectionSpacing} border-t border-border pt-6 md:pt-8`,
  /** No border, white. For alternating with `band`. */
  plain: "py-8 md:py-10",
  /** Soft grey background across the full window width. */
  band: "bg-background-soft py-8 md:py-10 shadow-[0_0_0_100vmax_var(--color-background-soft)] [clip-path:inset(0_-100vmax)]",
};

export type SectionStyle = keyof typeof sectionStyles;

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

/** Section: title in a narrow left column, content on the right. One column on phones. */
export function Row({
  id,
  title,
  variant = "line",
  children,
}: {
  id: string;
  title: string;
  variant?: SectionStyle;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`${sectionStyles[variant]} ${rowColumns}`}>
      <h2 id={id} className={rowTitle}>
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/**
 * Large page heading with an optional intro paragraph and content below
 * (e.g. buttons). With a photo: text on the left, photo on the right at 4:5,
 * cropped to head and shoulders; the photo goes below the text on phones.
 */
export function Intro({
  heading,
  text,
  photo,
  className = "",
  children,
}: {
  heading: React.ReactNode;
  text?: string;
  photo?: { src: string; alt: string } | null;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={`grid items-center gap-8 pt-2 md:pt-4 ${
        photo ? "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-12 lg:gap-16" : ""
      } ${className}`}
    >
      <div className="min-w-0">
        <h1 className="max-w-4xl text-[2rem] leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {heading}
        </h1>
        {text && <p className={`mt-5 ${bodyText}`}>{text}</p>}
        {children}
      </div>

      {photo && (
        <div className="relative aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-lg border border-border bg-background-soft md:max-w-none">
          {/* Zoomed slightly so the frame shows head and shoulders. */}
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1200px) 370px, (min-width: 768px) 33vw, 320px"
            className="origin-[50%_13%] scale-[1.35] object-cover"
            priority
          />
        </div>
      )}
    </section>
  );
}
