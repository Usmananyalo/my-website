import ProjectPicture, { type FrameWidths } from "@/components/ProjectPicture";
import { TextLink, bodyText, metaText, rowLine } from "@/components/Editorial";
import type { Project } from "@/data/projects";

/** How wide a featured project's picture is shown. */
const featuredWidths: FrameWidths = [
  [1240, "665px"],
  [945, "54vw"],
  [null, "92vw"],
];

/** "React, TypeScript, Node.js". */
function Tech({ project }: { project: Project }) {
  if (!project.tech || project.tech.length === 0) return null;
  return <p className={metaText}>{project.tech.join(", ")}</p>;
}

function VisitLink({ project }: { project: Project }) {
  if (!project.link) return null;
  return <TextLink href={project.link} className="self-start">Visit {project.name}</TextLink>;
}

type EntryProps = {
  project: Project;
  /** Defaults to the project's name. */
  title?: string;
  label: string;
  text: string;
  /** Extra content after the technologies, e.g. a certificate link. */
  children?: React.ReactNode;
};

/**
 * A project with its picture. The picture is on the left, or on the right
 * with `reverse`; on small screens it is always above the text.
 */
export function FeaturedWork({ project, title, label, text, reverse = false, children }: EntryProps & { reverse?: boolean }) {
  const picture = (
    <div className="min-w-[min(100%,300px)] flex-[3_1_480px]">
      <ProjectPicture project={project} widths={featuredWidths} />
    </div>
  );
  const body = (
    <div className="flex min-w-0 flex-[2_1_340px] flex-col gap-3">
      <p className={metaText}>{label}</p>
      <h3 className="text-title-xl font-semibold">{title ?? project.name}</h3>
      <p className={bodyText}>{text}</p>
      <Tech project={project} />
      {children}
      <VisitLink project={project} />
    </div>
  );

  return (
    <article className={`flex items-center gap-x-mid gap-y-7 ${reverse ? "flex-wrap-reverse" : "flex-wrap"}`}>
      {reverse ? (
        <>
          {body}
          {picture}
        </>
      ) : (
        <>
          {picture}
          {body}
        </>
      )}
    </article>
  );
}

/**
 * A project without a picture: label and name on the left, text on the right,
 * with a thin line above. `large` matches the bigger row on /about.
 */
export function WorkRow({ project, title, label, text, large = false, children }: EntryProps & { large?: boolean }) {
  return (
    <article
      className={`flex flex-wrap gap-x-mid ${rowLine} ${large ? "gap-y-3 pt-8" : "gap-y-2.5 py-7"}`}
    >
      <div className={`flex flex-[2_1_300px] flex-col ${large ? "gap-1.5" : "gap-1"}`}>
        <p className={metaText}>{label}</p>
        <h3 className={`${large ? "text-title-xl" : "text-title-lg"} font-semibold`}>{title ?? project.name}</h3>
      </div>
      <div className={`flex min-w-0 flex-[3_1_420px] flex-col ${large ? "gap-2.5" : "gap-2"}`}>
        <p className={bodyText}>{text}</p>
        <Tech project={project} />
        {children}
        <VisitLink project={project} />
      </div>
    </article>
  );
}
