import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import { focusRing, metaText, rowLine } from "@/components/Editorial";
import type { ExperienceItem } from "@/data/experience";
import { getImageSize, publicFile } from "@/lib/images";

/** Every preview has the same frame: 240px wide, 4:3. The whole picture shows inside it. */
async function PhotoPreview({ photo }: { photo: NonNullable<ExperienceItem["photo"]> }) {
  const src = publicFile(photo.src);
  const size = src ? await getImageSize(src) : null;
  if (!src || !size) return null;

  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      className={`block aspect-[4/3] w-full max-w-60 overflow-hidden rounded-frame border border-border bg-panel p-2 transition-opacity hover:opacity-90 ${focusRing}`}
    >
      <Image
        src={src}
        alt={photo.alt}
        width={size.width}
        height={size.height}
        sizes="240px"
        className="h-full w-full object-contain"
      />
      <span className="sr-only"> (opens full picture in a new tab)</span>
    </a>
  );
}

/**
 * Rows with a thin line above each: role, then "Organisation, dates" in grey.
 * A row with a photo has the text on the left and the photo on the right
 * when the list is at least 32rem wide; otherwise the photo is below the text.
 */
export default function ExperienceList({
  items,
  showDescriptions = false,
}: {
  items: ExperienceItem[];
  showDescriptions?: boolean;
}) {
  return (
    <ul className="@container">
      {items.map((item) => (
        <li
          key={`${item.role}-${item.organization}`}
          className={`grid gap-4 py-5 ${rowLine} ${item.photo ? "@lg:grid-cols-[minmax(0,1fr)_15rem] @lg:items-start @lg:gap-8" : ""}`}
        >
          <div className="flex min-w-0 flex-col gap-[3px]">
            <h3 className="text-title-sm font-semibold">{item.role}</h3>
            <p className={metaText}>{[item.organization, item.dates].filter(Boolean).join(", ")}</p>
            {showDescriptions && item.description && (
              <p className="mt-1.5 max-w-[40em] text-base leading-[1.6] text-pretty">{item.description}</p>
            )}
            {showDescriptions && item.link && (
              <ItemLink label={item.link.label} href={item.link.href} context={`${item.role}, ${item.organization}`} />
            )}
          </div>
          {item.photo && <PhotoPreview photo={item.photo} />}
        </li>
      ))}
    </ul>
  );
}
