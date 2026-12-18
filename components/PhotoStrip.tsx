import Image from "next/image";
import { imageSize } from "@/lib/images";

type Photo = { src: string; alt: string };

/** Small photos at their natural shape (never enlarged). Click opens the full picture. */
export default function PhotoStrip({ photos }: { photos: Photo[] }) {
  const available = photos
    .map((photo) => ({ ...photo, size: imageSize(photo.src) }))
    .filter((photo) => photo.size !== null);

  if (available.length === 0) return null;

  return (
    <ul className="mb-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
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
              sizes="240px"
              className="h-auto max-h-48 w-auto max-w-full rounded border border-border"
            />
            <span className="sr-only"> (opens full picture in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
