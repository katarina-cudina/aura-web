import type { MenuSection } from "@/content/pricelist";

type CategoryChipsProps = {
  sections: Pick<MenuSection, "id" | "title">[];
};

export default function CategoryChips({ sections }: CategoryChipsProps) {
  return (
    <nav aria-label="Kategorije cjenika" className="mb-[clamp(32px,8vw,56px)]">
      <ul className="flex flex-wrap justify-center gap-2 mobile:-mx-[clamp(16px,4vw,32px)] mobile:snap-x mobile:snap-proximity mobile:scroll-px-4 mobile:flex-nowrap mobile:justify-start mobile:overflow-x-auto mobile:px-[clamp(16px,4vw,32px)] mobile:pb-1 mobile:[scrollbar-width:none] mobile:[&::-webkit-scrollbar]:hidden">
        {sections.map((section) => (
          <li key={section.id} className="flex-none mobile:snap-start">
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
