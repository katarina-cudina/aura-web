import { cjenik, formatPrice } from "@/content/pricelist";
import { site } from "@/content/site";

const everyDay = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function priceRange(): string {
  const prices = cjenik.columns.flat().flatMap((section) => section.items.map((item) => item.price));
  return `${formatPrice(Math.min(...prices))} – ${formatPrice(Math.max(...prices))}`;
}

export function cafeStructuredData() {
  const home = new URL("/", site.url).href;

  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: site.name,
    description: site.slogan,
    url: home,
    image: new URL("/opengraph-image", site.url).href,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressCountry: site.address.countryCode,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: everyDay,
      opens: site.openingHours.opens,
      closes: site.openingHours.closes,
    },
    hasMap: site.links.maps,
    sameAs: [site.links.instagram],
    hasMenu: `${home}#${site.anchors.menu}`,
    priceRange: priceRange(),
  };
}
