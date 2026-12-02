// Edit restaurant details, menu and prices here. The whole site reads from this file.
export const site = {
  name: "BD FOOD POINT",
  tagline: "Fresh, Flavorful & Delicious",
  intro:
    "Juicy burgers, loaded shawarmas, crispy zinger rolls and ice-cold drinks, made fresh at Jiwala Mode. Order online in a minute and we'll get it ready.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bd-food-point.vercel.app",
  phone: "0302-2088407",
  whatsappDisplay: "0339-8848074",
  whatsappNumber: "923398848074", // international format, no + or spaces
  email: "bitedlight@gmail.com",
  address: "Jiwala Mode, Main Stop",
  freeDeliveryAbove: 750,
  // Your two supplied QR codes, shown untouched. Set showQr to false to hide the section.
  showQr: true,
  qrCodes: [
    { src: "/images/qr-1.jpg", label: "Scan QR code 1" },
    { src: "/images/qr-2.jpg", label: "Scan QR code 2" },
  ],
};

// Add image: "/images/your-photo.jpg" to any item to show a real food photo instead of the emoji.
// best: true lists an item under "Best sellers".
export const categories = [
  {
     id: "burgers", name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", blurb: "Shami and chicken burgers, stacked high.",
    items: [
      { name: "Shami Burger", price: 150, best: true },
      { name: "Double Shami Burger", price: 200 },
      { name: "Chicken Shami Burger", price: 250, best: true },
      { name: "Chicken Double Anda Shami Burger", price: 300 },
    ],
  },
  {
    id: "shawarma", name: "Shawarma", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80", blurb: "Wrapped fresh, from small to platter.",
    items: [
      { name: "Small Shawarma", price: 150 },
      { name: "Large Shawarma", price: 200, best: true },
      { name: "Platter Shawarma", price: 480 },
      { name: "Zinger Shawarma", price: 330, best: true },
    ],
  },
  { id: "rolls", name: "Zinger & Paratha Rolls", image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80", blurb: "Crispy zinger burgers and paratha rolls.",
    items: [
      { name: "Zinger Burger Medium", price: 350 },
      { name: "Zinger Burger Jumbo", price: 450 },
      { name: "Zinger Paratha Roll", price: 450, best: true },
      { name: "Chicken Paratha Roll", price: 330 },
      { name: "Extra Mayo Dip", price: 70 },
    ],
  },
  {
    id: "drinks", name: "Cold Drinks", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80", blurb: "Ice-cold, in every size.",
    items: [
      { name: "1.5 Litre Pepsi + Dew", price: 200 },
      { name: "Jumbo 2 Litre", price: 250 },
      { name: "1 Litre Pepsi + Dew", price: 160 },
      { name: "Half Litre Pepsi + Dew", price: 120 },
      { name: "1.5 Litre Coke", price: 220 },
      { name: "Half Litre Sting", price: 140 },
      { name: "1 Litre Coke", price: 170 },
      { name: "Regular NR", price: 90 },
    ],
  },
].map((c) => ({
  ...c,
  items: c.items.map((i) => ({
    ...i,
    id: `${c.id}-${i.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    emoji: c.emoji,
    category: c.name,
  })),
}));

export const bestSellers = categories.flatMap((c) => c.items).filter((i) => i.best);
export const money = (n) => `Rs.${n.toLocaleString("en-PK")}`;
