import type { Metadata } from "next";
import ItemLink from "@/components/ItemLink";
import { Card, CardSpacer, cardGrid } from "@/components/Card";
import { PageHeader, Section, SectionHeading, TextLink, metaText } from "@/components/Editorial";
import { ProjectCardPicture } from "@/components/ProjectPicture";
import { clientCertificateLabel, projectGroups, projects } from "@/data/projects";
import { pageDescriptions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/projects", title: "Projects", description: pageDescriptions.projects });

// Every project is an equal card, as on the homepage (docs/home-design-v2.html).
// A project without a picture shows its name on a navy panel.
export default function ProjectsPage() {
  const groups = projectGroups
    .map((group) => ({ ...group, items: projects.filter((project) => project.group === group.id) }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <PageHeader title="Projects" />
      {groups.map((group, index) => (
        <Section key={group.id} tone={index % 2 === 0 ? "soft" : "white"} labelledBy={`${group.id}-heading`}>
          <SectionHeading id={`${group.id}-heading`} className="mb-7">
            {group.title}
          </SectionHeading>
          <ul className={cardGrid}>
            {group.items.map((project) => (
              <li key={project.name}>
                <Card picture={<ProjectCardPicture project={project} />}>
                  <p className={metaText}>{project.type}</p>
                  <h3 className="text-title-card font-semibold text-balance">{project.name}</h3>
                  <p className="text-[16px] leading-[1.65] text-pretty">{project.description}</p>
                  {project.recognition && (
                    <p className="text-[16px] leading-[1.65] text-pretty">{project.recognition.text}</p>
                  )}
                  <CardSpacer />
                  {project.tech && project.tech.length > 0 && <p className={metaText}>{project.tech.join(", ")}</p>}
                  {(project.link || project.recognition) && (
                    <div className="flex flex-wrap gap-x-5">
                      {project.link && (
                        <TextLink href={project.link} srContext={project.name}>
                          Visit site
                        </TextLink>
                      )}
                      {project.recognition && (
                        <ItemLink
                          label={clientCertificateLabel}
                          href={project.recognition.certificate}
                          context={project.name}
                        />
                      )}
                    </div>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
