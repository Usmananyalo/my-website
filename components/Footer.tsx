import { TextLink, metaText } from "@/components/Editorial";
import { footerLinks } from "@/data/contact";
import { siteName } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-[18px]">
          <p className={metaText}>© 2026 {siteName}</p>
          <ul className="flex gap-6">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <TextLink href={link.href}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
