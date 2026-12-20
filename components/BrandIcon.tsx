import { readFileSync } from "node:fs";
import { join } from "node:path";

const logoSvg = readFileSync(join(process.cwd(), "public/assets/aura-logo-white.svg"));

export const logoSrc = `data:image/svg+xml;base64,${logoSvg.toString("base64")}`;
export const logoRatio = 86 / 300;

type BrandIconProps = {
  size: number;
  rounded?: boolean;
};

export default function BrandIcon({ size, rounded = false }: BrandIconProps) {
  const logoWidth = Math.round(size * 0.84);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#604646",
        borderRadius: rounded ? size * 0.2 : 0,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logoSrc} alt="" width={logoWidth} height={Math.round(logoWidth * logoRatio)} />
    </div>
  );
}
