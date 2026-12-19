import type { Metadata } from "next";
import ItemLink from "@/components/ItemLink";
import { hasPicture } from "@/components/ProjectPicture";
import { PageHeader, Section, SectionHeading, bodyText } from "@/components/Editorial";
import { FeaturedWork, WorkRow } from "@/components/Work";
import { clientCertificateLabel, projectGroups, projects, type Project } from "@/data/projects";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: pageDescriptions.projects,
};

/** The client's recognition and a link to the certificate, if any. */
function Recognition({ project }: { project: Project }) {
  if (!project.recognition) return null;
  return (
    <>
      <p className={bodyText}>{project.recognition.text}</p>
      <ItemLink label={clientCertificateLabel} href={project.recognition.certificate} context={project.name} />
    </>
  );
}

// Projects with a picture are shown large, alternating sides; the rest as rows.
export default function ProjectsPage() {
  const groups = projectGroups
    .map((group) => {
      const items = projects.filter((project) => project.group === group.id);
      return {
        ...group,
        featured: items.filter(hasPicture),
        rows: items.filter((project) => !hasPicture(project)),
      };
    })
    .filter((group) => group.featured.length + group.rows.length > 0);

  return (
    <>
      <PageHeader title="Projects" />
      {groups.map((group, index) => (
        <Section key={group.id} tone={index % 2 === 0 ? "soft" : "white"} labelledBy={`${group.id}-heading`}>
          <div className="flex flex-col gap-stack">
            <SectionHeading id={`${group.id}-heading`}>{group.title}</SectionHeading>
            {group.featured.map((project, i) => (
              <FeaturedWork
                key={project.name}
                project={project}
                label={project.type}
                text={project.description}
                reverse={i % 2 === 1}
              >
                <Recognition project={project} />
              </FeaturedWork>
            ))}
            {group.rows.length > 0 && (
              <div className="border-b border-border">
                {group.rows.map((project) => (
                  <WorkRow key={project.name} project={project} label={project.type} text={project.description}>
                    <Recognition project={project} />
                  </WorkRow>
                ))}
              </div>
            )}
          </div>
        </Section>
      ))}
    </>
  );
}
