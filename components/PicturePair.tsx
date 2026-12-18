import type { CSSProperties } from "react";
import Image from "next/image";
import { getImageSize } from "@/lib/images";

type Picture = { src: string; alt: string };

/**
 * Pictures side by side at the same height on wider screens, stacked on phones.
 * Each keeps its natural shape (no stretching or cropping). Click opens the full picture.
 */
export default async function PicturePair({ pictures }: { pictures: Picture[] }) {
  const withSizes = await Promise.all(
    pictures.map(async (picture) => ({ ...picture, size: await getImageSize(picture.src) })),
  );
  const available = withSizes.filter((picture) => picture.size !== null);

  if (available.length === 0) return null;

  return (
    <ul className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start">
      {available.map((picture) => {
        const { width, height } = picture.size!;
        // Widths in proportion to each shape, so the heights match.
        const style = { "--ratio": width / height } as CSSProperties;
        return (
          <li key={picture.src} className="min-w-0 sm:[flex:var(--ratio)_1_0%]" style={style}>
            <a
              href={picture.src}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Image
                src={picture.src}
                alt={picture.alt}
                width={width}
                height={height}
                sizes="(min-width: 768px) 300px, 100vw"
                className="h-auto w-full rounded border border-border"
              />
              <span className="sr-only"> (opens full picture in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
