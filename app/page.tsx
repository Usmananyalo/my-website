import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-10 py-8 md:grid-cols-[3fr_2fr] md:gap-16 md:py-16">
        <div className="min-w-0">
          <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl md:text-6xl">
            I build full-stack software and practical AI tools.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m Usman, a Computer Science student at Albukhary
            International University in Malaysia.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className={`rounded-md bg-accent px-5 py-3 font-medium text-background hover:bg-foreground ${focusRing}`}
            >
              See my work
            </a>
            <Link
              href="/contact"
              className={`rounded-md border border-border px-5 py-3 font-medium text-foreground hover:bg-background-soft ${focusRing}`}
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div
          role="img"
          aria-label="Photo placeholder"
          className="flex aspect-[4/5] w-full max-w-sm items-center justify-center justify-self-center rounded-lg border border-border bg-background-soft text-sm text-muted md:max-w-none"
        >
          Your photo
        </div>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-8 border-t border-border pt-16 pb-8 md:pt-24"
      >
        <h2
          id="projects-heading"
          className="text-3xl font-semibold tracking-tight md:text-4xl"
        >
          Selected projects
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
