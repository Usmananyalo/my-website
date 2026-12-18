import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import { aboutParagraphs } from "@/data/about";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: pageDescriptions.about,
};

export default function AboutPage() {
  return (
    <>
      <PageTitle>About</PageTitle>
      <div className="mt-8 max-w-2xl space-y-6 text-lg leading-relaxed text-muted">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}
