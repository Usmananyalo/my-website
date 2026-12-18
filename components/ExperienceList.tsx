import ItemLink from "@/components/ItemLink";
import PhotoStrip from "@/components/PhotoStrip";
import type { ExperienceItem } from "@/data/experience";

type ExperienceListProps = {
  items: ExperienceItem[];
  showDescriptions?: boolean;
};

export default function ExperienceList({
  items,
  showDescriptions = false,
}: ExperienceListProps) {
  return (
    <ul className="mt-6 border-b border-border md:mt-8">
      {items.map((item) => (
        <li
          key={`${item.role}-${item.organization}`}
          className="flex flex-col gap-1 border-t border-border py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <div className="min-w-0">
            <h3 className="font-semibold">{item.role}</h3>
            <p className="text-foreground">{item.organization}</p>
            {showDescriptions && item.description && (
              <p className="mt-2 max-w-2xl leading-relaxed text-foreground">
                {item.description}
              </p>
            )}
            {showDescriptions && item.link && (
              <ItemLink
                label={item.link.label}
                href={item.link.href}
                context={`${item.role}, ${item.organization}`}
                className="mt-3 inline-block"
              />
            )}
            {showDescriptions && item.photo && (
              <PhotoStrip photos={[item.photo]} className="mt-4" />
            )}
          </div>
          {item.dates && (
            <p className="shrink-0 text-sm text-muted">{item.dates}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
