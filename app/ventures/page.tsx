import type { Metadata } from "next";
import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import { PageHeader, Section, SectionHeading, bodyText, metaText, rowLine } from "@/components/Editorial";
import { getImageSize, publicFile } from "@/lib/images";
import { pageDescriptions } from "@/data/site";
import { ventureGroups, ventures, venturesPage, type Venture } from "@/data/ventures";

export const metadata: Metadata = {
  title: "Ventures",
  description: pageDescriptions.ventures,
};

async function VentureEntry({ venture, label }: { venture: Venture; label: string }) {
  const imageSrc = venture.image ? publicFile(venture.image.src) : null;
  const size = imageSrc ? await getImageSize(imageSrc) : null;
  const meta = [label, venture.role, venture.dates].filter(Boolean).join(" · ");

  return (
    <li className={`grid gap-3 py-6 ${rowLine} md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-wide`}>
      <div className="flex min-w-0 flex-col gap-1">
        <p className={metaText}>{meta}</p>
        <h3 className="text-title-md font-semibold">{venture.name}</h3>
        <p className={metaText}>
          Status: <span className="font-medium text-foreground">{venture.status}</span>
        </p>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-3">
        <p className={bodyText}>{venture.summary}</p>
        {venture.image && imageSrc && size && (
          <Image
            src={imageSrc}
            alt={venture.image.alt}
            width={size.width}
            height={size.height}
            sizes={`(min-width: 768px) ${Math.min(size.width, 640)}px, 100vw`}
            className="h-auto w-full max-w-[40rem] rounded-frame border border-border"
            style={{ maxWidth: Math.min(size.width, 640) }}
          />
        )}
        {venture.link && <ItemLink label={venture.link.label} href={venture.link.href} context={venture.name} />}
      </div>
    </li>
  );
}

export default function VenturesPage() {
  const groups = ventureGroups
    .map((group) => ({
      ...group,
      items: ventures.filter((venture) => venture.type === group.type),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <PageHeader title="Ventures" intro={venturesPage.intro} />

      {groups.map((group, index) => (
        <Section
          key={group.type}
          tone={index % 2 === 0 ? "soft" : "white"}
          labelledBy={`${group.type}-heading`}
        >
          <SectionHeading id={`${group.type}-heading`}>{group.title}</SectionHeading>
          <ul className="mt-4">
            {group.items.map((venture) => (
              <VentureEntry key={venture.name} venture={venture} label={group.label} />
            ))}
          </ul>
        </Section>
      ))}

      <Section tone="accent" id="exploring" labelledBy="exploring-heading">
        <div className="flex flex-wrap gap-x-wide gap-y-7">
          <div className="min-w-0 flex-[2_1_320px]">
            <SectionHeading id="exploring-heading">{venturesPage.exploring.title}</SectionHeading>
          </div>
          <div className="min-w-0 flex-[3_1_460px]">
            <ul className="border-t border-on-accent-line">
              {venturesPage.exploring.areas.map((area) => (
                <li key={area} className="border-b border-on-accent-line py-4 text-title-sm">
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-body text-on-accent-muted">{venturesPage.exploring.note}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
