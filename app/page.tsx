import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import InfoCard from "@/components/InfoCard";
import ExperienceList from "@/components/ExperienceList";
import { homeProjects } from "@/data/projects";
import { profilePhoto } from "@/data/site";
import { findImage } from "@/lib/images";
import { skillGroups } from "@/data/skills";
import { researchAndEducation } from "@/data/research";
import { homeExperience } from "@/data/experience";
import { contact } from "@/data/contact";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const sectionClass = "border-t border-border pt-16 pb-8 md:pt-24";
const headingClass = "text-3xl font-semibold tracking-tight md:text-4xl";

export default function Home() {
  const photoSrc = findImage(profilePhoto.image);

  return (
    <>
      <section
        className={`grid items-center gap-10 py-8 md:gap-16 md:py-16 ${
          photoSrc ? "md:grid-cols-[3fr_2fr]" : ""
        }`}
      >
        <div className="min-w-0">
          <h1 className="max-w-4xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl md:text-6xl">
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

        {photoSrc && (
          <div className="relative aspect-[4/5] w-full max-w-sm justify-self-center overflow-hidden rounded-lg border border-border bg-background-soft md:max-w-none">
            <Image
              src={photoSrc}
              alt={profilePhoto.alt}
              fill
              sizes="(min-width: 768px) 440px, 384px"
              className="object-cover"
              priority
            />
          </div>
        )}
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
          {homeProjects.map((project) => (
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
            <InfoCard key={item.title} item={item} />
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
        <ExperienceList items={homeExperience} />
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
