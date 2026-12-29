import CategoryChips from "@/components/CategoryChips";
import CsvDownloadButton from "@/components/CsvDownloadButton";
import MenuSection from "@/components/MenuSection";
import { cjenik, priceNote } from "@/content/pricelist";
import { site } from "@/content/site";

export default function PriceList() {
  const { columns, referenceDate } = cjenik;

  return (
    <main
      id={site.anchors.menu}
      className="mx-auto w-full max-w-[1180px] px-[clamp(16px,4vw,32px)] pt-[clamp(48px,12vw,88px)] pb-[clamp(56px,12vw,96px)]"
    >
      <div className="mb-[clamp(24px,6vw,40px)] flex flex-col items-center gap-3 text-center">
        <h2 className="text-[13px] font-normal tracking-[0.3em] text-accent uppercase">Cjenik</h2>
      </div>

      <CategoryChips sections={columns.flat().map(({ id, title }) => ({ id, title }))} />

      <div className="flex flex-wrap items-start gap-[clamp(20px,5vw,32px)]">
        {columns.map((sections) => (
          <div
            key={sections[0].id}
            className="flex min-w-0 flex-[1_1_440px] flex-col gap-[clamp(20px,5vw,32px)]"
          >
            {sections.map((section) => (
              <MenuSection key={section.id} section={section} referenceDate={referenceDate} />
            ))}
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm leading-[1.6] text-ink-soft italic">{priceNote(referenceDate)}</p>

      <CsvDownloadButton />
    </main>
  );
}
