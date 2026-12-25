import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { hero } from "@/data/home";
import { photos, siteName } from "@/data/site";
import { socialImageSize } from "@/lib/metadata";

export { socialImageAlt, socialImageSize, socialImageType } from "@/lib/metadata";

/** Navy and text-on-navy colours from app/globals.css. */
const navy = "#244a73";
const onNavy = "#ffffff";
const onNavySoft = "#dce5ef";

/** The portrait as a data URL. Cached, so the image is built once at build time. */
async function portraitDataUrl() {
  "use cache";
  const portrait = await readFile(path.join(process.cwd(), "public", "images", `${photos.portrait.image}.jpg`));
  return `data:image/jpeg;base64,${portrait.toString("base64")}`;
}

/** Link preview card (LinkedIn, WhatsApp, X): name, role and portrait on navy. */
export async function renderSocialImage() {
  const portraitSrc = await portraitDataUrl();
  // The portrait is 808x1010: 504 wide at the full 630 height.
  const portraitWidth = 504;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: navy }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: socialImageSize.width - portraitWidth,
            padding: "0 48px 0 80px",
          }}
        >
          <div style={{ display: "flex", width: 72, height: 6, background: onNavySoft, marginBottom: 36 }} />
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1.1, color: onNavy, letterSpacing: -1 }}>
            {siteName}
          </div>
          <div style={{ display: "flex", fontSize: 30, lineHeight: 1.35, color: onNavySoft, marginTop: 24 }}>
            {hero.role}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG, not a page */}
        <img src={portraitSrc} width={portraitWidth} height={socialImageSize.height} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    socialImageSize,
  );
}
