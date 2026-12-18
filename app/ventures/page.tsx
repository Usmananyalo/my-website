import type { Metadata } from "next";
import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import PageTitle from "@/components/PageTitle";
import { Row, bodyText } from "@/components/Editorial";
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
    <li className="py-8 first:pt-0 last:pb-0">
      <h3 className="text-xl font-semibold">{venture.name}</h3>
      <p className="mt-1 text-sm text-muted">{meta}</p>
      <p className="mt-1 text-sm text-muted">
        Status: <span className="font-medium text-foreground">{venture.status}</span>
      </p>
      <p className={`mt-3 ${bodyText}`}>{venture.summary}</p>
      {venture.image && imageSrc && size && (
        <Image
          src={imageSrc}
          alt={venture.image.alt}
          width={size.width}
          height={size.height}
          sizes={`(min-width: 768px) ${Math.min(size.width, 640)}px, 100vw`}
          className="mt-6 h-auto w-full max-w-[40rem] rounded border border-border"
          style={{ maxWidth: Math.min(size.width, 640) }}
        />
      )}
      {venture.link && (
        <ItemLink
          label={venture.link.label}
          href={venture.link.href}
          context={venture.name}
          className="mt-4 inline-block"
        />
      )}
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
      <PageTitle>Ventures</PageTitle>
      <p className={`mt-4 ${bodyText}`}>{venturesPage.intro}</p>

      {groups.map((group) => (
        <Row key={group.type} id={`${group.type}-heading`} title={group.title}>
          <ul className="divide-y divide-border">
            {group.items.map((venture) => (
              <VentureEntry key={venture.name} venture={venture} label={group.label} />
            ))}
          </ul>
        </Row>
      ))}

      <Row id="exploring-heading" title={venturesPage.exploring.title}>
        <ul className="space-y-2 text-[17px] leading-relaxed text-foreground md:text-lg">
          {venturesPage.exploring.areas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
        <p className={`mt-6 ${bodyText}`}>{venturesPage.exploring.note}</p>
      </Row>
    </>
  );
}
