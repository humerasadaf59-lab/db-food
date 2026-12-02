"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { useCart } from "./CartProvider";

const links = [
  ["Home", "#home"], ["Menu", "#menu"], ["Offers", "#offers"],
  ["Why us", "#why"], ["Contact", "#contact"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [nav, setNav] = useState(false);
  const { count, setOpen } = useCart();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`hdr ${scrolled || nav ? "solid" : ""}`}>
      <div className="wrap hdr-in">
        <a href="#home" className="brand" aria-label={`${site.name} home`}>
          <img src="/logo.png" alt="BD logo" width="46" height="46" />
          <span>BD FOOD POINT</span>
        </a>
        <nav className={`nav ${nav ? "open" : ""}`} aria-label="Main">
          {links.map(([l, h], i) => (
            <a key={h} href={h} onClick={() => setNav(false)} style={{ "--i": i }}>{l}</a>
          ))}
        </nav>
        <div className="hdr-act">
          <button className="btn btn-yellow sm" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
            Cart <b className={`badge ${count ? "on" : ""}`} key={count}>{count}</b>
          </button>
          <button className={`burger ${nav ? "x" : ""}`} onClick={() => setNav(!nav)} aria-label="Toggle menu" aria-expanded={nav}>
            <i /><i /><i />
          </button>
        </div>
      </div>
    </header>
  );
}
