import type { Metadata } from "next";
import ItemLink from "@/components/ItemLink";
import { FramedPhoto, PageHeader, Section, SectionHeading, Split, bodyText, metaText, rowLine } from "@/components/Editorial";
import { getProject } from "@/data/projects";
import { research, researchPage, researchPhoto } from "@/data/research";
import { pageDescriptions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/research", title: "Research", description: pageDescriptions.research });

export default function ResearchPage() {
  const project = getProject(researchPage.project.projectName);

  return (
    <>
      <PageHeader title={researchPage.title} />

      <Section tone="soft" id="paper" labelledBy="paper-heading">
        <div className="grid items-center gap-x-wide gap-y-8 split:grid-cols-[minmax(0,4fr)_minmax(0,3fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            <SectionHeading id="paper-heading">{researchPage.paperTitle}</SectionHeading>
            <h3 className="text-title-md font-semibold text-balance">{research.title}</h3>
            {research.date && <p className={metaText}>{research.date}</p>}
            {research.detail && <p className={bodyText}>{research.detail}</p>}
            {research.description && <p className={bodyText}>{research.description}</p>}
            {research.link && (
              <ItemLink label={research.link.label} href={research.link.href} context={research.title} />
            )}
          </div>
          {researchPhoto && (
            <div className="min-w-0">
              <FramedPhoto
                src={researchPhoto.src}
                alt={researchPhoto.alt}
                sizes="(min-width: 1240px) 480px, (min-width: 700px) 40vw, 92vw"
              />
            </div>
          )}
        </div>
      </Section>

      <Section id="project" labelledBy="project-heading">
        <Split aside={<SectionHeading id="project-heading">{researchPage.project.title}</SectionHeading>}>
          <div className="flex flex-col gap-3">
            <h3 className="text-title-md font-semibold">{project.name}</h3>
            <p className={metaText}>{project.type}</p>
            <p className={bodyText}>{researchPage.project.text}</p>
            {project.tech && project.tech.length > 0 && (
              <p className={metaText}>{project.tech.join(", ")}</p>
            )}
            <ItemLink label="See project details" href="/projects" context={project.name} />
          </div>
        </Split>
      </Section>

      <Section tone="soft" id="interests" labelledBy="interests-heading">
        <Split className="" aside={<SectionHeading id="interests-heading">{researchPage.interests.title}</SectionHeading>}>
          <ul className={rowLine}>
            {researchPage.interests.items.map((item) => (
              <li key={item} className="border-b border-border py-4 text-title-sm font-medium">
                {item}
              </li>
            ))}
          </ul>
        </Split>
      </Section>
    </>
  );
}
