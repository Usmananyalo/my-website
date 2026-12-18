import ItemLink from "@/components/ItemLink";
import ProjectPicture, { hasPicture } from "@/components/ProjectPicture";
import { bodyText } from "@/components/Editorial";
import { clientCertificateLabel, type Project } from "@/data/projects";

const linkClass =
  "self-start rounded font-medium text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Tech({ project }: { project: Project }) {
  if (!project.tech || project.tech.length === 0) return null;
  return (
    <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted">
      {project.tech.map((item, i) => (
        <li key={item} className="whitespace-nowrap">
          {item}
          {i < project.tech!.length - 1 && <span aria-hidden="true" className="ml-2">·</span>}
        </li>
      ))}
    </ul>
  );
}

function Links({ project }: { project: Project }) {
  if (!project.link && !project.recognition) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
      {project.link && (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Visit {project.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {project.recognition && (
        <ItemLink label={clientCertificateLabel} href={project.recognition.certificate} context={project.name} />
      )}
    </div>
  );
}

/**
 * Homepage project. With a picture: a full-width row, picture on one side and
 * text on the other (`reverse` puts the picture on the right). Without one: a
 * compact text-only row.
 */
export default function HomeProject({
  project,
  reverse = false,
  priority = false,
}: {
  project: Project;
  reverse?: boolean;
  priority?: boolean;
}) {
  if (!hasPicture(project)) {
    return (
      <article className="grid gap-2 border-t border-border pt-6 md:grid-cols-2 md:gap-12">
        <div>
          <p className="text-sm text-muted">{project.type}</p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">{project.name}</h3>
        </div>
        <div className="min-w-0">
          <p className={bodyText}>{project.description}</p>
          <Tech project={project} />
          <Links project={project} />
        </div>
      </article>
    );
  }

  return (
    <article className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12">
      <div className={reverse ? "md:order-last" : ""}>
        <ProjectPicture
          project={project}
          sizes="(min-width: 1200px) 552px, (min-width: 768px) 48vw, 100vw"
          priority={priority}
        />
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="text-sm text-muted">{project.type}</p>
        <h3 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">{project.name}</h3>
        <p className={`mt-4 ${bodyText}`}>{project.description}</p>
        <Tech project={project} />
        <Links project={project} />
      </div>
    </article>
  );
}
