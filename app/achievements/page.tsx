import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import InfoCard from "@/components/InfoCard";
import { achievementGroups } from "@/data/achievements";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "Achievements",
  description: pageDescriptions.achievements,
};

const headingClass = "text-3xl font-semibold tracking-tight md:text-4xl";

export default function AchievementsPage() {
  const groups = achievementGroups.filter((group) => group.items.length > 0);

  return (
    <>
      <PageTitle>Achievements</PageTitle>
      {groups.map((group, index) => (
        <section
          key={group.id}
          aria-labelledby={`${group.id}-heading`}
          className={index === 0 ? "mt-12 md:mt-16" : "mt-16 md:mt-24"}
        >
          <h2 id={`${group.id}-heading`} className={headingClass}>
            {group.title}
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {group.items.map((item) => (
              <InfoCard key={item.title} item={item} />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
