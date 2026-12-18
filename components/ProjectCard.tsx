import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const large = project.featured;

  return (
    <article
      className={`flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-background ${
        large ? "md:col-span-2 md:flex-row" : ""
      }`}
    >
      <div
        role="img"
        aria-label={`Screenshot placeholder for ${project.name}`}
        className={`flex aspect-video items-center justify-center border-b border-border bg-background-soft p-4 text-center text-sm text-muted ${
          large ? "md:aspect-auto md:min-h-80 md:w-3/5 md:border-r md:border-b-0" : ""
        }`}
      >
        Screenshot: {project.name}
      </div>

      <div className={`flex min-w-0 flex-1 flex-col gap-4 p-6 ${large ? "md:p-8" : ""}`}>
        <p className="text-sm text-muted">{project.type}</p>
        <h3 className={`font-semibold ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>
          {project.name}
        </h3>
        <p className="leading-relaxed text-muted">{project.description}</p>

        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded border border-border px-2 py-1 text-sm text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto self-start rounded font-medium text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Visit {project.name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
