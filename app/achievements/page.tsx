import type { Metadata } from "next";
import { pageDescriptions } from "@/data/site";
import PageTitle from "@/components/PageTitle";
import InfoCard from "@/components/InfoCard";
import { research } from "@/data/research";
import { certifications } from "@/data/achievements";

export const metadata: Metadata = {
  title: "Achievements",
  description: pageDescriptions.achievements,
};

const headingClass = "text-3xl font-semibold tracking-tight md:text-4xl";

export default function AchievementsPage() {
  return (
    <>
      <PageTitle>Achievements</PageTitle>

      <section aria-labelledby="research-heading" className="mt-12 md:mt-16">
        <h2 id="research-heading" className={headingClass}>
          Research
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          <InfoCard item={research} />
        </ul>
      </section>

      <section
        aria-labelledby="certifications-heading"
        className="mt-16 md:mt-24"
      >
        <h2 id="certifications-heading" className={headingClass}>
          Certifications
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {certifications.map((item) => (
            <InfoCard key={item.title} item={item} />
          ))}
        </ul>
      </section>
    </>
  );
}
