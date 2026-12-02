import { site } from "@/data/site";
import Reveal from "./Reveal";

const waLink = (text) => `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
const tel = (n) => `tel:${n.replace(/-/g, "")}`;

export function Offers() {
  return (
    <section id="offers" className="sec alt">
      <div className="wrap">
        <Reveal><h2>Special offers</h2></Reveal>
        <div className="offers">
          <Reveal className="offer big">
            <p className="pill dark">Delivery offer</p>
            <h3>FREE HOME DELIVERY ON ORDERS ABOVE RS.{site.freeDeliveryAbove}</h3>
            <p>Order above Rs.{site.freeDeliveryAbove} and delivery to your door is on us.</p>
            <a href="#menu" className="btn btn-black">Start your order</a>
          </Reveal>
          <Reveal className="offer" delay={90}>
            <h3>Order straight on WhatsApp</h3>
            <p>Build your cart, fill in your details and send. No app and no sign-up needed.</p>
            <a href="#whatsapp" className="btn btn-red">How it works</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Why() {
  const pts = [
    ["Fresh and made to order", "Your food is prepared when you order it."],
    ["Honest prices", "The prices you see are the prices on our menu poster."],
    [`Free delivery above Rs.${site.freeDeliveryAbove}`, "Order big, and delivery costs nothing."],
    ["Easy to find", `Visit us at ${site.address}.`],
  ];
  return (
    <section id="why" className="sec">
      <div className="wrap">
        <Reveal><h2>Why choose BD FOOD POINT</h2></Reveal>
        <div className="why">
          {pts.map(([t, d], i) => (
            <Reveal key={t} className="card why-i" delay={i * 70}><h3>{t}</h3><p>{d}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatsApp() {
  return (
    <section id="whatsapp" className="sec wa">
      <div className="wrap wa-in">
        <Reveal>
          <h2>Order on WhatsApp</h2>
          <ol className="steps">
            <li>Add your food to the cart.</li>
            <li>Choose pickup or delivery and enter your details.</li>
            <li>Tap <b>Send order on WhatsApp</b> and press Send.</li>
          </ol>
          <p className="fine">Your order is only placed once you send the message in WhatsApp.</p>
        </Reveal>
        <Reveal delay={100} className="wa-act">
          <a className="btn btn-yellow" href="#menu">Browse menu</a>
          <a className="btn btn-ghost" target="_blank" rel="noopener noreferrer" href={waLink("Hello BD FOOD POINT, I have a question.")}>
            Chat on {site.whatsappDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  const rows = [
    ["Phone", site.phone, tel(site.phone)],
    ["Phone / WhatsApp", site.whatsappDisplay, tel(site.whatsappDisplay)],
    ["Email", site.email, `mailto:${site.email}`],
    ["Address", site.address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`],
  ];
  return (
    <section id="contact" className="sec alt">
      <div className="wrap contact">
        <Reveal>
          <h2>Find us &amp; contact</h2>
          <ul className="clist">
            {rows.map(([l, v, h]) => (
              <li key={l}>
                <span>{l}</span>
                <a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{v}</a>
              </li>
            ))}
          </ul>
        </Reveal>
        {site.showQr && (
          <Reveal className="qrs" delay={100}>
            {site.qrCodes.map((q) => (
              <figure key={q.src}>
                <img src={q.src} alt={q.label} width="300" height="300" loading="lazy" />
                <figcaption>{q.label}</figcaption>
              </figure>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div>
          <a href="#home" className="brand"><img src="/logo.png" alt="BD logo" width="46" height="46" /><span>BD FOOD POINT</span></a>
          <p>{site.tagline}</p>
        </div>
        <div>
          <p><a href={tel(site.phone)}>{site.phone}</a></p>
          <p><a href={tel(site.whatsappDisplay)}>{site.whatsappDisplay}</a> (WhatsApp)</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>{site.address}</p>
        </div>
        <nav aria-label="Footer">
          <a href="#menu">Menu</a><a href="#offers">Offers</a><a href="#why">Why us</a><a href="#contact">Contact</a>
        </nav>
      </div>
      <p className="copy">© {new Date().getFullYear()} BD FOOD POINT. All rights reserved.</p>
    </footer>
  );
}
