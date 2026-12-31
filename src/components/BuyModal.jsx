import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function BuyModal({ open, onClose, product }) {
  const { lang, texts } = useLanguage();
  const es = lang === "ES";
  const [shipping,setShipping] = useState("standard");
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");
  if (!open || !product) return null;
  const price = 39.99;
  const total = price + (shipping === "express" ? 9.99 : 4.99);
  async function handleCheckout() {
    if (loading) return;
    setLoading(true); setError("");
    try {
      const response = await fetch("https://cabron-nfc.vercel.app/api/checkout",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({sku:"cabron-card",name:"Tarjeta NFC CABRÓN",price,shipping})
      });
      const data = await response.json();
      if (!response.ok || !data.url) throw new Error("Checkout failed");
      window.location.href = data.url;
    } catch {
      setError(es?"No pudimos iniciar el pago. Intenta nuevamente.":"Could not start checkout. Please try again.");
    } finally { setLoading(false); }
  }
  return <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[999] p-4">
    <div role="dialog" aria-modal="true" aria-labelledby="checkout-title" className="nfc-panel w-full max-w-md max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-5">
      <h2 id="checkout-title" className="text-2xl font-bold">{es?"Completa tu compra":"Complete your purchase"}</h2>
      <div className="flex gap-4 items-center"><img className="w-24 h-16 object-cover rounded-lg" src="/tarjeta.png" alt={texts.product_1_name}/><div><p className="font-semibold">{texts.product_1_name}</p><p className="text-white/[.65]">$39.99 USD</p></div></div>
      <label className="block text-sm text-white/70">{es?"Envío dentro de EE. UU.":"Shipping within the US"}<select className="nfc-field mt-2" value={shipping} onChange={e=>setShipping(e.target.value)} disabled={loading}><option value="standard">{es?"Estándar":"Standard"} — $4.99</option><option value="express">{es?"Exprés":"Express"} — $9.99</option></select></label>
      <div className="border-t border-white/10 pt-4 flex justify-between items-center"><span className="text-white/70">{es?"Total antes de impuestos":"Total before taxes"}</span><strong className="text-2xl">${total.toFixed(2)} USD</strong></div>
      <p className="text-xs text-white/70 leading-relaxed">{es?"Antes de pagar, revisa nuestras políticas:":"Before paying, review our policies:"} <a href={"/terminos?lang="+lang} target="_blank" rel="noopener noreferrer" className="text-blue-300 underline">{es?"Términos":"Terms"}</a> · <a href={"/envios?lang="+lang} target="_blank" rel="noopener noreferrer" className="text-blue-300 underline">{es?"Envíos":"Shipping"}</a> · <a href={"/devoluciones?lang="+lang} target="_blank" rel="noopener noreferrer" className="text-blue-300 underline">{es?"Devoluciones":"Returns"}</a> · <a href={"/privacidad?lang="+lang} target="_blank" rel="noopener noreferrer" className="text-blue-300 underline">{es?"Privacidad":"Privacy"}</a>.</p>
      {error && <p role="alert" className="text-red-300 text-sm">{error}</p>}
      <div className="grid grid-cols-2 gap-3"><button disabled={loading} className="nfc-secondary" onClick={()=>{setError("");onClose();}}>{es?"Cancelar":"Cancel"}</button><button disabled={loading} className="nfc-primary disabled:opacity-50" onClick={handleCheckout}>{loading?(es?"Cargando…":"Loading…"):(es?"Ir al pago":"Checkout")}</button></div>
    </div>
  </div>;
}
