import { Link } from "react-router-dom";
import CustomCard from "./CustomCard";
import { useLanguage } from "../context/LanguageContext";

export default function ProductsList({ onBuy }) {
  const { texts, lang } = useLanguage();

  const products = [
    {
      id: 1,
      name: texts.product_1_name,
      image: "/tarjeta.png",
      price: 39.99,
    },
    /* Productos reservados para una futura etapa de venta.
    {
      id: 2,
      name: texts.product_2_name,
      image: "/pulsera.png",
      price: 24.99,
    },
    {
      id: 3,
      name: texts.product_3_name,
      image: "/sticker.png",
      price: 9.99,
    },
    {
      id: 4,
      name: texts.product_4_name,
      image: "/llavero.png",
      price: 19.99,
    }
    */
  ];

  const es = lang === "ES";
  return (
    <section id="products" className="nfc-section py-16 md:py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="nfc-heading text-center mb-10"><h2 className="text-3xl md:text-5xl font-bold tracking-tight">{es ? "Elige tu tarjeta" : "Choose your card"}</h2></div>
        <div className="grid md:grid-cols-2 gap-6">
          {products.map((p) => (
            <article key={p.id} className="nfc-panel overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-graphite overflow-hidden"><img src={p.image} alt={p.name} className="w-full h-full object-cover transition duration-700 hover:scale-105" /></div>
              <div className="p-6 md:p-8 flex flex-col flex-1 gap-4">
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className="text-white/[.65] leading-relaxed">{texts.product_1_desc} {es ? "Incluye tu perfil digital estándar." : "Includes your standard digital profile."}</p>
                <div className="mt-auto pt-2"><strong className="text-3xl">${p.price.toFixed(2)}</strong> <span className="text-sm text-white/50">USD</span></div>
                <button onClick={() => onBuy(p)} className="nfc-primary">{texts.nav_buy}</button>
              </div>
            </article>
          ))}
          <article className="nfc-panel overflow-hidden flex flex-col">
            <div className="aspect-[16/9] overflow-hidden flex items-center justify-center p-6 relative bg-[radial-gradient(ellipse_at_center,#11294a,#080a0d_75%)]"><CustomCard label={es ? "TU MARCA" : "YOUR BRAND"}/></div>
            <div className="p-6 md:p-8 flex flex-col flex-1 gap-4">
              <h3 className="text-2xl font-bold">{es ? "Tarjeta NFC Personalizada" : "Custom NFC Card"}</h3>
              <p className="text-white/[.65] leading-relaxed">{es ? "Tu identidad, tus colores y tu logotipo. Diseñada especialmente para tu marca, negocio o profesión." : "Your identity, colors and logo. Designed especially for your brand, business or profession."}</p>
              <strong className="text-3xl mt-auto pt-2">{es ? "A cotizar" : "Request a quote"}</strong>
              <Link to="/personalizada" className="nfc-secondary text-center">{es ? "Personalizar mi tarjeta" : "Customize my card"}</Link>
            </div>
          </article>
        </div>
      </div>
    <div className="text-center mt-8"><Link to="/tarjetas-digitales" className="nfc-secondary">{es?"Comparar perfiles digitales estándar y exclusivo":"Compare standard and exclusive digital profiles"}</Link></div>
    </section>
  );
}
