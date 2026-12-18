import type { InfoItem } from "@/data/research";

export default function InfoCard({ item }: { item: InfoItem }) {
  return (
    <li className="min-w-0 rounded-lg border border-border p-6 md:p-8">
      <p className="text-sm text-muted">{item.label}</p>
      <h3 className="mt-3 text-xl font-semibold leading-snug">{item.title}</h3>
      {item.detail && (
        <p className="mt-3 leading-relaxed text-muted">{item.detail}</p>
      )}
    </li>
  );
}
