"use client";
import { useState } from "react";
import { site, money } from "@/data/site";
import { useCart } from "./CartProvider";

export function CartFab() {
  const { count, subtotal, setOpen, open } = useCart();
  if (!count || open) return null;
  return (
    <button className="fab" onClick={() => setOpen(true)}>
      <span>View cart · {count} item{count > 1 ? "s" : ""}</span><b>{money(subtotal)}</b>
    </button>
  );
}

export default function CartDrawer() {
  const { items, open, setOpen, inc, dec, remove, clear, subtotal, toast } = useCart();
  const [f, setF] = useState({ name: "", phone: "", mode: "Pickup", address: "" });
  const [err, setErr] = useState({});
  const [link, setLink] = useState("");

  const free = subtotal >= site.freeDeliveryAbove;
  const left = site.freeDeliveryAbove - subtotal;
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setLink(""); };

  function send(e) {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = "Enter your name.";
    if (f.phone.replace(/\D/g, "").length < 10) x.phone = "Enter a valid phone number.";
    if (f.mode === "Delivery" && f.address.trim().length < 6) x.address = "Enter your delivery address.";
    setErr(x);
    if (Object.keys(x).length || !items.length) return;

    const lines = items.map((i) => `${i.qty} x ${i.name} - ${money(i.qty * i.price)}`);
    const msg = [
      "*New order - BD FOOD POINT*", "",
      `Name: ${f.name.trim()}`, `Phone: ${f.phone.trim()}`, `Order type: ${f.mode}`,
      ...(f.mode === "Delivery" ? [`Address: ${f.address.trim()}`] : []), "",
      "*Items*", ...lines, "",
      `Subtotal: ${money(subtotal)}`,
      ...(f.mode === "Delivery"
        ? [free ? `Delivery: FREE (order above Rs.${site.freeDeliveryAbove})` : "Delivery charges: to be confirmed"]
        : []),
      `*Total: ${money(subtotal)}*`,
    ].join("\n");
    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    setLink(url);
    window.open(url, "_blank", "noopener");
  }

  return (
    <>
      <div className={`scrim ${open ? "on" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? "on" : ""}`} aria-hidden={!open} aria-label="Your cart">
        <div className="d-head">
          <h2>Your order</h2>
          <button className="x-btn" onClick={() => setOpen(false)} aria-label="Close cart">✕</button>
        </div>

        {!items.length ? (
          <div className="empty">
            <p>Your cart is empty.</p>
            <a href="#menu" className="btn btn-red" onClick={() => setOpen(false)}>Browse menu</a>
          </div>
        ) : (
          <form onSubmit={send} className="d-body" noValidate>
            <ul className="lines">
              {items.map((i) => (
                <li key={i.id}>
                  <div><b>{i.name}</b><small>{money(i.price)} each</small></div>
                  <div className="step sm">
                    <button type="button" onClick={() => dec(i.id)} aria-label={`Decrease ${i.name}`}>−</button>
                    <span>{i.qty}</span>
                    <button type="button" onClick={() => inc(i.id)} aria-label={`Increase ${i.name}`}>+</button>
                  </div>
                  <strong>{money(i.qty * i.price)}</strong>
                  <button type="button" className="rm" onClick={() => remove(i.id)} aria-label={`Remove ${i.name}`}>Remove</button>
                </li>
              ))}
            </ul>

            <div className="ship">
              <div className="bar"><i style={{ width: `${Math.min(100, (subtotal / site.freeDeliveryAbove) * 100)}%` }} /></div>
              <small>{free ? "You get FREE home delivery." : `Add ${money(left + 1)} more for free home delivery.`}</small>
            </div>

            <div className="seg" role="radiogroup" aria-label="Order type">
              {["Pickup", "Delivery"].map((m) => (
                <label key={m} className={f.mode === m ? "on" : ""}>
                  <input type="radio" name="mode" checked={f.mode === m} onChange={() => { setF({ ...f, mode: m }); setLink(""); }} />{m}
                </label>
              ))}
            </div>

            <label className="fld">Name
              <input value={f.name} onChange={set("name")} autoComplete="name" placeholder="Your name" aria-invalid={!!err.name} />
              {err.name && <em>{err.name}</em>}
            </label>
            <label className="fld">Phone number
              <input value={f.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="03XX-XXXXXXX" aria-invalid={!!err.phone} />
              {err.phone && <em>{err.phone}</em>}
            </label>
            {f.mode === "Delivery" && (
              <label className="fld">Delivery address
                <textarea value={f.address} onChange={set("address")} rows="2" autoComplete="street-address" placeholder="House, street, area" aria-invalid={!!err.address} />
                {err.address && <em>{err.address}</em>}
              </label>
            )}

            <div className="tot">
              <span>Subtotal</span><span>{money(subtotal)}</span>
              <span>Delivery</span><span>{f.mode === "Pickup" ? "Not needed" : free ? "FREE" : "Confirmed on WhatsApp"}</span>
              <b>Total</b><b>{money(subtotal)}</b>
            </div>

            <button className="btn btn-red wide" type="submit">Send order on WhatsApp</button>
            {link && (
              <p className="note" role="status">
                WhatsApp should have opened with your order ready. Your order is placed only after you press Send there.{" "}
                <a href={link} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
              </p>
            )}
            <button type="button" className="rm clr" onClick={() => { clear(); setLink(""); }}>Clear cart</button>
          </form>
        )}
      </aside>
      <div className={`toast ${toast ? "on" : ""}`} role="status">{toast}</div>
    </>
  );
}
