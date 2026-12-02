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
  <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200" className="fl f1" alt="" />
<img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200" className="fl f2" alt="" />
<img src="https://images.unsplash.com/photo-1562967914-608f82629710?w=200" className="fl f3" alt="" />
<img src="https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200" className="fl f4" alt="" />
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
