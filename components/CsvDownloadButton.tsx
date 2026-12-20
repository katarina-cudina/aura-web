export default function CsvDownloadButton() {
  return (
    <div className="mt-6 flex justify-center">
      <a
        href="/cjenik.csv"
        download="aura-cjenik.csv"
        className="box-border inline-flex min-h-12 max-w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-[clamp(20px,5vw,28px)] text-center text-[15px] tracking-[0.04em] text-cream no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v11" />
          <path d="M7 10l5 5 5-5" />
          <path d="M5 20h14" />
        </svg>
        Preuzmi cjenik u CSV formatu
      </a>
    </div>
  );
}
