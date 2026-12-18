import type { Metadata } from "next";
import { Intro, Row, TextLink, bodyText } from "@/components/Editorial";
import {
  build,
  education,
  exploring,
  goingTo,
  intro,
  leadership,
  starting,
  type AboutRow,
} from "@/data/about";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: pageDescriptions.about,
};

function TextRow({ row }: { row: AboutRow }) {
  return (
    <Row id={`${row.id}-heading`} title={row.title}>
      <p className={bodyText}>{row.text}</p>
      {row.link && (
        <TextLink href={row.link.href} className="mt-6">
          {row.link.label}
        </TextLink>
      )}
    </Row>
  );
}

export default function AboutPage() {
  return (
    <>
      <Intro heading={intro.heading} text={intro.text} />

      <TextRow row={build} />
      <TextRow row={exploring} />
      <TextRow row={starting} />

      <Row id={`${leadership.id}-heading`} title={leadership.title}>
        <ul className="space-y-3 text-[17px] leading-relaxed md:text-lg">
          {leadership.items.map((item) => (
            <li key={`${item.role}-${item.organization}`} className="max-w-[32em] text-muted">
              <span className="font-medium text-foreground">{item.role}</span>,{" "}
              {item.organization}
            </li>
          ))}
        </ul>
        <TextLink href={leadership.link.href} className="mt-6">
          {leadership.link.label}
        </TextLink>
      </Row>

      <TextRow row={education} />
      <TextRow row={goingTo} />
    </>
  );
}
