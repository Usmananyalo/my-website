import fs from "node:fs";
import path from "node:path";

const extensions = ["webp", "jpg", "jpeg", "png", "avif"];

/**
 * Returns the public URL of /images/<name>.<ext> if the file exists in
 * public/images, otherwise null. Checked at build time.
 */
export function findImage(name: string): string | null {
  for (const ext of extensions) {
    const file = `${name}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", "images", file))) {
      return `/images/${file}`;
    }
  }
  return null;
}
