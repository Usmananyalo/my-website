import Image from "next/image";
import Link from "next/link";
import HomeProject from "@/components/HomeProject";
import ItemLink from "@/components/ItemLink";
import { Intro, Row, TextLink, bodyText, rowTitle, sectionStyles } from "@/components/Editorial";
import { hasPicture } from "@/components/ProjectPicture";
import { homeProjects } from "@/data/projects";
import { profilePhoto } from "@/data/site";
import { findImage, publicFile } from "@/lib/images";
import { skillGroups } from "@/data/skills";
import { homeResearchLink, research } from "@/data/research";
import { educationItems } from "@/data/education";
import { homeVenture } from "@/data/ventures";
import { hero, homeSections } from "@/data/home";
import { homeExperience, type ExperienceItem } from "@/data/experience";
import { contact } from "@/data/contact";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Emphasised first line inside a row, e.g. a name or title. */
const lead = "text-[17px] leading-relaxed font-medium text-foreground md:text-lg";

/** "Role, Organization" with the dates below in grey. */
function ItemList({ items }: { items: ExperienceItem[] }) {
  return (
    <ul className="space-y-5 text-[17px] leading-relaxed md:text-lg">
      {items.map((item) => (
        <li key={`${item.role}-${item.organization}`} className="max-w-[32em]">
          <h3 className="inline font-medium text-foreground">{item.role}</h3>
          <span className="text-foreground">, {item.organization}</span>
          {item.dates && <p className="text-base text-muted">{item.dates}</p>}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const photoSrc = findImage(profilePhoto.image);
  const researchPhoto = research.feature ? publicFile(research.feature.src) : null;

  // Projects with a picture alternate sides; text-only ones follow as compact rows.
  const withPicture = homeProjects.filter(hasPicture);
  const textOnly = homeProjects.filter((project) => !hasPicture(project));

  return (
    <>
      <Intro
        heading={hero.heading}
        text={hero.text}
        photo={photoSrc ? { src: photoSrc, alt: profilePhoto.alt } : null}
        className="pb-10 md:pb-14"
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className={`rounded-md bg-accent px-5 py-3 font-medium text-background hover:bg-foreground ${focusRing}`}
          >
            See my work
          </a>
          <Link
            href="/contact"
            className={`rounded-md border border-border bg-background px-5 py-3 font-medium text-foreground hover:bg-background-soft ${focusRing}`}
          >
            Get in touch
          </Link>
        </div>
      </Intro>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className={`scroll-mt-4 ${sectionStyles.band}`}
      >
        <h2 id="projects-heading" className={rowTitle}>
          {homeSections.projects}
        </h2>
        <div className="mt-6 space-y-12 md:mt-8 md:space-y-14">
          {withPicture.map((project, i) => (
            <HomeProject key={project.name} project={project} reverse={i % 2 === 1} priority={i === 0} />
          ))}
          {textOnly.length > 0 && (
            <div className="space-y-6">
              {textOnly.map((project) => (
                <HomeProject key={project.name} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Row id="ventures-heading" title={homeSections.ventures} variant="plain">
        <p className={lead}>
          {homeVenture.venture.name}
          {homeVenture.venture.role && (
            <span className="font-normal"> · {homeVenture.venture.role}</span>
          )}
        </p>
        {homeVenture.venture.dates && (
          <p className="text-base text-muted">{homeVenture.venture.dates}</p>
        )}
        <p className={`mt-3 ${bodyText}`}>{homeVenture.text}</p>
        <TextLink href={homeVenture.link.href} className="mt-5">
          {homeVenture.link.label}
        </TextLink>
      </Row>

      <Row id="research-heading" title={homeSections.research} variant="band">
        <div
          className={`grid gap-8 ${research.feature && researchPhoto ? "lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-10" : ""}`}
        >
          <div className="min-w-0">
            <h3 className={`max-w-[32em] text-pretty ${lead}`}>{research.title}</h3>
            {research.detail && <p className={`mt-3 ${bodyText}`}>{research.detail}</p>}
            {research.description && <p className={`mt-3 ${bodyText}`}>{research.description}</p>}
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {research.link && (
                <ItemLink label={research.link.label} href={research.link.href} context={research.title} />
              )}
              <TextLink href={homeResearchLink.href}>{homeResearchLink.label}</TextLink>
            </div>
          </div>
          {research.feature && researchPhoto && (
            <div className="relative aspect-[4/3] w-full max-w-[20rem] overflow-hidden rounded-md border border-border bg-background lg:max-w-none">
              <Image
                src={researchPhoto}
                alt={research.feature.alt}
                fill
                sizes="(min-width: 1024px) 288px, 320px"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Row>

      <Row id="skills-heading" title={homeSections.skills} variant="plain">
        <dl className="grid gap-x-10 gap-y-5 text-[17px] leading-relaxed sm:grid-cols-2 md:text-lg">
          {skillGroups.map((group) => (
            <div key={group.name} className="min-w-0">
              <dt className="font-medium text-foreground">{group.name}</dt>
              <dd className="text-foreground">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row id="experience-heading" title={homeSections.experience} variant="band">
        <ItemList items={homeExperience} />
        <TextLink href="/experience" className="mt-5">
          View all experience
        </TextLink>
      </Row>

      <Row id="education-heading" title={homeSections.education} variant="plain">
        <ItemList items={educationItems} />
      </Row>

      <section
        aria-labelledby="contact-heading"
        className="mt-2 rounded-lg bg-accent px-6 py-10 md:px-12 md:py-14"
      >
        <h2
          id="contact-heading"
          className="max-w-[20em] text-3xl font-semibold tracking-tight text-balance text-background md:text-4xl"
        >
          {contact.heading}
        </h2>
        <a
          href={`mailto:${contact.email}`}
          className="mt-6 inline-block rounded-md bg-background px-5 py-3 font-medium text-accent hover:bg-background-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
        >
          {contact.buttonLabel}
        </a>
      </section>
    </>
  );
}
