import type { Metadata } from "next";
import {
  Button,
  FramedPhoto,
  ListRow,
  Section,
  SectionHeading,
  Split,
  TextLink,
  bodyText,
  metaText,
  rowLine,
} from "@/components/Editorial";
import { FeaturedWork, WorkRow } from "@/components/Work";
import {
  aboutContact,
  aboutEducation,
  aboutLeadership,
  aboutResearch,
  aboutVentures,
  aboutWork,
  highlights,
  intro,
  workOn,
} from "@/data/about";
import { contact, socialLinks } from "@/data/contact";
import { getProject } from "@/data/projects";
import { pageDescriptions, photos } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { findImage } from "@/lib/images";

// Follows docs/about-design.html.

export const metadata: Metadata = pageMetadata({ path: "/about", title: "About", description: pageDescriptions.about });

export default function AboutPage() {
  const portraitSrc = findImage(photos.portrait.image);

  return (
    <>
      <Section className="pt-[clamp(36px,4.5vw,64px)] pb-[clamp(16px,2vw,28px)]">
        <div className="grid items-center gap-x-wide gap-y-10 split:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]">
          <div className="flex min-w-0 flex-col gap-[22px]">
            <h1 className="text-display font-semibold">
              {intro.heading[0]}
              <br />
              {intro.heading[1]}
            </h1>
            <p className="max-w-[600px] text-intro text-pretty">{intro.text}</p>
            <div className="flex flex-wrap items-center gap-x-[26px] gap-y-2">
              <Button href={intro.button.href}>{intro.button.label}</Button>
              {socialLinks.map((link) => (
                <TextLink key={link.label} href={link.href}>
                  {link.label}
                </TextLink>
              ))}
            </div>
          </div>
          {portraitSrc && (
            <div className="w-full max-w-[420px]">
              <FramedPhoto
                src={portraitSrc}
                alt={photos.portrait.alt}
                ratio="aspect-[4/5]"
                sizes="(min-width: 1240px) 420px, (min-width: 700px) 34vw, (min-width: 480px) 420px, 92vw"
                preload
              />
            </div>
          )}
        </div>
        <ul className={`mt-[clamp(36px,4vw,60px)] grid gap-x-[clamp(24px,4vw,56px)] split:grid-cols-3 ${rowLine}`}>
          {highlights.map((item) => (
            <li key={item.title} className="flex min-w-0 flex-col gap-0.5 py-5">
              <p className="text-title-xs font-semibold">{item.title}</p>
              <p className={metaText}>{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" labelledBy="work-on-heading">
        <div className="flex flex-col gap-9">
          <SectionHeading id="work-on-heading">{workOn.title}</SectionHeading>
          <div className="grid gap-x-mid split:grid-cols-2">
            {workOn.items.map((item) => (
              <div key={item.title} className={`flex min-w-0 flex-col gap-2 pt-[26px] pb-[30px] ${rowLine}`}>
                <h3 className="text-title-md font-semibold">{item.title}</h3>
                <p className={`max-w-[520px] ${bodyText} text-muted`}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="work" labelledBy="work-heading">
        <div className="flex flex-col gap-stack">
          <SectionHeading id="work-heading">{aboutWork.title}</SectionHeading>
          {aboutWork.featured.map((entry, i) => (
            <FeaturedWork key={entry.name} project={getProject(entry.name)} {...entry} reverse={i % 2 === 1} />
          ))}
          {aboutWork.more.map((entry) => (
            <WorkRow key={entry.name} project={getProject(entry.name)} {...entry} large />
          ))}
        </div>
      </Section>

      <Section tone="soft" id="research" labelledBy="research-heading">
        <div className="grid items-center gap-x-wide gap-y-9 split:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]">
          {aboutResearch.photo && (
            <div className="min-w-0">
              <FramedPhoto
                src={aboutResearch.photo.src}
                alt={aboutResearch.photo.alt}
                sizes="(min-width: 1240px) 480px, (min-width: 700px) 40vw, 92vw"
                imageClassName="saturate-[.85] contrast-[1.04]"
              />
            </div>
          )}
          <div className="flex min-w-0 flex-col gap-4">
            <SectionHeading id="research-heading">{aboutResearch.title}</SectionHeading>
            {aboutResearch.paragraphs.map((text) => (
              <p key={text} className={bodyText}>
                {text}
              </p>
            ))}
            <p className={metaText}>{aboutResearch.interests}</p>
          </div>
        </div>
      </Section>

      <Section tone="accent" id="ventures" labelledBy="ventures-heading">
        <Split
          aside={
            <div className="flex flex-col gap-2.5">
              <SectionHeading id="ventures-heading">{aboutVentures.title}</SectionHeading>
              <p className="text-[15px] text-on-navy-muted">{aboutVentures.meta}</p>
            </div>
          }
        >
          <div className="flex flex-col gap-[18px]">
            <p className="text-[19px] leading-[1.65] text-pretty">{aboutVentures.lead}</p>
            <p className={`${bodyText} text-on-navy-muted`}>{aboutVentures.text}</p>
          </div>
        </Split>
      </Section>

      <Section id="education" labelledBy="education-heading">
        <Split aside={<SectionHeading id="education-heading">{aboutEducation.title}</SectionHeading>}>
          {aboutEducation.rows.map((row) => (
            <ListRow
              key={row.title}
              title={row.title}
              text={row.text}
              action={
                row.verify && (
                  <TextLink href={row.verify} srContext={row.title}>
                    {aboutEducation.verifyLabel}
                  </TextLink>
                )
              }
            />
          ))}
        </Split>
      </Section>

      <Section tone="soft" id="leadership" labelledBy="leadership-heading">
        <div className="grid items-center gap-x-wide gap-y-9 split:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-6">
            <SectionHeading id="leadership-heading">{aboutLeadership.title}</SectionHeading>
            <div>
              {aboutLeadership.rows.map((row) => (
                <ListRow key={row.title + row.text} title={row.title} text={row.text} />
              ))}
            </div>
          </div>
          {aboutLeadership.photo && (
            <figure className="min-w-0">
              <FramedPhoto
                src={aboutLeadership.photo.src}
                alt={aboutLeadership.photo.alt}
                sizes="(min-width: 1240px) 560px, (min-width: 700px) 46vw, 92vw"
                imageClassName="saturate-[.72]"
              />
              <figcaption className="mt-3 text-caption text-muted">{aboutLeadership.caption}</figcaption>
            </figure>
          )}
        </div>
      </Section>

      <Section id="contact" labelledBy="contact-heading">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col items-start gap-2.5">
            <SectionHeading id="contact-heading">{aboutContact.title}</SectionHeading>
            <p className={bodyText}>{contact.intro}</p>
            <TextLink href={`mailto:${contact.email}`}>{contact.email}</TextLink>
          </div>
          <Button href={`mailto:${contact.email}`} className="px-6">
            {contact.buttonLabel}
          </Button>
        </div>
      </Section>
    </>
  );
}
