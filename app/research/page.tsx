import type { Metadata } from "next";
import ItemLink from "@/components/ItemLink";
import { FramedPhoto, PageHeader, Section, SectionHeading, bodyText, metaText, rowLine } from "@/components/Editorial";
import { getProject } from "@/data/projects";
import { research, researchPage } from "@/data/research";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "Research",
  description: pageDescriptions.research,
};

export default function ResearchPage() {
  const project = getProject(researchPage.project.projectName);

  return (
    <>
      <PageHeader title={researchPage.title} />

      <Section tone="soft" id="paper" labelledBy="paper-heading">
        <div className="flex flex-wrap items-center gap-x-wide gap-y-8">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-3">
            <SectionHeading id="paper-heading">{researchPage.paperTitle}</SectionHeading>
            <h3 className="text-title-md font-semibold text-balance">{research.title}</h3>
            {research.date && <p className={metaText}>{research.date}</p>}
            {research.detail && <p className={bodyText}>{research.detail}</p>}
            {research.description && <p className={bodyText}>{research.description}</p>}
            {research.link && (
              <ItemLink label={research.link.label} href={research.link.href} context={research.title} />
            )}
          </div>
          {research.feature && (
            <div className="min-w-[min(100%,280px)] flex-[0_1_480px]">
              <FramedPhoto
                src={research.feature.src}
                alt={research.feature.alt}
                sizes="(min-width: 768px) 480px, 92vw"
              />
            </div>
          )}
        </div>
      </Section>

      <Section id="project" labelledBy="project-heading">
        <div className="flex flex-wrap gap-x-wide gap-y-7">
          <div className="flex min-w-0 flex-[2_1_320px] flex-col gap-2">
            <SectionHeading id="project-heading">{researchPage.project.title}</SectionHeading>
          </div>
          <div className="flex min-w-0 flex-[3_1_460px] flex-col gap-3">
            <h3 className="text-title-md font-semibold">{project.name}</h3>
            <p className={metaText}>{project.type}</p>
            <p className={bodyText}>{researchPage.project.text}</p>
            {project.tech && project.tech.length > 0 && (
              <p className={metaText}>{project.tech.join(", ")}</p>
            )}
            <ItemLink label="See project details" href="/projects" context={project.name} />
          </div>
        </div>
      </Section>

      <Section tone="soft" id="interests" labelledBy="interests-heading">
        <div className="flex flex-wrap gap-x-wide">
          <div className="flex min-w-0 flex-[2_1_320px] flex-col gap-2">
            <SectionHeading id="interests-heading">{researchPage.interests.title}</SectionHeading>
          </div>
          <ul className={`min-w-0 flex-[3_1_460px] ${rowLine}`}>
            {researchPage.interests.items.map((item) => (
              <li key={item} className="border-b border-border py-4 text-title-sm font-medium">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
