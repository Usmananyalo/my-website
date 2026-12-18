import Image from "next/image";
import Link from "next/link";
import HomeProject from "@/components/HomeProject";
import ItemLink from "@/components/ItemLink";
import { Row, TextLink, bodyText, rowTitle, sectionSpacing } from "@/components/Editorial";
import { homeProjects } from "@/data/projects";
import { profilePhoto } from "@/data/site";
import { findImage, publicFile } from "@/lib/images";
import { skillGroups } from "@/data/skills";
import { education, homeResearchLink, research } from "@/data/research";
import { homeVenture } from "@/data/ventures";
import { hero, homeSections } from "@/data/home";
import { homeExperience } from "@/data/experience";
import { contact } from "@/data/contact";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Emphasised first line inside a row, e.g. a name or title. */
const lead = "text-[17px] leading-relaxed font-medium text-foreground md:text-lg";

export default function Home() {
  const photoSrc = findImage(profilePhoto.image);
  const researchPhoto = research.feature ? publicFile(research.feature.src) : null;
  const [featured, ...others] = homeProjects;

  return (
    <>
      <section
        className={`grid items-center gap-10 pt-4 md:pt-12 ${
          photoSrc ? "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-12 lg:gap-16" : ""
        }`}
      >
        <div className="min-w-0">
          <h1 className="max-w-4xl text-[2rem] leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {hero.heading}
          </h1>
          <p className={`mt-8 ${bodyText}`}>{hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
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
          <div className="relative aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-lg border border-border bg-background-soft md:max-w-none">
            {/* Zoomed slightly so the frame shows head and shoulders. */}
            <Image
              src={photoSrc}
              alt={profilePhoto.alt}
              fill
              sizes="(min-width: 1200px) 370px, (min-width: 768px) 33vw, 320px"
              className="origin-[50%_13%] scale-[1.35] object-cover"
              priority
            />
          </div>
        )}
      </section>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className={`scroll-mt-8 ${sectionSpacing} border-t border-border pt-8`}
      >
        <h2 id="projects-heading" className={rowTitle}>
          {homeSections.projects}
        </h2>
        <div className="mt-8 md:mt-10">
          {featured && <HomeProject project={featured} featured />}
          {others.length > 0 && (
            <div className="mt-14 grid gap-14 md:mt-16 md:grid-cols-2 md:gap-12">
              {others.map((project) => (
                <HomeProject key={project.name} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Row id="ventures-heading" title={homeSections.ventures}>
        <p className={lead}>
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
        <p className={`mt-2 ${bodyText}`}>{homeVenture.text}</p>
        <TextLink href={homeVenture.link.href} className="mt-6">
          {homeVenture.link.label}
        </TextLink>
      </Row>

      <Row id="research-heading" title={homeSections.research}>
        <div
          className={`grid gap-8 ${research.feature && researchPhoto ? "lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10" : ""}`}
        >
          <div className="min-w-0">
            <h3 className={`max-w-[32em] text-pretty ${lead}`}>{research.title}</h3>
            {research.detail && <p className={`mt-3 ${bodyText}`}>{research.detail}</p>}
            {research.description && <p className={`mt-3 ${bodyText}`}>{research.description}</p>}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {research.link && (
                <ItemLink label={research.link.label} href={research.link.href} context={research.title} />
              )}
              <TextLink href={homeResearchLink.href}>{homeResearchLink.label}</TextLink>
            </div>
          </div>
          {research.feature && researchPhoto && (
            <div className="relative aspect-[4/3] w-full max-w-[20rem] overflow-hidden rounded-md border border-border bg-background-soft lg:max-w-none">
              <Image
                src={researchPhoto}
                alt={research.feature.alt}
                fill
                sizes="(min-width: 1024px) 256px, 320px"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Row>

      <Row id="skills-heading" title={homeSections.skills}>
        <dl className="grid gap-x-10 gap-y-6 text-[17px] leading-relaxed sm:grid-cols-2 md:text-lg">
          {skillGroups.map((group) => (
            <div key={group.name} className="min-w-0">
              <dt className="font-medium text-foreground">{group.name}</dt>
              <dd className="mt-1 text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row id="experience-heading" title={homeSections.experience}>
        <ul className="space-y-5 text-[17px] leading-relaxed md:text-lg">
          {homeExperience.map((item) => (
            <li key={`${item.role}-${item.organization}`} className="max-w-[32em]">
              <h3 className="inline font-medium text-foreground">{item.role}</h3>
              <span className="text-muted">, {item.organization}</span>
              {item.dates && <p className="text-base text-muted">{item.dates}</p>}
            </li>
          ))}
        </ul>
        <TextLink href="/experience" className="mt-6">
          View all experience
        </TextLink>
      </Row>

      <Row id="education-heading" title={homeSections.education}>
        <p className={lead}>{education.title}</p>
        {education.detail && <p className={`mt-1 ${bodyText}`}>{education.detail}</p>}
      </Row>

      <section
        aria-labelledby="contact-heading"
        className={`${sectionSpacing} rounded-lg bg-accent px-6 py-12 md:px-12 md:py-16`}
      >
        <h2
          id="contact-heading"
          className="max-w-[20em] text-3xl font-semibold tracking-tight text-balance text-background md:text-4xl"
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
