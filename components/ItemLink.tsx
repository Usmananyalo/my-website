import { TextLink, linkClass } from "@/components/Editorial";
import { publicFile } from "@/lib/images";

type ItemLinkProps = {
  label: string;
  href: string;
  /** What the link is about, read by screen readers. */
  context: string;
  className?: string;
};

/**
 * A link about one item. Pages of this site open in the same tab; files and
 * other sites open in a new tab. Files in public/ are hidden if missing.
 */
export default function ItemLink({ label, href, context, className = "self-start" }: ItemLinkProps) {
  const isFile = href.startsWith("/") && /\.[a-z0-9]+$/i.test(href);

  if (isFile) {
    const file = publicFile(href);
    if (!file) return null;
    return (
      <a href={file} target="_blank" rel="noopener noreferrer" className={`${linkClass} ${className}`}>
        {label}
        <span className="sr-only">: {context} (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <TextLink href={href} srContext={context} className={className}>
      {label}
    </TextLink>
  );
}
