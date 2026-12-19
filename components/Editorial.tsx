import Image from "next/image";
import Link from "next/link";

// Shared pieces for every page, following docs/home-design-v2.html and
// docs/about-design.html. Sizes and colours come from the tokens in app/globals.css.

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Body text, 17px. */
export const bodyText = "text-body text-pretty";

/** Small grey text: labels, dates, technologies. */
export const metaText = "text-meta text-muted";

/** Thin line above a row in a list. */
export const rowLine = "border-t border-border";

const tones = {
  white: "bg-background",
  soft: "bg-background-soft",
  accent: "bg-navy text-on-navy",
};

export type Tone = keyof typeof tones;

/** A full-width band with the page column inside. */
export function Section({
  tone = "white",
  id,
  labelledBy,
  className = "py-section",
  children,
}: {
  tone?: Tone;
  id?: string;
  /** Id of the section's heading. */
  labelledBy?: string;
  /** Padding; a normal section by default. */
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-4 ${tones[tone]} ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/** Section heading. */
export function SectionHeading({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h2 id={id} className={`text-h2 font-semibold text-balance ${className}`}>
      {children}
    </h2>
  );
}

/**
 * Two columns: a narrow one on the left (usually the heading) and a wider one
 * on the right. One column below the `split` width (700px).
 */
export function Split({
  aside,
  children,
  className = "gap-y-7",
}: {
  aside: React.ReactNode;
  children: React.ReactNode;
  /** Gap between the columns once they wrap. */
  className?: string;
}) {
  return (
    <div className={`grid gap-x-wide split:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${className}`}>
      <div className="flex min-w-0 flex-col gap-2">{aside}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Heading at the top of a page, with optional intro text below. */
export function PageHeader({
  title,
  intro,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Section className="pt-[clamp(36px,4.5vw,64px)] pb-[clamp(36px,4.5vw,60px)]">
      <h1 className="text-display font-semibold text-balance">{title}</h1>
      {intro && <div className="mt-[22px] flex max-w-[600px] flex-col gap-3 text-intro text-pretty">{intro}</div>}
      {children}
    </Section>
  );
}

export const linkClass = `inline-flex min-h-11 items-center rounded-sm text-[16px] font-medium text-accent underline decoration-1 underline-offset-[5px] transition-colors hover:decoration-2 hover:text-accent-hover ${focusRing}`;

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

/**
 * Underlined link. Pages of this site use client-side navigation; other sites
 * open in a new tab.
 */
export function TextLink({
  href,
  children,
  className = "",
  srContext,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Extra words for screen readers, e.g. what the link is about. */
  srContext?: string;
}) {
  const extra = srContext ? <span className="sr-only">: {srContext}</span> : null;
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={`${linkClass} ${className}`}>
        {children}
        {extra}
      </Link>
    );
  }
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${linkClass} ${className}`}>
        {children}
        {srContext ? <span className="sr-only">: {srContext} (opens in a new tab)</span> : <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <a href={href} className={`${linkClass} ${className}`}>
      {children}
      {extra}
    </a>
  );
}

const buttons = {
  /** Navy button. */
  solid: `border border-navy bg-navy text-on-navy hover:bg-navy-hover ${focusRing}`,
  /** Bordered button on the page background. */
  secondary: `border border-border bg-card text-foreground hover:bg-background-soft ${focusRing}`,
  /** White button on navy. */
  light:
    "bg-paper text-ink hover:bg-light-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-navy",
  /** Outlined button on navy. */
  outline:
    "border border-on-navy-line text-on-navy hover:bg-on-navy/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-navy",
};

export function Button({
  href,
  variant = "solid",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof buttons;
  className?: string;
  children: React.ReactNode;
}) {
  const classes = `inline-flex min-h-[50px] items-center rounded-button px-6 text-[16px] font-medium transition-colors ${buttons[variant]} ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}

/** A row in a list: a title, grey text below it, and an optional link on the right. */
export function ListRow({
  title,
  text,
  action,
  children,
}: {
  title: React.ReactNode;
  text?: React.ReactNode;
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-0.5 py-4 ${rowLine}`}>
      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-[3px]">
        <h3 className="text-title-sm font-semibold">{title}</h3>
        {text && <p className={metaText}>{text}</p>}
        {children}
      </div>
      {action}
    </div>
  );
}

/** A photo cropped to a fixed shape, with rounded corners. */
export function FramedPhoto({
  src,
  alt,
  ratio = "aspect-[4/3]",
  sizes,
  className = "",
  imageClassName = "",
  preload = false,
}: {
  src: string;
  alt: string;
  /** Tailwind aspect-ratio class. */
  ratio?: string;
  sizes: string;
  className?: string;
  /** e.g. a colour filter. */
  imageClassName?: string;
  preload?: boolean;
}) {
  return (
    <div className={`relative w-full overflow-hidden rounded-frame ${ratio} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover ${imageClassName}`}
        preload={preload}
      />
    </div>
  );
}
