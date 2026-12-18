import type { Metadata } from "next";
import Link from "next/link";
import {
  closing,
  education,
  focus,
  intro,
  leadership,
  selectedWork,
} from "@/data/about";
import { pageDescriptions } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: pageDescriptions.about,
};

// 32em is about 65 characters of body text.
const bodyText = "max-w-[32em] text-[17px] leading-relaxed text-pretty text-muted md:text-lg";
const sectionSpacing = "mt-14 md:mt-24";
const linkClass =
  "inline-block rounded font-medium text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Row({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`${sectionSpacing} grid gap-6 border-t border-border pt-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16`}
    >
      <h2 id={id} className="text-xl font-semibold tracking-tight md:text-lg">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="pt-4 md:pt-12">
        <h1 className="max-w-4xl text-[2rem] leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {/* Keep "end to end" on one line. */}
          {intro.heading.replace("end to end", "end\u00a0to\u00a0end")}
        </h1>
        <p className={`mt-8 ${bodyText}`}>{intro.text}</p>
      </section>

      <Row id="work-heading" title={selectedWork.title}>
        <ul className="space-y-10">
          {selectedWork.items.map(({ project, text }) => (
            <li key={project.name}>
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="mt-1 text-sm text-muted">{project.type}</p>
              <p className={`mt-3 ${bodyText}`}>{text}</p>
            </li>
          ))}
        </ul>
        <Link href={selectedWork.link.href} className={`mt-10 ${linkClass}`}>
          {selectedWork.link.label}
        </Link>
      </Row>

      <Row id="focus-heading" title={focus.title}>
        <ul className="divide-y divide-border">
          {focus.items.map((item) => (
            <li key={item.title} className="py-6 first:pt-0 last:pb-0">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className={`mt-2 ${bodyText}`}>{item.text}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row id="leadership-heading" title={leadership.title}>
        <ul className="space-y-3 text-[17px] leading-relaxed md:text-lg">
          {leadership.items.map((item) => (
            <li key={`${item.role}-${item.organization}`} className="max-w-[32em] text-muted">
              <span className="font-medium text-foreground">{item.role}</span>,{" "}
              {item.organization}
              {item.dates && (
                <>
                  , <span className="whitespace-nowrap">{item.dates}</span>
                </>
              )}
            </li>
          ))}
        </ul>
        <Link href={leadership.link.href} className={`mt-8 ${linkClass}`}>
          {leadership.link.label}
        </Link>
      </Row>

      <Row id="education-heading" title={education.title}>
        <p className={bodyText}>{education.text}</p>
      </Row>

      <section
        aria-label="Get in touch"
        className={`${sectionSpacing} border-t border-border pt-8`}
      >
        <p className="max-w-[40ch] text-2xl leading-snug font-semibold tracking-tight text-balance md:text-3xl">
          {closing.text}
        </p>
        <Link href={closing.link.href} className={`mt-6 ${linkClass}`}>
          {closing.link.label}
        </Link>
      </section>
    </>
  );
}
