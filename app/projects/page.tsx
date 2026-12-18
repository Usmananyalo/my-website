import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: pageDescriptions.projects,
};

export default function ProjectsPage() {
  return (
    <>
      <PageTitle>Projects</PageTitle>
      <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </>
  );
}
