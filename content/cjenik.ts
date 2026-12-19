export type MenuItem = {
  name: string;
  size?: string;
  note?: string;
  price: number;
  basePrice: number;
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

const cjenik: Cjenik = {
  referenceDate: "10.09.2026.",
  columns: [
    [
      {
        id: "topli",
        title: "Topli napitci",
        unit: "šalica",
        items: [
          { name: "Espresso", price: 1.6, basePrice: 1.6 },
          { name: "Espresso dupli", price: 2.8, basePrice: 2.8 },
          { name: "Kava s mlijekom", note: "velika", price: 1.9, basePrice: 1.9 },
          { name: "Kava s mlijekom", note: "mala", price: 1.7, basePrice: 1.7 },
          { name: "Kava sa šlagom", price: 2.2, basePrice: 2.2 },
          { name: "Bezkofeinska kava", price: 1.9, basePrice: 1.9 },
          { name: "Bezkofeinska kava s mlijekom", price: 2.0, basePrice: 2.0 },
          { name: "Bijela kava", price: 2.0, basePrice: 2.0 },
          { name: "Čokolada", price: 3.0, basePrice: 3.0 },
          { name: "Cappuccino", price: 2.0, basePrice: 2.0 },
          { name: "Nescafe", price: 2.0, basePrice: 2.0 },
          { name: "Čaj", price: 1.8, basePrice: 1.8 },
          { name: "Čaj s medom", price: 2.0, basePrice: 2.0 },
          { name: "Med", size: "porcija", price: 0.2, basePrice: 0.2 },
          { name: "Šlag", size: "porcija", price: 1.0, basePrice: 1.0 },
        ],
      },
      {
        id: "negazirani",
        title: "Negazirani sokovi",
        items: [
          { name: "Jana", size: "0,33 l", price: 2.0, basePrice: 2.0 },
          { name: "Jana", size: "0,75 l", price: 3.0, basePrice: 3.0 },
          { name: "Jana vitamin", size: "0,33 l", note: "naranča, limun", price: 2.9, basePrice: 2.9 },
          { name: "Cedevita", note: "4 okusa", price: 2.5, basePrice: 2.5 },
          { name: "Jana ledeni čaj", size: "0,33 l", note: "2 okusa", price: 2.5, basePrice: 2.5 },
        ],
      },
      {
        id: "prirodni",
        title: "Prirodni sokovi",
        items: [
          { name: "Juice nektar naranča", size: "0,20 l", price: 2.8, basePrice: 2.8 },
          { name: "Juice ribiz", size: "0,20 l", price: 2.8, basePrice: 2.8 },
          { name: "Juice nektar marelica", size: "0,20 l", price: 2.8, basePrice: 2.8 },
          { name: "Juice nektar jabuka", size: "0,20 l", price: 2.8, basePrice: 2.8 },
        ],
      },
      {
        id: "presani",
        title: "Hladno prešani sokovi",
        items: [
          { name: "Orange Boost", size: "0,40 l", price: 3.5, basePrice: 3.5 },
          { name: "Fresh Lemon", size: "0,40 l", price: 3.0, basePrice: 3.0 },
          { name: "Sunrise", size: "0,40 l", note: "naranča, jabuka, mrkva", price: 3.5, basePrice: 3.5 },
          { name: "Aura mix", size: "0,40 l", note: "cikla, mrkva, naranča, đumbir", price: 4.5, basePrice: 4.5 },
        ],
      },
      {
        id: "pivo",
        title: "Pivo",
        items: [
          { name: "Ožujsko", size: "0,33 l", price: 3.0, basePrice: 3.0 },
          { name: "Karlovačko", size: "0,50 l", price: 4.0, basePrice: 4.0 },
          { name: "Heineken", size: "0,33 l", price: 3.5, basePrice: 3.5 },
          { name: "Pan", size: "0,33 l", price: 3.0, basePrice: 3.0 },
          { name: "Franziskaner", size: "0,50 l", price: 4.0, basePrice: 4.0 },
        ],
      },
    ],
    [
      {
        id: "gazirani",
        title: "Gazirani sokovi",
        items: [
          { name: "Coca Cola", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Coca Cola Zero", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Cockta", size: "0,33 l", price: 3.0, basePrice: 3.0 },
          { name: "Fanta", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Pipi", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Schweppes Bitter Lemon", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Schweppes Tangerina", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Schweppes Tonic", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Sprite", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Jamnica", size: "0,33 l", note: "mala", price: 2.5, basePrice: 2.5 },
          { name: "Jamnica", size: "0,75 l", note: "velika", price: 3.0, basePrice: 3.0 },
          { name: "Jamnica naranča", size: "0,33 l", price: 3.0, basePrice: 3.0 },
          { name: "Jamnica limun", size: "0,33 l", price: 3.0, basePrice: 3.0 },
          { name: "Jamnica Sensation", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Hidra", size: "0,50 l", note: "limun, naranča", price: 3.5, basePrice: 3.5 },
          { name: "Limunska trava", size: "0,25 l", price: 3.0, basePrice: 3.0 },
          { name: "Red Bull", size: "0,25 l", price: 3.5, basePrice: 3.5 },
          { name: "Somersby", size: "0,33 l", note: "jabuka, borovnica", price: 3.5, basePrice: 3.5 },
        ],
      },
      {
        id: "vina",
        title: "Vina",
        unit: "boca",
        items: [
          { name: "Kujundžuša Jerković", size: "0,75 l", price: 22.0, basePrice: 22.0 },
          { name: "Rose od Trnjka", size: "0,75 l", price: 24.0, basePrice: 24.0 },
          { name: "Mračaj", size: "0,75 l", note: "Merlot i Trnjak (crno)", price: 30.0, basePrice: 30.0 },
        ],
      },
      {
        id: "zestoka",
        title: "Žestoka pića",
        unit: "0,03 l",
        items: [
          { name: "Antique", price: 2.7, basePrice: 2.7 },
          { name: "Orahovac", price: 2.5, basePrice: 2.5 },
          { name: "Pelinkovac", price: 2.5, basePrice: 2.5 },
          { name: "Rum", price: 2.5, basePrice: 2.5 },
          { name: "Teranino", price: 2.7, basePrice: 2.7 },
          { name: "Višnja", price: 2.7, basePrice: 2.7 },
          { name: "Vodka Old Pilot’s", price: 3.0, basePrice: 3.0 },
          { name: "Grey Goose", price: 5.5, basePrice: 5.5 },
          { name: "Johnnie Walker", note: "red", price: 2.7, basePrice: 2.7 },
          { name: "Johnnie Walker", note: "black", price: 4.0, basePrice: 4.0 },
          { name: "Jack Daniel’s", price: 3.5, basePrice: 3.5 },
          { name: "Jägermeister", price: 3.0, basePrice: 3.0 },
          { name: "Chivas", price: 4.5, basePrice: 4.5 },
          { name: "Stock", price: 2.5, basePrice: 2.5 },
          { name: "Gin Mare", price: 5.0, basePrice: 5.0 },
          { name: "Tequila", price: 3.0, basePrice: 3.0 },
          { name: "Medica", price: 3.0, basePrice: 3.0 },
          { name: "Badel black", price: 3.0, basePrice: 3.0 },
          { name: "Badel red", price: 3.0, basePrice: 3.0 },
        ],
      },
    ],
  ],
};

export function formatAmount(value: number): string {
  return value.toFixed(2).replace(".", ",");
}

export function formatPrice(value: number): string {
  return `${formatAmount(value)} €`;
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
