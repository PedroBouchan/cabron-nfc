import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomCard from "../components/CustomCard";
import NfcIcon from "../components/NfcIcon";
import { supportEmail } from "../legal/policies";
export default function Personalizada() {
  const { lang } = useLanguage();
  const es = lang === "ES";
  const [brand,setBrand] = useState("");
  const [color,setColor] = useState("#20242c");
  const [accent,setAccent] = useState("#c8d9f0");
  const t = (a,b) => es ? a : b;
  function requestQuote(e){
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [t("Marca","Brand")+": "+brand, "Email: "+d.get("email"), t("Enlace","Link")+": "+d.get("link"), t("Colores","Colors")+": "+color+" / "+accent, t("Cantidad","Quantity")+": "+d.get("quantity"), t("Detalles","Details")+": "+d.get("details")].join("\n");
    window.location.href="mailto:"+supportEmail+"?subject="+encodeURIComponent(t("Cotización tarjeta personalizada","Custom card quote"))+"&body="+encodeURIComponent(body);
  }
  return <div className="bg-black min-h-screen text-white">
    <Navbar/>
    <main className="pt-24">
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">
          <div className="space-y-6"><h1 className="text-4xl md:text-6xl font-bold tracking-tight">{t("Tu marca.","Your brand.")}<br/><span className="text-nfcblue">{t("Tu propia tarjeta.","Your own card.")}</span></h1><p className="text-white/70 text-lg leading-relaxed">{t("Una tarjeta NFC diseñada especialmente para tu negocio, profesión o identidad personal. Sin el logotipo CABRÓN NFC en el diseño personalizado.","An NFC card designed for your business, profession or personal identity. No CABRÓN NFC logo on the customized design.")}</p><a href="#form" className="nfc-primary">{t("Solicitar cotización","Request a quote")}</a></div>
          <div className="min-h-[280px] rounded-3xl nfc-demo flex flex-col justify-center items-center p-8 gap-6"><CustomCard label={brand||t("TU MARCA","YOUR BRAND")} color={color} accent={accent}/><p className="text-white/50 text-sm text-center">{t("Vista conceptual · El diseño final se aprueba contigo.","Concept preview · Final design is approved with you.")}</p></div>
        </div>
      </section>
      <section className="px-6 py-10"><div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5">{[[t("Diseño exclusivo","Exclusive design"),t("Tu logotipo y tus colores.","Your logo and colors.")],[t("Tecnología NFC","NFC technology"),t("Comparte tu enlace con un toque.","Share your link with a tap.")],[t("Cotización personalizada","Custom quote"),t("Precio y plazo según diseño y cantidad.","Price and timeline based on design and quantity.")]].map(([title,desc])=><article className="nfc-panel p-6 space-y-3" key={title}><NfcIcon name="check" className="w-6 h-6 text-nfcblue"/><h2 className="font-bold text-xl">{title}</h2><p className="text-white/[.65]">{desc}</p></article>)}</div></section>
      <section id="form" className="nfc-section px-6 py-16 md:py-24"><div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start">
        <div className="nfc-panel p-6 md:p-8 space-y-6 md:sticky md:top-24"><h2 className="text-2xl font-bold">{t("Vista previa","Preview")}</h2><div className="nfc-demo py-8 flex justify-center"><CustomCard label={brand||t("TU MARCA","YOUR BRAND")} color={color} accent={accent}/></div><div className="flex gap-8"><label className="text-sm text-white/70 flex flex-col gap-2">{t("Fondo","Background")}<input type="color" value={color} onChange={e=>setColor(e.target.value)} className="w-14 h-10 bg-transparent cursor-pointer"/></label><label className="text-sm text-white/70 flex flex-col gap-2">{t("Texto","Text")}<input type="color" value={accent} onChange={e=>setAccent(e.target.value)} className="w-14 h-10 bg-transparent cursor-pointer"/></label></div><p className="text-xs text-white/50">{t("Esta vista es una aproximación, no una prueba de impresión.","This is a concept preview, not a print proof.")}</p></div>
        <form onSubmit={requestQuote} className="nfc-panel p-6 md:p-8 space-y-5"><h2 className="text-2xl font-bold">{t("Personaliza tu tarjeta","Customize your card")}</h2><label className="block text-sm text-white/[.75]">{t("Nombre o negocio","Name or business")}<input required maxLength={40} value={brand} onChange={e=>setBrand(e.target.value)} className="nfc-field mt-2"/></label><label className="block text-sm text-white/[.75]">{t("Correo electrónico","Email")}<input type="email" name="email" autoComplete="email" required className="nfc-field mt-2"/></label><label className="block text-sm text-white/[.75]">{t("Enlace a compartir","Link to share")}<input name="link" className="nfc-field mt-2"/></label><label className="block text-sm text-white/[.75]">{t("Cantidad","Quantity")}<input name="quantity" type="number" min={1} defaultValue={1} required className="nfc-field mt-2"/></label><label className="block text-sm text-white/[.75]">{t("Detalles del diseño","Design details")}<textarea name="details" rows={4} className="nfc-field mt-2"/></label><button className="nfc-primary w-full" type="submit">{t("Preparar solicitud","Prepare request")}</button><p className="text-xs text-white/50">{t("Abriremos tu aplicación de correo. Puedes adjuntar tu logotipo antes de enviar.","Your email app will open. You can attach your logo before sending.")}</p></form>
      </div></section>
    </main><Footer/>
  </div>;
}
