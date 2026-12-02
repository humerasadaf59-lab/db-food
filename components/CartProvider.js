"use client";
import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";

const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);

function reducer(s, a) {
  switch (a.t) {
    case "load": return a.items;
    case "add": {
      const f = s.find((i) => i.id === a.item.id);
      return f
        ? s.map((i) => (i.id === f.id ? { ...i, qty: i.qty + 1 } : i))
        : [...s, { id: a.item.id, name: a.item.name, price: a.item.price, emoji: a.item.emoji, qty: 1 }];
    }
    case "inc": return s.map((i) => (i.id === a.id ? { ...i, qty: Math.min(i.qty + 1, 50) } : i));
    case "dec": return s.map((i) => (i.id === a.id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0);
    case "remove": return s.filter((i) => i.id !== a.id);
    case "clear": return [];
    default: return s;
  }
}

export default function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try { const raw = localStorage.getItem("bdfp-cart"); if (raw) dispatch({ t: "load", items: JSON.parse(raw) }); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem("bdfp-cart", JSON.stringify(items)); } catch {}
  }, [items, ready]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 1600);
    return () => clearTimeout(id);
  }, [toast]);

  const value = useMemo(() => ({
    items, open, setOpen, toast,
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
    qtyOf: (id) => items.find((i) => i.id === id)?.qty || 0,
    add: (item) => { dispatch({ t: "add", item }); setToast(`${item.name} added`); },
    inc: (id) => dispatch({ t: "inc", id }),
    dec: (id) => dispatch({ t: "dec", id }),
    remove: (id) => dispatch({ t: "remove", id }),
    clear: () => dispatch({ t: "clear" }),
  }), [items, open, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
