import type { Metadata } from "next";
import { pageDescriptions } from "@/data/site";
import PageTitle from "@/components/PageTitle";
import ExperienceList from "@/components/ExperienceList";
import { leadership, work } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: pageDescriptions.experience,
};

const headingClass = "text-3xl font-semibold tracking-tight md:text-4xl";

export default function ExperiencePage() {
  return (
    <>
      <PageTitle>Experience</PageTitle>

      <section aria-labelledby="work-heading" className="mt-12 md:mt-16">
        <h2 id="work-heading" className={headingClass}>
          Work
        </h2>
        <ExperienceList items={work} showDescriptions />
      </section>

      <section aria-labelledby="leadership-heading" className="mt-16 md:mt-24">
        <h2 id="leadership-heading" className={headingClass}>
          Leadership
        </h2>
        <ExperienceList items={leadership} showDescriptions />
      </section>
    </>
  );
}
