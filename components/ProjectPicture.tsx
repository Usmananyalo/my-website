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

/** True if the project has a picture to show. */
export function hasPicture(project: Project) {
  return Boolean(
    project.phoneScreens?.some((screen) => findImage(screen.image)) ||
      (project.image && findImage(project.image)),
  );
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
      <div className={`${frame} items-start justify-center gap-[5%] bg-accent`}>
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
