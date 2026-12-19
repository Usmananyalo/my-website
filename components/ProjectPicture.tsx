import Image from "next/image";
import type { Project } from "@/data/projects";
import { findImage, getImageSize } from "@/lib/images";

/** Offsets from the top of the panel, so the phones sit at different heights. */
const phoneOffsets = ["mt-[7%]", "mt-[15%]"];

/** Frame widths: [minimum window width, frame width], widest first; the last has no minimum. */
export type FrameWidths = [number | null, string][];

/** `sizes` for a picture that fills `share` of the frame's width. */
function sizesFor(widths: FrameWidths, share: number) {
  return widths
    .map(([min, width]) => `${min ? `(min-width: ${min}px) ` : ""}calc(${width} * ${share})`)
    .join(", ");
}

/**
 * A project's picture in a 16:11 frame with rounded corners. Phone screens
 * stand side by side on a navy panel; a website screenshot sits on a light panel.
 * `widths` says how wide the frame is shown, for `sizes`.
 */
export default async function ProjectPicture({
  project,
  widths,
}: {
  project: Project;
  widths: FrameWidths;
}) {
  const frame = "flex aspect-[16/11] w-full overflow-hidden rounded-frame";

  const screens = (
    await Promise.all(
      (project.phoneScreens ?? []).map(async (screen) => {
        const src = findImage(screen.image);
        const size = src ? await getImageSize(src) : null;
        return src && size ? { ...screen, src, size } : null;
      }),
    )
  ).filter((screen) => screen !== null);

  if (screens.length > 0) {
    return (
      <div className={`${frame} items-start justify-center gap-[5%] bg-navy`}>
        {screens.map((screen, i) => (
          <Image
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            width={screen.size.width}
            height={screen.size.height}
            sizes={sizesFor(widths, 0.38)}
            className={`h-auto w-[38%] rounded-2xl shadow-screen ${phoneOffsets[i % phoneOffsets.length]}`}
          />
        ))}
      </div>
    );
  }

  const imageSrc = project.image ? findImage(project.image) : null;
  const size = imageSrc ? await getImageSize(imageSrc) : null;
  if (imageSrc && size) {
    return (
      <div className={`${frame} items-center justify-center bg-panel`}>
        <Image
          src={imageSrc}
          alt={project.imageAlt ?? `Screenshot of ${project.name}`}
          width={size.width}
          height={size.height}
          sizes={sizesFor(widths, 0.86)}
          className="h-auto w-[86%] rounded-lg shadow-screen-soft"
        />
      </div>
    );
  }

  return null;
}

/** `sizes` for a phone screen in a card: 37% of the card. */
const cardPhoneSizes = "(min-width: 1240px) 142px, (min-width: 1024px) 12vw, (min-width: 700px) 17vw, 34vw";
const cardSizes = "(min-width: 1240px) 384px, (min-width: 1024px) 31vw, (min-width: 700px) 46vw, 92vw";

/**
 * A project's picture filling a card's 16:10 area: phone screens on navy, or a
 * screenshot from its top left corner. Without a picture, the project's name
 * on a navy panel.
 */
export async function ProjectCardPicture({ project }: { project: Project }) {
  const screens = (
    await Promise.all(
      (project.phoneScreens ?? []).map(async (screen) => {
        const src = findImage(screen.image);
        const size = src ? await getImageSize(src) : null;
        return src && size ? { ...screen, src, size } : null;
      }),
    )
  ).filter((screen) => screen !== null);

  if (screens.length > 0) {
    return (
      <div className="flex size-full items-start justify-center gap-[5%] bg-navy">
        {screens.map((screen, i) => (
          <Image
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            width={screen.size.width}
            height={screen.size.height}
            sizes={cardPhoneSizes}
            className={`h-auto w-[37%] rounded-[11px] shadow-card-phone ${i % 2 === 0 ? "mt-[7%]" : "mt-[14%]"}`}
          />
        ))}
      </div>
    );
  }

  const imageSrc = project.image ? findImage(project.image) : null;
  if (imageSrc) {
    return (
      <div className={`size-full ${project.imageBackground ?? "bg-panel"}`}>
        <Image
          src={imageSrc}
          alt={project.imageAlt ?? `Screenshot of ${project.name}`}
          fill
          sizes={cardSizes}
          className="object-cover object-left-top"
        />
      </div>
    );
  }

  return (
    // The name is also the card title, so screen readers skip this copy.
    <div aria-hidden="true" className="flex size-full items-center justify-center bg-navy px-6 text-center">
      <p className="text-title-card font-semibold text-balance text-on-navy">{project.name}</p>
    </div>
  );
}
