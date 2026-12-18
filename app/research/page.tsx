import type { Metadata } from "next";
import Image from "next/image";
import ItemLink from "@/components/ItemLink";
import PageTitle from "@/components/PageTitle";
import { Row, bodyText } from "@/components/Editorial";
import { getImageSize } from "@/lib/images";
import { projects } from "@/data/projects";
import { research, researchPage } from "@/data/research";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "Research",
  description: pageDescriptions.research,
};

export default async function ResearchPage() {
  const photoSize = research.feature ? await getImageSize(research.feature.src) : null;
  const project = projects.find((item) => item.name === researchPage.project.projectName);

  return (
    <>
      <PageTitle>{researchPage.title}</PageTitle>

      <Row id="paper-heading" title={researchPage.paperTitle}>
        <h3 className="max-w-[32em] text-xl leading-snug font-semibold text-balance">
          {research.title}
        </h3>
        {research.detail && <p className={`mt-3 ${bodyText}`}>{research.detail}</p>}
        {research.description && (
          <p className={`mt-3 ${bodyText}`}>{research.description}</p>
        )}
        {research.feature && photoSize && (
          <Image
            src={research.feature.src}
            alt={research.feature.alt}
            width={photoSize.width}
            height={photoSize.height}
            sizes={`(min-width: 768px) ${photoSize.width}px, 100vw`}
            className="mt-6 h-auto w-full rounded border border-border"
            style={{ maxWidth: photoSize.width }}
          />
        )}
        {research.link && (
          <ItemLink
            label={research.link.label}
            href={research.link.href}
            context={research.title}
            className="mt-6 inline-block"
          />
        )}
      </Row>

      {project && (
        <Row id="project-heading" title={researchPage.project.title}>
          <h3 className="text-xl font-semibold">{project.name}</h3>
          <p className="mt-1 text-sm text-muted">{project.type}</p>
          <p className={`mt-3 ${bodyText}`}>{researchPage.project.text}</p>
          {project.tech && project.tech.length > 0 && (
            <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li
                  key={item}
                  className="rounded border border-border px-2 py-1 text-sm text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </Row>
      )}

      <Row id="interests-heading" title={researchPage.interests.title}>
        <ul className="space-y-2 text-[17px] leading-relaxed text-foreground md:text-lg">
          {researchPage.interests.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Row>
    </>
  );
}
