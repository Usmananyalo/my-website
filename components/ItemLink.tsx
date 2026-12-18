import { publicFile } from "@/lib/images";

type ItemLinkProps = {
  label: string;
  href: string;
  /** What the link is about, read by screen readers. */
  context: string;
  className?: string;
};

/** Opens in a new tab. Links to files in public/ are hidden if the file is missing. */
export default function ItemLink({ label, href, context, className = "" }: ItemLinkProps) {
  const target = href.startsWith("/") ? publicFile(href) : href;
  if (!target) return null;

  return (
    <a
      href={target}
      target="_blank"
      rel="noopener noreferrer"
      className={`self-start rounded font-medium text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      {label}
      <span className="sr-only">: {context} (opens in a new tab)</span>
    </a>
  );
}
