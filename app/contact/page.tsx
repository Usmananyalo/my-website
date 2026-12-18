import type { Metadata } from "next";
import { pageDescriptions } from "@/data/site";
import PageTitle from "@/components/PageTitle";
import { contact, socialLinks } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: pageDescriptions.contact,
};

const links = [
  { label: "Email", href: `mailto:${contact.email}`, text: contact.email },
  ...socialLinks.map((link) => ({
    ...link,
    text: link.href.replace(/^https:\/\/(www\.)?/, ""),
  })),
];

export default function ContactPage() {
  return (
    <>
      <PageTitle>Contact</PageTitle>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground">
        {contact.intro}
      </p>
      <p className="mt-3 max-w-xl text-lg leading-relaxed text-foreground">
        {contact.note}
      </p>

      <dl className="mt-8 max-w-2xl border-b border-border">
        {links.map((link) => (
          <div
            key={link.label}
            className="flex flex-col gap-1 border-t border-border py-5 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <dt className="font-semibold sm:w-32 sm:shrink-0">{link.label}</dt>
            <dd className="min-w-0">
              <a
                href={link.href}
                className="rounded break-all text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {link.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
