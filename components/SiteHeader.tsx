import AuraLogo from "@/components/AuraLogo";
import SiteNav from "@/components/SiteNav";
import ViewMenuButton from "@/components/ViewMenuButton";
import { site } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="bg-plum text-cream">
      <SiteNav />
      <div
        id={site.anchors.top}
        className="mx-auto flex max-w-[1180px] flex-col items-center gap-[clamp(24px,6vw,32px)] px-[clamp(20px,5vw,32px)] pt-[clamp(40px,10vw,72px)] pb-[clamp(64px,14vw,104px)] text-center"
      >
        <h1 className="m-0 flex w-full max-w-[clamp(220px,64vw,300px)] flex-col items-stretch gap-[18px] font-normal">
          <AuraLogo variant="white" alt="Aura" preload className="block h-auto w-full" />
          <span className="flex items-center gap-3.5">
            <span aria-hidden="true" className="h-0.5 flex-1 bg-white" />
            <span className="-mr-[0.42em] text-[15px] tracking-[0.42em] whitespace-nowrap text-white uppercase">
              Caffe Bar
            </span>
            <span aria-hidden="true" className="h-0.5 flex-1 bg-white" />
          </span>
        </h1>
        <p className="m-0 text-[clamp(16px,4.4vw,18px)] leading-normal font-light tracking-[0.12em] text-foam-muted">
          {site.slogan}
        </p>
        <ViewMenuButton />
      </div>
    </header>
  );
}
