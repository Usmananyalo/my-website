import Link from "next/link";
import { publicFile } from "@/lib/images";

type ItemLinkProps = {
  label: string;
  href: string;
  /** What the link is about, read by screen readers. */
  context: string;
  className?: string;
};

const linkClass =
  "self-start rounded font-medium text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Links to a page of this site (e.g. "/projects") open in the same tab.
 * Files and other sites open in a new tab; files in public/ are hidden if missing.
 */
export default function ItemLink({ label, href, context, className = "" }: ItemLinkProps) {
  const isPage = href.startsWith("/") && !/\.[a-z0-9]+$/i.test(href);
  if (isPage) {
    return (
      <Link href={href} className={`${linkClass} ${className}`}>
        {label}
        <span className="sr-only">: {context}</span>
      </Link>
    );
  }

  const target = href.startsWith("/") ? publicFile(href) : href;
  if (!target) return null;

  return (
    <a
      href={target}
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkClass} ${className}`}
    >
      {label}
      <span className="sr-only">: {context} (opens in a new tab)</span>
    </a>
  );
}
