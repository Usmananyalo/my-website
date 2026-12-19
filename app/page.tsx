import Image from "next/image";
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
import { contact } from "@/data/contact";
import {
  hero,
  homeExperienceSection,
  homeResearch,
  homeVentures,
  selectedWork,
  skillsTitle,
} from "@/data/home";
import { getProject } from "@/data/projects";
import { photos } from "@/data/site";
import { skillGroups } from "@/data/skills";
import { findImage, getImageSize } from "@/lib/images";

// Follows docs/home-design.html.

export default async function Home() {
  const cutoutSrc = findImage(photos.cutout.image);
  const cutoutSize = cutoutSrc ? await getImageSize(cutoutSrc) : null;

  return (
    <>
      {/* Changed from docs/home-design.html: from 700px wide the photo sits beside the
          text at 42% of the width; below that it is centred under the buttons. */}
      <Section tone="accent" className="overflow-hidden">
        <div className="grid items-end gap-x-[clamp(24px,4vw,56px)] split:grid-cols-[minmax(0,1fr)_42%]">
          <div className="@container flex min-w-0 flex-col gap-6 self-center pt-[clamp(40px,6vw,88px)] pb-8 split:pb-[clamp(28px,6vw,88px)]">
            <h1 className="text-hero font-semibold max-split:text-[length:clamp(28px,9.6cqi,36px)]">
              {hero.heading[0]}
              <br />
              {hero.heading[1]}
            </h1>
            <p className="max-w-[560px] text-[19px] leading-[1.65] text-pretty text-on-accent-soft">{hero.text}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={hero.primary.href} variant="light">
                {hero.primary.label}
              </Button>
              <Button href={hero.secondary.href} variant="outline">
                {hero.secondary.label}
              </Button>
            </div>
          </div>
          {cutoutSrc && cutoutSize && (
            <div className="mx-auto w-full max-w-[300px] split:max-w-none split:pt-8">
              <Image
                src={cutoutSrc}
                alt={photos.cutout.alt}
                width={cutoutSize.width}
                height={cutoutSize.height}
                sizes="(min-width: 1440px) 504px, (min-width: 700px) 42vw, 300px"
                className="block h-auto w-full"
                preload
              />
            </div>
          )}
        </div>
      </Section>

      <Section id="work" labelledBy="work-heading">
        <div className="flex flex-col gap-stack">
          <SectionHeading id="work-heading">{selectedWork.title}</SectionHeading>
          {selectedWork.featured.map((entry, i) => (
            <FeaturedWork key={entry.name} project={getProject(entry.name)} {...entry} reverse={i % 2 === 1} />
          ))}
          <div>
            {selectedWork.more.map((entry) => (
              <WorkRow key={entry.name} project={getProject(entry.name)} {...entry} />
            ))}
            <TextLink href={selectedWork.link.href}>{selectedWork.link.label}</TextLink>
          </div>
        </div>
      </Section>

      <Section tone="soft" id="ventures" labelledBy="ventures-heading">
        <Split
          className="gap-y-6"
          aside={
            <>
              <SectionHeading id="ventures-heading">{homeVentures.title}</SectionHeading>
              <p className={metaText}>{homeVentures.meta}</p>
            </>
          }
        >
          <div className="flex flex-col gap-3.5">
            <p className="text-[20px] leading-normal text-pretty">{homeVentures.lead}</p>
            <p className={`${bodyText} text-muted`}>{homeVentures.text}</p>
            <div>
              <TextLink href={homeVentures.link.href}>{homeVentures.link.label}</TextLink>
            </div>
          </div>
        </Split>
      </Section>

      <Section id="research" labelledBy="research-heading">
        <div className="grid items-center gap-x-wide gap-y-9 split:grid-cols-[minmax(0,4fr)_minmax(0,3fr)]">
          <div className="flex min-w-0 flex-col gap-4">
            <SectionHeading id="research-heading">{homeResearch.title}</SectionHeading>
            <h3 className="text-title-md font-semibold">{homeResearch.paper}</h3>
            <p className={`${bodyText} text-muted`}>{homeResearch.text}</p>
            <div>
              <TextLink href={homeResearch.link.href}>{homeResearch.link.label}</TextLink>
            </div>
          </div>
          <div className="order-first split:order-none">
            <FramedPhoto
              src={homeResearch.photo.src}
              alt={homeResearch.photo.alt}
              sizes="(min-width: 1240px) 480px, (min-width: 700px) 40vw, 92vw"
              imageClassName="saturate-[.85] contrast-[1.04]"
            />
          </div>
        </div>
      </Section>

      <Section tone="soft" labelledBy="skills-heading">
        <div className="flex flex-col gap-8">
          <SectionHeading id="skills-heading">{skillsTitle}</SectionHeading>
          <div className="grid gap-x-8 split:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.name} className={`flex min-w-0 flex-col gap-1.5 py-5 ${rowLine}`}>
                <h3 className="text-title-sm font-semibold">{group.name}</h3>
                <p className="text-base leading-[1.6] text-muted">{group.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="experience" labelledBy="experience-heading">
        <Split
          aside={
            <>
              <SectionHeading id="experience-heading">{homeExperienceSection.title}</SectionHeading>
              <div>
                <TextLink href={homeExperienceSection.link.href}>{homeExperienceSection.link.label}</TextLink>
              </div>
            </>
          }
        >
          {homeExperienceSection.rows.map((row) => (
            <ListRow key={`${row.title}-${row.text}`} title={row.title} text={row.text} />
          ))}
        </Split>
      </Section>

      {/* Drawn over the footer's top line, which the design leaves out here. */}
      <Section tone="accent" id="contact" labelledBy="contact-heading" className="relative z-10 -mb-px py-section">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-7">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-3">
            <SectionHeading id="contact-heading">{contact.heading}</SectionHeading>
            <p className={`${bodyText} text-on-accent-muted`}>{contact.intro}</p>
          </div>
          <Button href={`mailto:${contact.email}`} variant="light" className="px-6">
            {contact.buttonLabel}
          </Button>
        </div>
      </Section>
    </>
  );
}
