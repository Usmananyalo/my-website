import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { researchAndEducation } from "@/data/research";
import { experience } from "@/data/experience";
import { contact } from "@/data/contact";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const sectionClass = "border-t border-border pt-16 pb-8 md:pt-24";
const headingClass = "text-3xl font-semibold tracking-tight md:text-4xl";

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
        className={`scroll-mt-8 ${sectionClass}`}
      >
        <h2 id="projects-heading" className={headingClass}>
          Selected projects
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-heading" className={sectionClass}>
        <h2 id="skills-heading" className={headingClass}>
          What I work with
        </h2>
        <dl className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.name} className="min-w-0 border-t border-border pt-4">
              <dt className="font-semibold">{group.name}</dt>
              <dd className="mt-2 leading-relaxed text-muted">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="research-heading" className={sectionClass}>
        <h2 id="research-heading" className={headingClass}>
          Research and education
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {researchAndEducation.map((item) => (
            <li
              key={item.title}
              className="min-w-0 rounded-lg border border-border p-6 md:p-8"
            >
              <p className="text-sm text-muted">{item.label}</p>
              <h3 className="mt-3 text-xl font-semibold leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="experience-heading" className={sectionClass}>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="experience-heading" className={headingClass}>
            Experience
          </h2>
          <Link
            href="/experience"
            className={`rounded font-medium text-accent underline underline-offset-4 hover:no-underline ${focusRing}`}
          >
            View all experience
          </Link>
        </div>
        <ul className="mt-10 border-b border-border">
          {experience.map((item) => (
            <li
              key={`${item.role}-${item.organization}`}
              className="flex flex-col gap-1 border-t border-border py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="min-w-0">
                <h3 className="font-semibold">{item.role}</h3>
                <p className="text-muted">{item.organization}</p>
              </div>
              <p className="shrink-0 text-sm text-muted">{item.dates}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="contact-heading"
        className="mt-16 rounded-lg bg-accent px-6 py-12 text-center md:mt-24 md:px-12 md:py-16"
      >
        <h2
          id="contact-heading"
          className="text-3xl font-semibold tracking-tight text-background md:text-4xl"
        >
          {contact.heading}
        </h2>
        <a
          href={`mailto:${contact.email}`}
          className="mt-8 inline-block rounded-md bg-background px-5 py-3 font-medium text-accent hover:bg-background-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
        >
          {contact.buttonLabel}
        </a>
      </section>
    </>
  );
}
