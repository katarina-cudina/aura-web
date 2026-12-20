import { ImageResponse } from "next/og";
import BrandIcon from "@/components/BrandIcon";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Icon() {
  return new ImageResponse(<BrandIcon size={size.width} rounded />, size);
}
