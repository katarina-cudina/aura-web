export const site = {
  name: "Aura Caffe Bar",
  slogan: "Mjesto gdje kava ima bolji okus",
  // placeholder
  url: "http://localhost:3000",
  address: {
    street: "Ulica Franje Tuđmana 15",
    city: "Cista Provo",
    country: "Hrvatska",
    countryCode: "HR",
  },
  openingHours: {
    days: "Ponedjeljak – nedjelja",
    hours: "06:00 – 00:00",
    opens: "06:00",
    closes: "23:59",
  },
  company: {
    name: "Sorelle La Karla d.o.o.",
    oib: "76846093644",
  },
  links: {
    instagram: "https://www.instagram.com/caffebarraura",
    maps: "https://maps.app.goo.gl/juHF6FCy4bcb41maA",
  },
  anchors: {
    top: "vrh",
    menu: "cjenik",
    contact: "kontakt",
  },
} as const;
