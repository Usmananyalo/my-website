import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import PhotoStrip from "@/components/PhotoStrip";
import PicturePair from "@/components/PicturePair";
import type { InfoItem } from "@/data/research";
import { getImageSize, publicFile } from "@/lib/images";

export default async function InfoCard({ item }: { item: InfoItem }) {
  const imageSrc = item.image ? publicFile(item.image.src) : null;
  const featureSize = item.feature ? await getImageSize(item.feature.src) : null;
  const wide = item.feature && featureSize;

  return (
    <li
      className={`flex min-w-0 flex-col rounded-lg border border-border p-6 md:p-8 ${
        wide ? "gap-6 md:col-span-2 md:flex-row md:items-start md:gap-10" : ""
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        {item.image && imageSrc && (
          <div className="relative mb-6 aspect-[1600/1132] overflow-hidden rounded border border-border bg-background-soft">
            <Image
              src={imageSrc}
              alt={item.image.alt}
              fill
              sizes="(min-width: 768px) 500px, 100vw"
              className="object-contain"
            />
          </div>
        )}
        {item.pictures && <PicturePair pictures={item.pictures} />}
        {item.photos && <PhotoStrip photos={item.photos} />}
        {item.label && <p className="text-sm text-muted">{item.label}</p>}
        <h3
          className={`text-xl font-semibold leading-snug ${item.label ? "mt-3" : ""}`}
        >
          {item.title}
        </h3>
        {item.date && <p className="mt-2 text-sm text-muted">{item.date}</p>}
        {item.detail && (
          <p className="mt-3 leading-relaxed text-foreground">{item.detail}</p>
        )}
        {item.description && (
          <p className="mt-3 leading-relaxed text-foreground">{item.description}</p>
        )}
        {item.link && (
          <ItemLink
            label={item.link.label}
            href={item.link.href}
            context={item.title}
            className="mt-4"
          />
        )}
      </div>
      {wide && (
        <Image
          src={item.feature!.src}
          alt={item.feature!.alt}
          width={featureSize.width}
          height={featureSize.height}
          sizes={`(min-width: 768px) ${featureSize.width}px, 100vw`}
          className="h-auto w-full rounded border border-border md:w-2/5 md:shrink-0"
          style={{ maxWidth: featureSize.width }}
        />
      )}
    </li>
  );
}
