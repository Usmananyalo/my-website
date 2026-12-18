import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import InfoCard from "@/components/InfoCard";
import ExperienceList from "@/components/ExperienceList";
import { homeProjects } from "@/data/projects";
import { profilePhoto } from "@/data/site";
import { findImage } from "@/lib/images";
import { skillGroups } from "@/data/skills";
import { education, homeResearchLink, research } from "@/data/research";
import { homeVenture } from "@/data/ventures";
import { hero, homeSections } from "@/data/home";
import { homeExperience } from "@/data/experience";
import { contact } from "@/data/contact";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const sectionClass = "border-t border-border pt-16 pb-8 md:pt-24";
const headingClass = "text-3xl font-semibold tracking-tight md:text-4xl";

function SectionHeading({
  id,
  title,
  link,
}: {
  id: string;
  title: string;
  link: { label: string; href: string };
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-4">
      <h2 id={id} className={headingClass}>
        {title}
      </h2>
      <Link
        href={link.href}
        className={`rounded font-medium text-accent underline underline-offset-4 hover:no-underline ${focusRing}`}
      >
        {link.label}
      </Link>
    </div>
  );
}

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
          <h1 className="max-w-4xl text-4xl leading-tight font-semibold tracking-tight text-balance lg:text-6xl">
            {hero.heading}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
            {hero.text}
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
          {homeSections.projects}
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {homeProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="ventures-heading" className={sectionClass}>
        <SectionHeading id="ventures-heading" title={homeSections.ventures} link={homeVenture.link} />
        <div className="mt-10 max-w-2xl">
          <p className="text-xl font-semibold">
            {homeVenture.venture.name}
            <span className="font-normal text-muted">
              {homeVenture.venture.role && ` · ${homeVenture.venture.role}`}
              {homeVenture.venture.dates && (
                <>
                  , <span className="whitespace-nowrap">{homeVenture.venture.dates}</span>
                </>
              )}
            </span>
          </p>
          <p className="mt-2 text-lg leading-relaxed text-pretty text-muted">{homeVenture.text}</p>
        </div>
      </section>

      <section aria-labelledby="research-heading" className={sectionClass}>
        <SectionHeading id="research-heading" title={homeSections.research} link={homeResearchLink} />
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          <InfoCard item={research} />
        </ul>
      </section>

      <section aria-labelledby="skills-heading" className={sectionClass}>
        <h2 id="skills-heading" className={headingClass}>
          {homeSections.skills}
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

      <section aria-labelledby="experience-heading" className={sectionClass}>
        <SectionHeading
          id="experience-heading"
          title={homeSections.experience}
          link={{ label: "View all experience", href: "/experience" }}
        />
        <ExperienceList items={homeExperience} />
      </section>

      <section aria-labelledby="education-heading" className={sectionClass}>
        <h2 id="education-heading" className={headingClass}>
          {homeSections.education}
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          <InfoCard item={education} />
        </ul>
      </section>

      <section
        aria-labelledby="contact-heading"
        className="mt-16 rounded-lg bg-accent px-6 py-12 text-center md:mt-24 md:px-12 md:py-16"
      >
        <h2
          id="contact-heading"
          className="text-3xl font-semibold tracking-tight text-balance text-background md:text-4xl"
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
