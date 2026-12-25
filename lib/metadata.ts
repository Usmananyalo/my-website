import type { Metadata } from "next";
import { hero } from "@/data/home";
import { siteName } from "@/data/site";

/** Link preview card (LinkedIn, WhatsApp, X), drawn by lib/social-image.tsx. */
export const socialImageSize = { width: 1200, height: 630 };
export const socialImageAlt = `${siteName}, ${hero.role}`;
export const socialImageType = "image/png";

function socialImage(url: string) {
  return { url, ...socialImageSize, alt: socialImageAlt, type: socialImageType };
}

/**
 * Title, description, canonical link, Open Graph and Twitter card for one page.
 * A page's openGraph replaces the layout's whole openGraph (and the image it would inherit
 * from app/opengraph-image.tsx), so every page sets all of it, image included.
 * Leave out title for the homepage, which uses the site name alone.
 */
export function pageMetadata({ path, title, description }: { path: string; title?: string; description: string }): Metadata {
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  return {
    title: title ?? { absolute: siteName },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      url: path,
      title: fullTitle,
      description,
      images: [socialImage("/opengraph-image")],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [socialImage("/twitter-image")] },
  };
}
