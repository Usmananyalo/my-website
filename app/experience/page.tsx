import type { Metadata } from "next";
import { pageDescriptions } from "@/data/site";
import PageTitle from "@/components/PageTitle";
import ExperienceList from "@/components/ExperienceList";
import { leadership, work } from "@/data/experience";
import { educationItems } from "@/data/education";

export const metadata: Metadata = {
  title: "Experience",
  description: pageDescriptions.experience,
};

const headingClass = "text-3xl font-semibold tracking-tight md:text-4xl";

export default function ExperiencePage() {
  return (
    <>
      <PageTitle>Experience</PageTitle>

      <section aria-labelledby="work-heading" className="mt-8 md:mt-10">
        <h2 id="work-heading" className={headingClass}>
          Work
        </h2>
        <ExperienceList items={work} showDescriptions />
      </section>

      <section aria-labelledby="leadership-heading" className="mt-10 md:mt-14">
        <h2 id="leadership-heading" className={headingClass}>
          Leadership
        </h2>
        <ExperienceList items={leadership} showDescriptions />
      </section>

      <section aria-labelledby="education-heading" className="mt-10 md:mt-14">
        <h2 id="education-heading" className={headingClass}>
          Education
        </h2>
        <ExperienceList items={educationItems} />
      </section>
    </>
  );
}
