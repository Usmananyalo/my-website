import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import ProjectCard from "@/components/ProjectCard";
import { projectGroups, projects } from "@/data/projects";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: pageDescriptions.projects,
};

const headingClass = "text-3xl font-semibold tracking-tight md:text-4xl";

export default function ProjectsPage() {
  const groups = projectGroups
    .map((group) => ({
      ...group,
      items: projects.filter((project) => project.group === group.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <PageTitle>Projects</PageTitle>
      {groups.map((group, index) => (
        <section
          key={group.id}
          aria-labelledby={`${group.id}-heading`}
          className={index === 0 ? "mt-8 md:mt-10" : "mt-10 md:mt-14"}
        >
          <h2 id={`${group.id}-heading`} className={headingClass}>
            {group.title}
          </h2>
          <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-2 md:gap-8">
            {group.items.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
