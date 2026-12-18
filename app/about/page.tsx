import type { Metadata } from "next";
import Image from "next/image";
import { Intro, Row, TextLink, bodyText } from "@/components/Editorial";
import ProjectPicture from "@/components/ProjectPicture";
import {
  award,
  build,
  buildProjects,
  education,
  exploring,
  exploringPhoto,
  goingTo,
  intro,
  leadership,
  starting,
  type AboutRow,
} from "@/data/about";
import { pageDescriptions, profilePhoto } from "@/data/site";
import { findImage, getImageSize } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description: pageDescriptions.about,
};

function RowLink({ row }: { row: AboutRow }) {
  if (!row.link) return null;
  return (
    <TextLink href={row.link.href} className="mt-5">
      {row.link.label}
    </TextLink>
  );
}

function TextRow({ row }: { row: AboutRow }) {
  return (
    <Row id={`${row.id}-heading`} title={row.title}>
      <p className={bodyText}>{row.text}</p>
      <RowLink row={row} />
    </Row>
  );
}

export default async function AboutPage() {
  const photoSrc = findImage(profilePhoto.image);
  const exploringSize = exploringPhoto ? await getImageSize(exploringPhoto.src) : null;

  return (
    <>
      <Intro
        heading={intro.heading}
        text={intro.text}
        photo={photoSrc ? { src: photoSrc, alt: profilePhoto.alt } : null}
      />

      <Row id={`${build.id}-heading`} title={build.title}>
        <p className={bodyText}>{build.text}</p>
        {buildProjects.length > 0 && (
          <ul className="mt-6 grid max-w-[30rem] grid-cols-2 gap-4">
            {buildProjects.map((project) => (
              <li key={project.name}>
                <ProjectPicture project={project} sizes="240px" small />
                <p className="mt-2 text-sm text-muted">{project.name}</p>
              </li>
            ))}
          </ul>
        )}
        <RowLink row={build} />
      </Row>

      <Row id={`${exploring.id}-heading`} title={exploring.title}>
        <div
          className={`grid gap-6 ${exploringSize ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-10" : ""}`}
        >
          <div className="min-w-0">
            <p className={bodyText}>{exploring.text}</p>
            <RowLink row={exploring} />
          </div>
          {exploringPhoto && exploringSize && (
            <Image
              src={exploringPhoto.src}
              alt={exploringPhoto.alt}
              width={exploringSize.width}
              height={exploringSize.height}
              sizes="(min-width: 1024px) 288px, (min-width: 480px) 480px, 100vw"
              className="h-auto w-full max-w-[480px] rounded-md border border-border"
            />
          )}
        </div>
      </Row>

      <TextRow row={starting} />

      <Row id={`${leadership.id}-heading`} title={leadership.title}>
        <ul className="space-y-3 text-[17px] leading-relaxed md:text-lg">
          {leadership.items.map((item) => (
            <li key={`${item.role}-${item.organization}`} className="max-w-[32em] text-foreground">
              <span className="font-medium">{item.role}</span>, {item.organization}
            </li>
          ))}
        </ul>
        <TextLink href={leadership.link.href} className="mt-5">
          {leadership.link.label}
        </TextLink>
      </Row>

      <Row id={`${education.id}-heading`} title={education.title}>
        <p className={bodyText}>{education.text}</p>
        <p className="mt-4 text-[17px] leading-relaxed font-medium text-foreground md:text-lg">
          {award.title}
        </p>
        <p className="text-base text-muted">{award.detail}</p>
      </Row>

      <TextRow row={goingTo} />
    </>
  );
}
