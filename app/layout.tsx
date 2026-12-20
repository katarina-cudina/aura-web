import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Aura Caffe Bar",
  description: "Mjesto gdje kava ima bolji okus",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hr"
      data-scroll-behavior="smooth"
      className={`${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
