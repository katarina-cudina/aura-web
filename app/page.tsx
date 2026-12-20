import JsonLd from "@/components/JsonLd";
import PriceList from "@/components/PriceList";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { cafeStructuredData } from "@/content/structuredData";

export default function Home() {
  return (
    <>
      <JsonLd data={cafeStructuredData()} />
      <SiteHeader />
      <PriceList />
      <SiteFooter />
    </>
  );
}
