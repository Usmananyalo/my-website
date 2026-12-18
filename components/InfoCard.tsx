import type { InfoItem } from "@/data/research";

export default function InfoCard({ item }: { item: InfoItem }) {
  return (
    <li className="flex min-w-0 flex-col rounded-lg border border-border p-6 md:p-8">
      {item.label && <p className="text-sm text-muted">{item.label}</p>}
      <h3
        className={`text-xl font-semibold leading-snug ${item.label ? "mt-3" : ""}`}
      >
        {item.title}
      </h3>
      {item.date && <p className="mt-2 text-sm text-muted">{item.date}</p>}
      {item.detail && (
        <p className="mt-3 leading-relaxed text-muted">{item.detail}</p>
      )}
      {item.link && (
        <a
          href={item.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 self-start rounded font-medium text-accent underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {item.link.label}
          <span className="sr-only">: {item.title} (opens in a new tab)</span>
        </a>
      )}
    </li>
  );
}
