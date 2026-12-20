import data from "./cjenik.json";

export type MenuItem = {
  name: string;
  size?: string;
  note?: string;
  csvName?: string;
  price: number;
  basePrice: number;
  specialSale: string;
};

export type MenuSection = {
  id: string;
  title: string;
  unit?: string;
  items: MenuItem[];
};

export type Cjenik = {
  referenceDate: string;
  columns: MenuSection[][];
};

const cjenik: Cjenik = data;

export function formatAmount(value: number): string {
  return value.toFixed(2).replace(".", ",");
}

export function formatPrice(value: number): string {
  return `${formatAmount(value)} €`;
}

export function csvName(item: MenuItem): string {
  return item.csvName ?? item.name;
}

export function priceNote(referenceDate: string): string {
  return `Cijena na ${referenceDate} je maloprodajna cijena na taj dan (odnosno na dan stavljanja novog proizvoda u ponudu).`;
}

function isValidPrice(value: unknown): boolean {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return false;
  }
  const cents = value * 100;
  return Math.abs(cents - Math.round(cents)) < 1e-9;
}

function validateCjenik(data: Cjenik): void {
  const errors: string[] = [];

  if (!/^\d{2}\.\d{2}\.\d{4}\.$/.test(data.referenceDate)) {
    errors.push(`referenceDate "${data.referenceDate}" must look like 10.09.2026.`);
  }

  const ids = new Set<string>();
  const csvNames = new Set<string>();
  for (const section of data.columns.flat()) {
    const where = `"${section.title}"`;
    if (!section.id.trim()) errors.push(`${where}: id is empty`);
    if (ids.has(section.id)) errors.push(`${where}: id "${section.id}" is used twice`);
    ids.add(section.id);
    if (!section.title.trim()) errors.push(`section "${section.id}": title is empty`);
    if (section.items.length === 0) errors.push(`${where}: has no items`);

    section.items.forEach((item, index) => {
      const at = `${where}, item ${index + 1} "${item.name}"`;
      if (!item.name.trim()) errors.push(`${at}: name is empty`);
      if (typeof item.specialSale !== "string" || !item.specialSale.trim()) {
        errors.push(`${at}: specialSale is missing, e.g. "No"`);
      }

      const name = csvName(item);
      if (!name.trim()) errors.push(`${at}: csvName is empty`);
      if (/[;\r\n]/.test(name + (item.specialSale ?? ""))) {
        errors.push(`${at}: csvName and specialSale must not contain ";" or line breaks`);
      }
      if (csvNames.has(name)) {
        errors.push(`${at}: CSV name "${name}" is used twice; give the items different csvName values`);
      }
      csvNames.add(name);
      if (!isValidPrice(item.price)) {
        errors.push(`${at}: price ${JSON.stringify(item.price)} must be a positive number with at most 2 decimals, e.g. 2.5`);
      }
      if (!isValidPrice(item.basePrice)) {
        errors.push(`${at}: basePrice ${JSON.stringify(item.basePrice)} must be a positive number with at most 2 decimals, e.g. 2.5`);
      }
    });
  }

  if (errors.length > 0) {
    throw new Error(`Cjenik has ${errors.length} error(s):\n- ${errors.join("\n- ")}`);
  }

  const itemCount = data.columns.flat().reduce((count, section) => count + section.items.length, 0);
  console.info(`Cjenik: ${itemCount} items checked`);
}

validateCjenik(cjenik);

export { cjenik };
