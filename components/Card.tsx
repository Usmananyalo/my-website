import Image from "next/image";
import { focusRing } from "@/components/Editorial";
import { getImageSize, publicFile } from "@/lib/images";

// Equal cards from docs/home-design-v2.html, used on the homepage, /projects
// and /achievements: a 16:10 picture on top, then the text, with the last
// lines (technologies, links) pushed to the bottom so cards in a row line up.

/** Cards in a row: as many 225px columns as fit (homepage). */
export const autoCardGrid = "grid gap-6 grid-cols-[repeat(auto-fit,minmax(min(100%,225px),1fr))]";

/** Cards in a row: 3 on wide screens, 2 on tablets, 1 on phones (/projects, /achievements). */
export const cardGrid = "grid gap-6 split:grid-cols-2 lg:grid-cols-3";

/** `sizes` for a picture that fills a card. */
export const cardSizes = "(min-width: 1240px) 384px, (min-width: 1024px) 31vw, (min-width: 700px) 46vw, 92vw";

export function Card({
  picture,
  compact = false,
  children,
}: {
  /** Fills the 16:10 area at the top. */
  picture?: React.ReactNode;
  /** Tighter text area, for certificates. */
  compact?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-border bg-card">
      {picture && <div className="relative aspect-[16/10] overflow-hidden">{picture}</div>}
      <div className={`flex flex-1 flex-col ${compact ? "gap-1.5 px-6 pt-5 pb-3.5" : "gap-2 px-6 pt-[22px] pb-4"}`}>
        {children}
      </div>
    </article>
  );
}

/** Pushes what follows to the bottom of the card. */
export function CardSpacer() {
  return <div aria-hidden="true" className="flex-1" />;
}

/** A certificate shown whole on the light panel, with a soft shadow. */
export async function CertificatePicture({ src, alt, sizes = cardSizes }: { src: string; alt: string; sizes?: string }) {
  const file = publicFile(src);
  const size = file ? await getImageSize(file) : null;
  if (!file || !size) return null;
  return (
    <div className="flex size-full items-center justify-center bg-panel">
      <Image
        src={file}
        alt={alt}
        width={size.width}
        height={size.height}
        sizes={sizes}
        className="h-[84%] w-auto max-w-[90%] rounded-[3px] object-contain shadow-card-certificate"
      />
    </div>
  );
}

/** A photo filling the area; `focus` (CSS object-position) keeps faces in view. */
export function PhotoPicture({ src, alt, focus, sizes = cardSizes }: { src: string; alt: string; focus?: string; sizes?: string }) {
  if (!publicFile(src)) return null;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover"
      style={focus ? { objectPosition: focus } : undefined}
    />
  );
}

/** Wraps a picture in a link that opens the full picture in a new tab. */
export function OpenPicture({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`absolute inset-0 block transition-opacity hover:opacity-90 ${focusRing} focus-visible:-outline-offset-4`}
    >
      {children}
      <span className="sr-only"> (opens full picture in a new tab)</span>
    </a>
  );
}
