import type { Metadata } from "next";
import Image from "next/image";
import { Button, Section, SectionHeading, TextLink, bodyText, metaText, rowLine } from "@/components/Editorial";
import { Card, CardSpacer, CertificatePicture, autoCardGrid } from "@/components/Card";
import { ProjectCardPicture } from "@/components/ProjectPicture";
import TechIcon from "@/components/TechIcon";
import { contact } from "@/data/contact";
import {
  featuredCertificates,
  featuredProjects,
  hero,
  homeContact,
  homeExperienceSection,
  homeResearch,
  homeVentures,
  stats,
} from "@/data/home";
import { getProject } from "@/data/projects";
import { pageDescriptions } from "@/data/site";
import { skillGroups, techStackTitle } from "@/data/skills";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/", description: pageDescriptions.home });

// Follows docs/home-design-v2.html.

/** Section heading with an optional link on the right, 28px above the content. */
function SectionTop({ id, title, link }: { id: string; title: string; link?: { label: string; href: string } }) {
  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
      <SectionHeading id={id}>{title}</SectionHeading>
      {link && <TextLink href={link.href}>{link.label}</TextLink>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Section className="py-hero" labelledBy="hero-heading">
        <div className="flex flex-wrap items-center gap-x-[clamp(40px,6vw,88px)] gap-y-10">
          <div className="flex min-w-0 flex-[1_1_370px] flex-col gap-5">
            <h1 id="hero-heading" className="text-hero font-semibold text-balance">
              {hero.name}
            </h1>
            <p className="text-lead font-medium text-accent">{hero.role}</p>
            <p className="max-w-[560px] text-[18px] leading-[1.65] text-pretty text-muted">{hero.text}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              <Button href={hero.secondary.href} variant="secondary">
                {hero.secondary.label}
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/5] flex-[0_1_clamp(290px,34vw,400px)] overflow-hidden rounded-portrait">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              fill
              sizes="(min-width: 1180px) 400px, (min-width: 853px) 34vw, 290px"
              className="object-cover"
              preload
            />
          </div>
        </div>
      </Section>

      <section aria-label="In numbers" className="border-y border-border bg-background-soft">
        <div className="container-page">
          <ul className="flex flex-wrap gap-x-8">
            {stats.map((stat) => (
              <li key={stat.label} className="flex flex-[1_1_150px] flex-col gap-1 py-[30px]">
                <p className="text-stat font-semibold text-accent">{stat.value}</p>
                <p className={metaText}>{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section labelledBy="stack-heading">
        <SectionTop id="stack-heading" title={techStackTitle} />
        {skillGroups.map((group) => (
          <div key={group.name} className={`flex flex-wrap gap-x-7 gap-y-2.5 py-4 ${rowLine}`}>
            <h3 className="flex-[0_0_130px] text-[15px] leading-[38px] text-muted">{group.name}</h3>
            <ul className="flex flex-[1_1_300px] flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="inline-flex min-h-10 items-center gap-2 rounded-button border border-border bg-card px-[15px] text-[15px] font-medium"
                >
                  <TechIcon name={item} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section tone="soft" id="projects" labelledBy="projects-heading">
        <SectionTop id="projects-heading" title={featuredProjects.title} link={featuredProjects.link} />
        <ul className={autoCardGrid}>
          {featuredProjects.items.map((entry) => {
            const project = getProject(entry.name);
            const tech = entry.tech ?? project.tech;
            return (
              <li key={entry.name}>
                <Card picture={<ProjectCardPicture project={project} />}>
                  <p className={metaText}>{entry.label}</p>
                  <h3 className="text-title-card font-semibold">{entry.title ?? project.name}</h3>
                  <p className="text-[16px] leading-[1.65] text-pretty">{entry.text}</p>
                  <CardSpacer />
                  {tech && <p className={metaText}>{tech.join(", ")}</p>}
                  <div>
                    <TextLink href={project.link ?? "/projects"} srContext={project.name}>
                      {entry.linkLabel}
                    </TextLink>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="research" labelledBy="research-heading">
        <div className="flex flex-wrap items-center gap-x-[clamp(40px,6vw,80px)] gap-y-9">
          <div className="relative aspect-[4/3] max-w-[560px] flex-[1_1_320px] overflow-hidden rounded-card">
            <Image
              src={homeResearch.photo.src}
              alt={homeResearch.photo.alt}
              fill
              sizes="(min-width: 1240px) 560px, (min-width: 800px) 45vw, 92vw"
              className="object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
            <SectionHeading id="research-heading">{homeResearch.title}</SectionHeading>
            <h3 className="text-title-md font-semibold">{homeResearch.paper}</h3>
            <p className={`${bodyText} text-muted`}>{homeResearch.text}</p>
            <div>
              <TextLink href={homeResearch.link.href}>{homeResearch.link.label}</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft" id="certificates" labelledBy="certificates-heading">
        <SectionTop id="certificates-heading" title={featuredCertificates.title} link={featuredCertificates.link} />
        <ul className={autoCardGrid}>
          {featuredCertificates.items.map((item) => (
            <li key={item.title}>
              <Card compact picture={<CertificatePicture src={item.image.src} alt={item.image.alt} />}>
                <h3 className="text-title-sm font-semibold">{item.title}</h3>
                <p className={metaText}>{item.text}</p>
                <CardSpacer />
                <div>
                  <TextLink href={item.link.href} srContext={item.title}>
                    {item.link.label}
                  </TextLink>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" labelledBy="experience-heading">
        <SectionTop id="experience-heading" title={homeExperienceSection.title} link={homeExperienceSection.link} />
        <ul>
          {homeExperienceSection.rows.map((row) => (
            <li
              key={`${row.title}-${row.text}`}
              className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 py-[17px] ${rowLine}`}
            >
              <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-0.5">
                <h3 className="text-title-sm font-semibold">{row.title}</h3>
                <p className={metaText}>{row.text}</p>
              </div>
              <p className={metaText}>{row.dates}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="accent" id="ventures" labelledBy="ventures-heading">
        <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-7">
          <div className="flex min-w-0 max-w-[720px] flex-[1_1_480px] flex-col gap-3.5">
            <SectionHeading id="ventures-heading">{homeVentures.title}</SectionHeading>
            <p className="text-[18px] leading-[1.65] text-pretty text-on-navy-soft">{homeVentures.text}</p>
          </div>
          <Button href={homeVentures.link.href} variant="light">
            {homeVentures.link.label}
          </Button>
        </div>
      </Section>

      <Section id="contact" labelledBy="contact-heading">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <div className="min-w-0 flex-[1_1_420px]">
            <SectionHeading id="contact-heading" className="mb-2.5">
              {homeContact.title}
            </SectionHeading>
            <p className={`${bodyText} text-muted`}>{contact.intro}</p>
          </div>
          <Button href={`mailto:${contact.email}`}>{contact.buttonLabel}</Button>
        </div>
      </Section>
    </>
  );
}
