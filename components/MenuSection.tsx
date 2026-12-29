import MenuRow from "@/components/MenuRow";
import type { MenuItem, MenuSection as MenuSectionData } from "@/content/pricelist";

type MenuSectionProps = {
  section: MenuSectionData;
  referenceDate: string;
};

function itemKey(item: MenuItem, quantity?: string) {
  return [item.name, quantity, item.note].filter(Boolean).join("|");
}

export default function MenuSection({ section, referenceDate }: MenuSectionProps) {
  const titleId = `${section.id}-naslov`;

  return (
    <section
      id={section.id}
      aria-labelledby={titleId}
      className="scroll-mt-4 mobile:scroll-mt-[76px] rounded-[14px] border border-line bg-card px-[clamp(16px,4.5vw,32px)] pt-[clamp(20px,5vw,28px)] pb-[clamp(12px,3vw,20px)]"
    >
      <div className="flex items-baseline justify-between gap-3 border-b-2 border-accent pb-3">
        <h3
          id={titleId}
          className="text-[clamp(15px,4.2vw,18px)] leading-[1.3] font-medium tracking-[0.18em] uppercase"
        >
          {section.title}
        </h3>
      </div>
      <ul>
        {section.items.map((item) => {
          const quantity = item.size ?? section.unit;
          return (
            <MenuRow
              key={itemKey(item, quantity)}
              item={item}
              quantity={quantity}
              referenceDate={referenceDate}
            />
          );
        })}
      </ul>
    </section>
  );
}
