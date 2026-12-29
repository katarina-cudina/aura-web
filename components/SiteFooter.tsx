import AuraLogo from "@/components/AuraLogo";
import { site } from "@/content/site";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foam";

export default function SiteFooter() {
  const { address, openingHours, company, links } = site;

  return (
    <footer id={site.anchors.contact} className="bg-espresso text-foam">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-[clamp(28px,7vw,40px)] px-[clamp(20px,5vw,32px)] pt-[clamp(40px,10vw,56px)] pb-[clamp(44px,10vw,64px)]">
        <div className="flex flex-wrap justify-between gap-[clamp(28px,7vw,48px)]">
          <div className="flex flex-col gap-2 text-[15px] leading-normal">
            <span className="text-[13px] tracking-[0.2em] text-foam-label uppercase">Adresa</span>
            <a
              href={links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col gap-2 text-foam underline decoration-line-dark underline-offset-4 hover:decoration-foam ${focusRing}`}
            >
              <span className="flex gap-1.5">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-[3px] -ml-[3px] flex-none">
                  <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                <span>{address.street}</span>
              </span>
              <span>
                {address.city}, {address.country}
              </span>
            </a>
          </div>
          <div className="flex flex-col gap-2 text-[15px] leading-normal">
            <span className="text-[13px] tracking-[0.2em] text-foam-label uppercase">Radno vrijeme</span>
            <span>{openingHours.days}</span>
            <span>{openingHours.hours}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6">
          <AuraLogo variant="cream" alt="Aura" className="block h-auto w-24 flex-none" />
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aura Caffe Bar na Instagramu"
            className={`inline-flex size-11 flex-none items-center justify-center rounded-full border border-line-dark text-cream ${focusRing}`}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
      <div className="border-t border-ink-soft">
        <p className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,32px)] py-5 text-[13px] text-foam-label">
          {company.name} · OIB: {company.oib}
        </p>
      </div>
    </footer>
  );
}
