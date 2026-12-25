import type { Metadata } from "next";
import { ListRow, PageHeader, Section, SectionHeading, Split, TextLink, bodyText } from "@/components/Editorial";
import { contact, socialLinks } from "@/data/contact";
import { pageDescriptions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/contact", title: "Contact", description: pageDescriptions.contact });

const links = [
  { label: "Email", href: `mailto:${contact.email}`, text: contact.email },
  ...socialLinks.map((link) => ({ ...link, text: link.href.replace(/^https:\/\/(www\.)?/, "") })),
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" intro={contact.intro} />
      <Section tone="soft" labelledBy="contact-options-heading">
        <Split aside={<SectionHeading id="contact-options-heading">Contact details</SectionHeading>}>
          <div>
            {links.map((link) => (
              <ListRow
                key={link.label}
                title={link.label}
                text={link.text}
                action={
                  <TextLink href={link.href}>
                    {link.label === "Email" ? "Send email" : "Visit profile"}
                  </TextLink>
                }
              />
            ))}
          </div>
          <p className={`mt-5 ${bodyText}`}>{contact.note}</p>
        </Split>
      </Section>
    </>
  );
}
