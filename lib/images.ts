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

/** Returns src if public/<src> exists, otherwise null. Checked at build time. */
export function publicFile(src: string): string | null {
  return fs.existsSync(path.join(process.cwd(), "public", src)) ? src : null;
}

/** Reads the pixel size of a JPEG, PNG or WebP file in public/. Null if unknown. */
export function imageSize(src: string): { width: number; height: number } | null {
  const file = path.join(process.cwd(), "public", src);
  if (!fs.existsSync(file)) return null;
  const b = fs.readFileSync(file);

  // PNG
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  // WebP
  if (b.length > 30 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    }
    if (chunk === "VP8 ") {
      return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    return null;
  }
  // JPEG: find a start-of-frame marker
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      const length = b.readUInt16BE(i + 2);
      const isFrame =
        marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isFrame) {
        return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      }
      i += 2 + length;
    }
  }
  return null;
}

/** Cached version of imageSize, safe to call while a page is being prerendered. */
export async function getImageSize(src: string) {
  "use cache";
  return imageSize(src);
}
