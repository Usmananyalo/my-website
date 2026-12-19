import ProjectPicture, { type FrameWidths } from "@/components/ProjectPicture";
import { TextLink, bodyText, metaText, rowLine } from "@/components/Editorial";
import type { Project } from "@/data/projects";

/** How wide a featured project's picture is shown. */
const featuredWidths: FrameWidths = [
  [1240, "677px"],
  [1024, "54vw"],
  [700, "46vw"],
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
 * with `reverse`; below 700px it is always above the text.
 */
export function FeaturedWork({ project, title, label, text, reverse = false, children }: EntryProps & { reverse?: boolean }) {
  const picture = (
    <div className={`min-w-0 ${reverse ? "split:order-last" : ""}`}>
      <ProjectPicture project={project} widths={featuredWidths} />
    </div>
  );
  const body = (
    <div className="flex min-w-0 flex-col gap-3">
      <p className={metaText}>{label}</p>
      <h3 className="text-title-xl font-semibold">{title ?? project.name}</h3>
      <p className={bodyText}>{text}</p>
      <Tech project={project} />
      {children}
      <VisitLink project={project} />
    </div>
  );

  return (
    <article
      className={`grid items-center gap-x-mid gap-y-7 split:grid-cols-2 ${
        reverse ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
      }`}
    >
      {picture}
      {body}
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
      className={`grid gap-x-mid split:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${rowLine} ${large ? "gap-y-3 pt-8" : "gap-y-2.5 py-7"}`}
    >
      <div className={`flex min-w-0 flex-col ${large ? "gap-1.5" : "gap-1"}`}>
        <p className={metaText}>{label}</p>
        <h3 className={`${large ? "text-title-xl" : "text-title-lg"} font-semibold`}>{title ?? project.name}</h3>
      </div>
      <div className={`flex min-w-0 flex-col ${large ? "gap-2.5" : "gap-2"}`}>
        <p className={bodyText}>{text}</p>
        <Tech project={project} />
        {children}
        <VisitLink project={project} />
      </div>
    </article>
  );
}
