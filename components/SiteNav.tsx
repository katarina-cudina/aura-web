import { site } from "@/content/site";

export default function SiteNav() {
  return (
    <nav
      aria-label="Glavna navigacija"
      className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,5vw,32px)] py-4"
    >
      <a
        href={`#${site.anchors.top}`}
        className="text-[22px] font-light tracking-[0.3em] text-cream no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foam"
      >
        AURA
      </a>
      <a
        href={`#${site.anchors.contact}`}
        className="py-3 text-[14px] tracking-[0.18em] text-foam uppercase no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foam"
      >
        Kontakt
      </a>
    </nav>
  );
}
