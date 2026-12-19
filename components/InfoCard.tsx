import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import PhotoStrip from "@/components/PhotoStrip";
import PicturePair from "@/components/PicturePair";
import { FramedPhoto, bodyText, metaText, rowLine } from "@/components/Editorial";
import type { InfoItem } from "@/data/research";
import { getImageSize, publicFile } from "@/lib/images";

/** A certificate on a light panel, like a website screenshot on /projects. */
async function Certificate({ src, alt }: { src: string; alt: string }) {
  const file = publicFile(src);
  const size = file ? await getImageSize(file) : null;
  if (!file || !size) return null;
  return (
    <div className="mb-6 flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-frame bg-panel">
      <Image
        src={file}
        alt={alt}
        width={size.width}
        height={size.height}
        sizes="(min-width: 1240px) 500px, (min-width: 768px) 40vw, 80vw"
        className="h-auto max-h-[86%] w-auto max-w-[86%] rounded-sm shadow-screen-soft"
      />
    </div>
  );
}

/** One achievement, with a thin line above. A `feature` photo makes it span the full row. */
export default function InfoCard({ item }: { item: InfoItem }) {
  const feature = item.feature && publicFile(item.feature.src) ? item.feature : null;

  return (
    <li
      className={`flex min-w-0 flex-col pt-6 ${rowLine} ${
        feature ? "gap-6 md:col-span-2 md:flex-row md:items-start md:gap-wide" : ""
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        {item.image && <Certificate src={item.image.src} alt={item.image.alt} />}
        {item.pictures && <PicturePair pictures={item.pictures} />}
        {item.photos && <PhotoStrip photos={item.photos} />}
        {item.label && <p className={metaText}>{item.label}</p>}
        <h3 className={`text-title-md font-semibold text-balance ${item.label ? "mt-1" : ""}`}>{item.title}</h3>
        {item.date && <p className={`mt-1 ${metaText}`}>{item.date}</p>}
        {item.detail && <p className={`mt-3 ${bodyText}`}>{item.detail}</p>}
        {item.description && <p className={`mt-3 ${bodyText}`}>{item.description}</p>}
        {(item.link || item.secondaryLink) && (
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {item.link && <ItemLink label={item.link.label} href={item.link.href} context={item.title} />}
            {item.secondaryLink && (
              <ItemLink label={item.secondaryLink.label} href={item.secondaryLink.href} context={item.title} />
            )}
          </div>
        )}
      </div>
      {feature && (
        <div className="w-full md:w-2/5 md:max-w-[480px] md:shrink-0">
          <FramedPhoto
            src={feature.src}
            alt={feature.alt}
            sizes="(min-width: 768px) 480px, 92vw"
            imageClassName="saturate-[.85] contrast-[1.04]"
          />
        </div>
      )}
    </li>
  );
}
