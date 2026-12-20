import { cjenik, csvName, formatAmount, type Cjenik } from "@/content/pricelist";

const header = [
  "naziv",
  "maloprodajna_cijena",
  "posebni_oblik_prodaje",
  "sidrena_cijena",
  "datum_sidrene_cijene",
];

export function pricelistCsv(data: Cjenik = cjenik): string {
  const items = data.columns.flat().flatMap((section) => section.items);
  const anchorDate = data.referenceDate.replace(/\.$/, "");

  const rows = [
    header.join(";"),
    ...items.map((item) =>
      [
        csvName(item),
        formatAmount(item.price),
        item.specialSale,
        formatAmount(item.basePrice),
        anchorDate,
      ].join(";"),
    ),
  ];

  return "\uFEFF" + rows.join("\r\n") + "\r\n";
}
