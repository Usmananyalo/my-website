import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import { bodyText, focusRing, metaText, rowLine } from "@/components/Editorial";
import type { InfoItem, InfoPicture } from "@/data/research";
import { publicFile } from "@/lib/images";

/** Width of a card's large picture, for `sizes`: 3, 2 or 1 cards per row. */
const largeSizes = "(min-width: 1240px) 360px, (min-width: 1024px) 30vw, (min-width: 700px) 45vw, 92vw";

/**
 * A picture in a 4:3 frame. A certificate shows whole on the soft background;
 * a photo fills the frame. A click opens the full picture.
 */
function Frame({ picture, sizes }: { picture: InfoPicture; sizes: string }) {
  const certificate = picture.kind === "certificate";
  return (
    <a
      href={picture.src}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative block aspect-[4/3] overflow-hidden rounded-frame border border-border bg-background-soft transition-opacity hover:opacity-90 ${focusRing}`}
    >
      <Image
        src={picture.src}
        alt={picture.alt}
        fill
        sizes={sizes}
        className={certificate ? "object-contain p-[6%]" : "object-cover"}
        style={!certificate && picture.focus ? { objectPosition: picture.focus } : undefined}
      />
      <span className="sr-only"> (opens full picture in a new tab)</span>
    </a>
  );
}

/** One achievement: its pictures (the first large, the rest small below it), then the text. */
export default function InfoCard({ item }: { item: InfoItem }) {
  const pictures = (item.pictures ?? []).filter((picture) => publicFile(picture.src));
  const [main, ...more] = pictures;

  return (
    <li className={`flex min-w-0 flex-col pt-6 ${rowLine}`}>
      {main && <Frame picture={main} sizes={largeSizes} />}
      {more.length > 0 && (
        <ul className="mt-3 grid grid-cols-4 gap-3">
          {more.map((picture) => (
            <li key={picture.src}>
              <Frame picture={picture} sizes="120px" />
            </li>
          ))}
        </ul>
      )}
      <div className={`flex flex-col ${main ? "mt-5" : ""}`}>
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
    </li>
  );
}
