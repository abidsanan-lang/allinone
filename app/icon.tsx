import fs from "node:fs";
import { ImageResponse } from "next/og";
import { publicFile } from "@/lib/assets";
import { siteConfig } from "@/lib/config";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";
export const dynamic = "force-static";

/** The official logo once it is added; a plain letter in brand navy until then. */
export default function Icon() {
  const file = publicFile(siteConfig.images.logo);
  const logo = file && `data:image/png;base64,${fs.readFileSync(file).toString("base64")}`;
  return new ImageResponse(
    logo ? (
      // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
      <img src={logo} width={96} height={96} style={{ objectFit: "contain" }} />
    ) : (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#102C65", color: "#fff", fontSize: 62, borderRadius: 16 }}>A</div>
    ),
    size,
  );
}
