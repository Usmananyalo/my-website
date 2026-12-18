import Image from "next/image";
import { getImageSize } from "@/lib/images";

type Photo = { src: string; alt: string };

/** Photos are at most 192px tall (max-h-48). */
const maxHeight = 192;

/** Small photos at their natural shape (never enlarged). Click opens the full picture. */
export default async function PhotoStrip({
  photos,
  className = "mb-6",
}: {
  photos: Photo[];
  /** Spacing around the strip. */
  className?: string;
}) {
  const withSizes = await Promise.all(
    photos.map(async (photo) => ({ ...photo, size: await getImageSize(photo.src) })),
  );
  const available = withSizes.filter((photo) => photo.size !== null);

  if (available.length === 0) return null;

  return (
    <ul className={`${className} flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap`}>
      {available.map((photo) => (
        <li key={photo.src} className="max-w-full">
          <a
            href={photo.src}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.size!.width}
              height={photo.size!.height}
              // Shown width, so landscape photos stay sharp.
              sizes={`${Math.round(
                Math.min(photo.size!.width, (maxHeight * photo.size!.width) / photo.size!.height),
              )}px`}
              className="h-auto max-h-48 w-auto max-w-full rounded border border-border"
            />
            <span className="sr-only"> (opens full picture in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
