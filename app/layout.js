import "./globals.css";
import { Anton, Barlow } from "next/font/google";
import { site } from "@/data/site";
import CartProvider from "@/components/CartProvider";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--f-display", display: "swap" });
const body = Barlow({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--f-body", display: "swap" });

const desc = "BD FOOD POINT at Jiwala Mode, Main Stop: burgers, shawarma, zinger rolls and cold drinks. Order online and send your order on WhatsApp. Free home delivery above Rs.750.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "BD FOOD POINT | Fresh, Flavorful & Delicious", template: "%s | BD FOOD POINT" },
  description: desc,
  keywords: ["BD FOOD POINT", "burgers", "shawarma", "zinger", "fast food", "Jiwala Mode", "online food order"],
  openGraph: { title: "BD FOOD POINT", description: desc, url: "/", siteName: "BD FOOD POINT", images: [{ url: "/logo.png", width: 512, height: 512 }], type: "website" },
  twitter: { card: "summary", title: "BD FOOD POINT", description: desc, images: ["/logo.png"] },
  alternates: { canonical: "/" },
};
export const viewport = { themeColor: "#0a0a0a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
