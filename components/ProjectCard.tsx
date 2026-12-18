import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import { clientCertificateLabel, type Project } from "@/data/projects";
import { findImage } from "@/lib/images";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const imageSrc = project.image ? findImage(project.image) : null;
  const large = project.featured;
  const sideBySide = large && imageSrc;

  return (
    <article
      className={`flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-background ${
        large ? "md:col-span-2" : ""
      } ${sideBySide ? "md:flex-row" : ""}`}
    >
      {imageSrc && (
        <div
          className={`relative aspect-video border-b border-border bg-background-soft ${
            large ? "md:aspect-auto md:min-h-80 md:w-3/5 md:border-r md:border-b-0" : ""
          }`}
        >
          <Image
            src={imageSrc}
            alt={project.imageAlt ?? `Screenshot of ${project.name}`}
            fill
            sizes={large ? "(min-width: 768px) 690px, 100vw" : "(min-width: 768px) 560px, 100vw"}
            className="object-cover object-top"
            priority={large}
          />
        </div>
      )}

      <div className={`flex min-w-0 flex-1 flex-col gap-4 p-6 ${large ? "md:p-8" : ""}`}>
        <p className="text-sm text-muted">{project.type}</p>
        <h3 className={`font-semibold ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>
          {project.name}
        </h3>
        <p className="max-w-2xl leading-relaxed text-foreground">{project.description}</p>

        {project.recognition && (
          <div className="flex flex-col gap-2">
            <p className="max-w-2xl leading-relaxed text-foreground">{project.recognition.text}</p>
            <ItemLink
              label={clientCertificateLabel}
              href={project.recognition.certificate}
              context={project.name}
            />
          </div>
        )}

        {project.tech && project.tech.length > 0 && (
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
        )}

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
