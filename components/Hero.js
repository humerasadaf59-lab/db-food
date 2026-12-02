import { site } from "@/data/site";

export default function Hero() {
  return (
    <>
      <section id="home" className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="pill">Free home delivery above Rs.{site.freeDeliveryAbove}</p>
            <h1>Fresh, Flavorful <span>&amp; Delicious</span></h1>
            <p className="lead">{site.intro}</p>
            <div className="cta">
              <a href="#menu" className="btn btn-red">Order Now</a>
              <a href="#categories" className="btn btn-ghost">Explore Menu</a>
            </div>
          </div>
          <div className="plate" aria-hidden="true">
            <div className="ring" />
            <img src="/logo.png" alt="" className="plate-logo" width="260" height="260" />
            <span className="fl f1">🍔</span><span className="fl f2">🌯</span>
            <span className="fl f3">🍗</span><span className="fl f4">🥤</span>
          </div>
        </div>
      </section>
      <div className="marquee" aria-label={`Free home delivery on orders above Rs.${site.freeDeliveryAbove}`}>
        <div className="track">
          {[0, 1].map((k) => (
            <span key={k} aria-hidden={k === 1}>
              {Array.from({ length: 4 }).map((_, i) => (
                <b key={i}>FREE HOME DELIVERY ON ORDERS ABOVE RS.{site.freeDeliveryAbove} &nbsp;★&nbsp; </b>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
