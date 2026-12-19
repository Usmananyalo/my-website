import type { Metadata } from "next";
import InfoCard from "@/components/InfoCard";
import { PageHeader, Section, SectionHeading, TextLink } from "@/components/Editorial";
import { achievementGroups } from "@/data/achievements";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "Achievements",
  description: pageDescriptions.achievements,
};

export default function AchievementsPage() {
  const groups = achievementGroups.filter((group) => group.items.length > 0);

  return (
    <>
      <PageHeader title="Achievements">
        <nav aria-label="Achievement groups" className="mt-6">
          <ul className="flex flex-wrap gap-x-6">
            {groups.map((group) => (
              <li key={group.id}>
                <TextLink href={`#${group.id}`}>{group.title}</TextLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      {groups.map((group, i) => (
        <Section
          key={group.id}
          id={group.id}
          tone={i % 2 === 0 ? "soft" : "white"}
          labelledBy={`${group.id}-heading`}
        >
          <SectionHeading id={`${group.id}-heading`}>{group.title}</SectionHeading>
          <ul className="mt-8 grid gap-x-mid gap-y-12 split:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <InfoCard key={item.title} item={item} />
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
