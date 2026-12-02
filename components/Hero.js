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
            <span className="fl f1">https://cdn.prod.website-files.com/631b4b4e277091ef01450237/686e703d7cc50185a9667d87_BBQ_Brisket_1_Jr%20(1).jpg </span><span className="fl f2">https://tse3.mm.bing.net/th/id/OIP.q6s8I-rOJSI2JQxc--5KpAHaJQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3</span>
            <span className="fl f3">https://tse4.mm.bing.net/th/id/OIP.Q5NDQb-bNYgaptfo-PWaHAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3</span><span className="fl f4">https://stratasys-corporate-prod.dxc.stratasys.com/contentassets/5c20e53b46444892bbc8b0183b4040ce/all-2l-bottles-old-left-and-new-right.jpg?v=49bfee</span>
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
