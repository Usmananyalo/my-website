import type { Metadata } from "next";
import InfoCard from "@/components/InfoCard";
import { PageHeader, Section, SectionHeading } from "@/components/Editorial";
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
      <PageHeader title="Achievements" />
      {groups.map((group, i) => (
        <Section key={group.id} tone={i % 2 === 0 ? "soft" : "white"} labelledBy={`${group.id}-heading`}>
          <SectionHeading id={`${group.id}-heading`}>{group.title}</SectionHeading>
          <ul className="mt-8 grid gap-x-mid gap-y-10 split:grid-cols-2">
            {group.items.map((item) => (
              <InfoCard key={item.title} item={item} wide={group.items.length === 1} />
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
