import { cjenikCsv } from "@/content/cjenikCsv";

export const dynamic = "force-static";

export function GET() {
  return new Response(cjenikCsv(), {
    headers: { "Content-Type": "text/csv; charset=utf-8" },
  });
}
