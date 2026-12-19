import ItemLink from "@/components/ItemLink";
import { Card, CardSpacer, CertificatePicture, OpenPicture, PhotoPicture } from "@/components/Card";
import { bodyText, metaText } from "@/components/Editorial";
import type { InfoItem, InfoPicture } from "@/data/research";
import { publicFile } from "@/lib/images";

/** A certificate whole on the light panel, or a photo filling the area. */
function Picture({ picture, sizes }: { picture: InfoPicture; sizes?: string }) {
  return picture.kind === "certificate" ? (
    <CertificatePicture src={picture.src} alt={picture.alt} sizes={sizes} />
  ) : (
    <PhotoPicture src={picture.src} alt={picture.alt} focus={picture.focus} sizes={sizes} />
  );
}

/**
 * One achievement as an equal card: its first picture on top, any others small
 * below it, then the text. A click on a picture opens it full size.
 */
export default function InfoCard({ item }: { item: InfoItem }) {
  const pictures = (item.pictures ?? []).filter((picture) => publicFile(picture.src));
  const [main, ...more] = pictures;

  return (
    <Card
      picture={
        main && (
          <OpenPicture href={main.src}>
            <Picture picture={main} />
          </OpenPicture>
        )
      }
    >
      {more.length > 0 && (
        <ul className="mb-2 grid grid-cols-4 gap-2">
          {more.map((picture) => (
            <li key={picture.src} className="relative aspect-[16/10] overflow-hidden rounded-md border border-border">
              <OpenPicture href={picture.src}>
                <Picture picture={picture} sizes="96px" />
              </OpenPicture>
            </li>
          ))}
        </ul>
      )}
      {item.label && <p className={metaText}>{item.label}</p>}
      <h3 className="text-title-md font-semibold text-balance">{item.title}</h3>
      {item.date && <p className={metaText}>{item.date}</p>}
      {item.detail && <p className={bodyText}>{item.detail}</p>}
      {item.description && <p className={bodyText}>{item.description}</p>}
      <CardSpacer />
      {(item.link || item.secondaryLink) && (
        <div className="flex flex-wrap gap-x-5">
          {item.link && <ItemLink label={item.link.label} href={item.link.href} context={item.title} />}
          {item.secondaryLink && (
            <ItemLink label={item.secondaryLink.label} href={item.secondaryLink.href} context={item.title} />
          )}
        </div>
      )}
    </Card>
  );
}
