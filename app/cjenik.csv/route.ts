import { pricelistCsv } from "@/content/pricelistCsv";

export const dynamic = "force-static";

export function GET() {
  return new Response(pricelistCsv(), {
    headers: { "Content-Type": "text/csv; charset=utf-8" },
  });
}
