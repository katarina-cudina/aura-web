import { ImageResponse } from "next/og";
import { logoRatio, logoSrc } from "@/components/BrandIcon";
import { site } from "@/content/site";

export const alt = `${site.name} – ${site.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const logoWidth = 520;
const scale = logoWidth / 300;

export default function OpengraphImage() {
  const line = <div style={{ flex: 1, height: 2 * scale, background: "#ffffff" }} />;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32 * scale,
          background: "#604646",
        }}
      >
        <div style={{ width: logoWidth, display: "flex", flexDirection: "column", gap: 18 * scale }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={logoWidth} height={Math.round(logoWidth * logoRatio)} />
          <div style={{ display: "flex", alignItems: "center", gap: 14 * scale }}>
            {line}
            <div
              style={{
                fontSize: 15 * scale,
                letterSpacing: 0.42 * 15 * scale,
                marginRight: -0.42 * 15 * scale,
                color: "#ffffff",
              }}
            >
              CAFFE BAR
            </div>
            {line}
          </div>
        </div>
        <div style={{ fontSize: 18 * scale, letterSpacing: 0.12 * 18 * scale, color: "#d8c8b8" }}>
          {site.slogan}
        </div>
      </div>
    ),
    size,
  );
}
