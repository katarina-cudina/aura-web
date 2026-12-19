"use client";

import { site } from "@/content/site";

export default function ViewMenuButton() {
  function handleClick() {}

  return (
    <a
      href={`#${site.anchors.menu}`}
      onClick={handleClick}
      className="inline-flex min-h-12 items-center rounded-full border border-foam-muted px-8 text-[14px] tracking-[0.2em] text-cream uppercase no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foam"
    >
      Pogledaj cjenik
    </a>
  );
}
