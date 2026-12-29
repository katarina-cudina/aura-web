"use client";

import { useEffect, useRef } from "react";
import { useActiveSection } from "@/components/useActiveSection";
import type { MenuSection } from "@/content/pricelist";

type CategoryChipsProps = {
  sections: Pick<MenuSection, "id" | "title">[];
};

export default function CategoryChips({ sections }: CategoryChipsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const activeId = useActiveSection(sections.map((section) => section.id));
  const activeIndex = sections.findIndex((section) => section.id === activeId);

  useEffect(() => {
    const list = listRef.current;
    const items = list?.querySelectorAll("li");
    if (list && items?.length) {
      list.scrollTo({ left: items[Math.max(activeIndex, 0)].offsetLeft - items[0].offsetLeft });
    }
  }, [activeIndex]);

  return (
    <nav
      aria-label="Kategorije cjenika"
      className="mb-[clamp(32px,8vw,56px)] mobile:sticky mobile:top-0 mobile:z-10 mobile:-mx-[clamp(16px,4vw,32px)] mobile:-mt-2 mobile:mb-[calc(clamp(32px,8vw,56px)-4px)] mobile:bg-cream mobile:py-2 mobile:after:pointer-events-none mobile:after:absolute mobile:after:inset-x-0 mobile:after:top-full mobile:after:h-4 mobile:after:bg-linear-to-b mobile:after:from-cream mobile:after:to-transparent"
    >
      <ul
        ref={listRef}
        className="flex flex-wrap justify-center gap-2 motion-safe:scroll-smooth mobile:snap-x mobile:snap-proximity mobile:scroll-px-[clamp(16px,4vw,32px)] mobile:flex-nowrap mobile:justify-start mobile:overflow-x-auto mobile:px-[clamp(16px,4vw,32px)] mobile:[scrollbar-width:none] mobile:[&::-webkit-scrollbar]:hidden"
      >
        {sections.map((section) => (
          <li key={section.id} className="flex-none mobile:snap-start mobile:last:min-w-full">
            <a
              href={`#${section.id}`}
              className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-card px-[18px] text-[13px] tracking-[0.1em] whitespace-nowrap text-ink-soft uppercase no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
