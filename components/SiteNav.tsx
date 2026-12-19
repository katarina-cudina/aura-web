"use client";

const links = [
  { href: "#cjenik", label: "Cjenik" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function SiteNav() {
  function handleNavClick() {}

  return (
    <nav
      aria-label="Glavna navigacija"
      className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,5vw,32px)] py-4"
    >
      <a
        href="#vrh"
        onClick={handleNavClick}
        className="text-[22px] font-light tracking-[0.3em] text-cream no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foam"
      >
        AURA
      </a>
      <div className="flex flex-wrap gap-[clamp(20px,5vw,28px)] text-[14px] tracking-[0.18em] uppercase">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={handleNavClick}
            className="py-3 text-foam no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foam"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
