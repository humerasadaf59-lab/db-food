"use client";
import { categories, bestSellers, money } from "@/data/site";
import { useCart } from "./CartProvider";
import Reveal from "./Reveal";

function ItemCard({ item, delay = 0 }) {
  const { add, inc, dec, qtyOf } = useCart();
  const q = qtyOf(item.id);
  return (
    <Reveal className="card item" delay={delay}>
      <div className="thumb">
        {item.image ? <img src={item.image} alt={item.name} loading="lazy" /> : <span className="emo">{item.emoji}</span>}
      </div>
      <div className="item-b">
        <h3>{item.name}</h3>
        <div className="item-f">
          <strong>{money(item.price)}</strong>
          {q === 0 ? (
            <button className="btn btn-red sm" onClick={() => add(item)}>Add</button>
          ) : (
            <div className="step" role="group" aria-label={`${item.name} quantity`}>
              <button onClick={() => dec(item.id)} aria-label="Decrease">−</button>
              <span>{q}</span>
              <button onClick={() => inc(item.id)} aria-label="Increase">+</button>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function Categories() {
  return (
    <section id="categories" className="sec">
      <div className="wrap">
        <Reveal><h2>Popular food categories</h2></Reveal>
        <div className="cats">
          {categories.map((c, i) => (
            <Reveal as="a" key={c.id} href={`#cat-${c.id}`} className="cat" delay={i * 70}>
              <img src={c.image} alt={c.name} className="cat-img" />
              <h3>{c.name}</h3>
              <p>{c.blurb}</p>
              <small>{c.items.length} items</small>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BestSellers() {
  return (
    <section id="best" className="sec alt">
      <div className="wrap">
        <Reveal><h2>Best-selling items</h2></Reveal>
        <div className="grid">
          {bestSellers.map((it, i) => <ItemCard key={it.id} item={it} delay={i * 60} />)}
        </div>
      </div>
    </section>
  );
}

export function FullMenu() {
  return (
    <section id="menu" className="sec">
      <div className="wrap">
        <Reveal><h2>Our menu</h2></Reveal>
        <div className="chips" role="navigation" aria-label="Menu categories">
          {categories.map((c) => <a key={c.id} href={`#cat-${c.id}`}>{c.emoji} {c.name}</a>)}
        </div>
        {categories.map((c) => (
          <div key={c.id} id={`cat-${c.id}`} className="menu-cat">
            <Reveal as="h3" className="cat-h">{c.emoji} {c.name}</Reveal>
            <div className="grid">
              {c.items.map((it, i) => <ItemCard key={it.id} item={it} delay={i * 50} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
