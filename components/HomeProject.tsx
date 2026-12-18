import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import { clientCertificateLabel, type Project } from "@/data/projects";
import { bodyText } from "@/components/Editorial";
import { findImage } from "@/lib/images";

const linkClass =
  "self-start rounded font-medium text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Screenshot frame: every project picture has the same 16:10 shape. */
function Screenshot({ src, alt, sizes, priority }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-background-soft">
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" priority={priority} />
    </div>
  );
}

function ProjectText({ project, large }: { project: Project; large?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col">
      <p className="text-sm text-muted">{project.type}</p>
      <h3 className={`mt-2 font-semibold tracking-tight ${large ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}>
        {project.name}
      </h3>
      <p className={`mt-4 ${bodyText}`}>{project.description}</p>
      {project.tech && project.tech.length > 0 && (
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted">
          {project.tech.map((item, i) => (
            <li key={item} className="whitespace-nowrap">
              {item}
              {i < project.tech!.length - 1 && <span aria-hidden="true" className="ml-2">·</span>}
            </li>
          ))}
        </ul>
      )}
      {(project.link || project.recognition) && (
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Visit {project.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {project.recognition && (
            <ItemLink
              label={clientCertificateLabel}
              href={project.recognition.certificate}
              context={project.name}
            />
          )}
        </div>
      )}
    </div>
  );
}

/** Homepage project: the featured one is a full-width row, the others sit in columns. */
export default function HomeProject({ project, featured = false }: { project: Project; featured?: boolean }) {
  const imageSrc = project.image ? findImage(project.image) : null;
  const alt = project.imageAlt ?? `Screenshot of ${project.name}`;

  if (featured) {
    return (
      <article
        className={`grid gap-8 ${imageSrc ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center md:gap-12" : ""}`}
      >
        {imageSrc && (
          <Screenshot src={imageSrc} alt={alt} sizes="(min-width: 1200px) 660px, (min-width: 768px) 58vw, 100vw" priority />
        )}
        <ProjectText project={project} large />
      </article>
    );
  }

  return (
    <article className="flex min-w-0 flex-col gap-6">
      {imageSrc && (
        <Screenshot src={imageSrc} alt={alt} sizes="(min-width: 1200px) 552px, (min-width: 768px) 48vw, 100vw" />
      )}
      <ProjectText project={project} />
    </article>
  );
}
