import Image from "next/image";

type AuraLogoProps = {
  variant: "white" | "cream" | "dark";
  alt?: string;
  className?: string;
  preload?: boolean;
};

export default function AuraLogo({
  variant,
  alt = "Aura",
  className,
  preload,
}: AuraLogoProps) {
  return (
    <Image
      src={`/assets/aura-logo-${variant}.svg`}
      alt={alt}
      width={300}
      height={86}
      className={className}
      preload={preload}
    />
  );
}
