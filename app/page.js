import { site, categories } from "@/data/site";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Categories, BestSellers, FullMenu } from "@/components/Menu";
import { Offers, Why, WhatsApp, Contact, Footer } from "@/components/Sections";
import CartDrawer, { CartFab } from "@/components/CartDrawer";

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: "PK" },
    url: site.url,
    image: `${site.url}/logo.png`,
    hasMenu: {
      "@type": "Menu",
      hasMenuSection: categories.map((c) => ({
        "@type": "MenuSection", name: c.name,
        hasMenuItem: c.items.map((i) => ({ "@type": "MenuItem", name: i.name, offers: { "@type": "Offer", price: i.price, priceCurrency: "PKR" } })),
      })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Header />
      <main>
        <Hero />
        <Categories />
        <BestSellers />
        <FullMenu />
        <Offers />
        <Why />
        <WhatsApp />
        <Contact />
      </main>
      <Footer />
      <CartFab />
      <CartDrawer />
    </>
  );
}
