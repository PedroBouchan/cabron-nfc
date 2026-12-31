import NfcIcon from "./NfcIcon";
import { useLanguage } from "../context/LanguageContext";

export default function Product({ onBuy, onDetails }) {
  const { texts, lang } = useLanguage();

  return (
    <section id="product" className="w-full py-16 md:py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* IMAGEN DEL PRODUCTO */}
        <div className="flex justify-center animate-fadeIn relative isolate">
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-[350px] h-[350px] bg-nfcblue/20 blur-[100px] rounded-full"></div>
          </div>

          <img
            src="/product.png"
            alt="CABRÓN NFC"
            className="w-full aspect-[3/2] object-cover rounded-2xl border border-white/10 shadow-[0_20px_70px_rgba(0,122,255,0.14)]"
          />
        </div>

        {/* TEXTO */}
        <div className="space-y-6 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            {texts.product_title_1}<br />
            <span className="text-nfcblue">{texts.product_title_2}</span>
          </h2>

          <p className="text-lg text-white/70 max-w-md">
            {texts.product_desc}
          </p>

          <ul className="grid gap-3 text-white/[.75]">
            {[texts.product_bullet_1, texts.product_bullet_2, texts.product_bullet_3, texts.product_bullet_4].map((bullet) => (
              <li key={bullet} className="flex items-center gap-3"><NfcIcon name="check" className="w-5 h-5 text-nfcblue shrink-0"/>{bullet}</li>
            ))}
          </ul>
          <div className="flex items-baseline gap-3">
            <strong className="text-4xl tracking-tight">$39.99</strong>
            <span className="text-sm text-white/[.55]">USD · {lang === "ES" ? "Más envío" : "Plus shipping"}</span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">

            {/* COMPRAR AHORA → abre modal de compra */}
            <button
              onClick={onBuy}
              className="px-6 py-3 rounded-full bg-nfcblue text-white font-semibold hover:bg-blue-600 transition"
            >
              {texts.product_buy}
            </button>

            {/* VER DETALLES → abre modal de detalles */}
            <button
              onClick={onDetails}
              className="px-6 py-3 rounded-full border border-white/20 text-white hover:border-nfcblue hover:text-nfcblue transition"
            >
              {texts.product_details}
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
