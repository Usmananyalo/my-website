import type { Metadata } from "next";
import { cardGrid } from "@/components/Card";
import InfoCard from "@/components/InfoCard";
import { PageHeader, Section, SectionHeading, TextLink } from "@/components/Editorial";
import { achievementGroups } from "@/data/achievements";
import { pageDescriptions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/achievements", title: "Achievements", description: pageDescriptions.achievements });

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
          <ul className={`mt-7 ${cardGrid}`}>
            {group.items.map((item) => (
              <li key={item.title}>
                <InfoCard item={item} />
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
