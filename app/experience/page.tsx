import type { Metadata } from "next";
import ExperienceList from "@/components/ExperienceList";
import { PageHeader, Section, SectionHeading, Split } from "@/components/Editorial";
import { educationItems } from "@/data/education";
import { leadership, work } from "@/data/experience";
import { pageDescriptions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/experience", title: "Experience", description: pageDescriptions.experience });

const sections = [
  { id: "work", title: "Work", items: work, descriptions: true },
  { id: "leadership", title: "Leadership", items: leadership, descriptions: true },
  { id: "education", title: "Education", items: educationItems, descriptions: false },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title="Experience" />
      {sections.map((section, i) => (
        <Section key={section.id} tone={i % 2 === 0 ? "soft" : "white"} labelledBy={`${section.id}-heading`}>
          <Split aside={<SectionHeading id={`${section.id}-heading`}>{section.title}</SectionHeading>}>
            <ExperienceList items={section.items} showDescriptions={section.descriptions} />
          </Split>
        </Section>
      ))}
    </>
  );
}
