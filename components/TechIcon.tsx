import {
  siDjango,
  siDocker,
  siExpress,
  siGit,
  siGithubactions,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPandas,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siScikitlearn,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

/**
 * Official icons from the simple-icons package. Technologies without an
 * official icon there (Java, SQL, OpenAI API, RAG) show their name only.
 */
const icons: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  React: siReact,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Django: siDjango,
  "Tailwind CSS": siTailwindcss,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  Supabase: siSupabase,
  "Scikit-learn": siScikitlearn,
  Pandas: siPandas,
  Git: siGit,
  "GitHub Actions": siGithubactions,
  Docker: siDocker,
  Vercel: siVercel,
};

/** Card backgrounds in light and dark mode (--color-card in app/globals.css). */
const cardLight = "#ffffff";
const cardDark = "#18202b";

function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i + 1, i + 3), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The brand colour where it shows clearly on the card, otherwise the text colour. */
function colorOn(brand: string, background: string) {
  return contrast(brand, background) >= 1.6 ? brand : "currentColor";
}

/** A technology's icon in its brand colour, or nothing if it has none. */
export default function TechIcon({ name }: { name: string }) {
  const icon = icons[name];
  if (!icon) return null;
  const brand = `#${icon.hex}`;
  const style = {
    "--icon-light": colorOn(brand, cardLight),
    "--icon-dark": colorOn(brand, cardDark),
  } as React.CSSProperties;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      style={style}
      className="size-4 shrink-0 fill-(--icon-light) dark:fill-(--icon-dark)"
    >
      <path d={icon.path} />
    </svg>
  );
}
