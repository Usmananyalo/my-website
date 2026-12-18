import Image from "next/image";
import type { Project } from "@/data/projects";
import { findImage } from "@/lib/images";

/** True if the project has a picture to show. */
export function hasPicture(project: Project) {
  return Boolean(
    (project.phoneScreen && findImage(project.phoneScreen)) || (project.image && findImage(project.image)),
  );
}

/**
 * A project's picture, always 16:10 with a thin border. A phone-width screen
 * is shown as a phone on a navy panel; otherwise the screenshot fills the frame.
 */
export default function ProjectPicture({
  project,
  sizes,
  small = false,
  priority = false,
}: {
  project: Project;
  /** `sizes` for a full-frame screenshot. */
  sizes: string;
  small?: boolean;
  priority?: boolean;
}) {
  const alt = project.imageAlt ?? `Screenshot of ${project.name}`;
  const phoneSrc = project.phoneScreen ? findImage(project.phoneScreen) : null;
  const imageSrc = project.image ? findImage(project.image) : null;
  const frame = "relative aspect-[16/10] overflow-hidden rounded-md border border-border";

  if (phoneSrc) {
    return (
      <div className={`${frame} flex items-center justify-center bg-accent`}>
        <div
          className={`relative aspect-[396/900] h-[86%] overflow-hidden bg-background shadow-lg ${
            small ? "rounded-md border-2" : "rounded-[1.25rem] border-[5px]"
          } border-foreground`}
        >
          <Image
            src={phoneSrc}
            alt={alt}
            fill
            sizes={small ? "80px" : "(min-width: 768px) 180px, 140px"}
            className="object-cover object-top"
            priority={priority}
          />
        </div>
      </div>
    );
  }

  if (imageSrc) {
    return (
      <div className={`${frame} bg-background-soft`}>
        <Image src={imageSrc} alt={alt} fill sizes={sizes} className="object-cover object-top" priority={priority} />
      </div>
    );
  }

  return null;
}
