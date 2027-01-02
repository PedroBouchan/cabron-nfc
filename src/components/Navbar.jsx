import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { platformUrl } from "../digital/client";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar({ onBuy }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, texts } = useLanguage();
  const location = useLocation();
  const es = lang === "ES";
  const links = [["hero",texts.nav_home],["product",texts.nav_product],["benefits",texts.nav_benefits],["contact",texts.nav_contact]];
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 10);
    update(); window.addEventListener("scroll",update);
    return () => window.removeEventListener("scroll",update);
  }, []);
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({behavior:"smooth"}));
    else window.scrollTo(0,0);
  }, [location.pathname,location.hash]);
  const language = <div className="flex gap-2 items-center" aria-label={es ? "Idioma" : "Language"}>{["ES","EN"].map(l => <button type="button" key={l} onClick={() => setLang(l)} aria-pressed={lang===l} className={lang===l?"text-nfcblue font-bold":"text-white/60"}>{l}</button>)}</div>;
  const buy = onBuy ? <button onClick={() => {setOpen(false);onBuy();}} className="px-5 py-2 rounded-full bg-white text-black font-semibold hover:bg-nfcblue hover:text-white transition">{texts.nav_buy}</button> : <Link onClick={() => setOpen(false)} to="/#products" className="px-5 py-2 rounded-full bg-white text-black font-semibold hover:bg-nfcblue hover:text-white transition">{texts.nav_buy}</Link>;
  const renderLinks = () => <>{links.slice(0,3).map(([id,label]) => <Link key={id} onClick={() => setOpen(false)} to={"/#"+id} className="hover:text-nfcblue transition">{label}</Link>)}<Link onClick={() => setOpen(false)} to="/personalizada" aria-current={location.pathname==="/personalizada"?"page":undefined} className={"px-4 py-1.5 rounded-full font-semibold transition "+(location.pathname==="/personalizada"?"bg-nfcblue text-white":"bg-white text-black hover:bg-nfcblue hover:text-white")}>{es?"Personalizada":"Custom"}</Link><Link onClick={() => setOpen(false)} to="/tarjetas-digitales" className="hover:text-nfcblue transition">{es?"Digitales":"Digital cards"}</Link><a href={platformUrl("/mi-tarjeta")} className="hover:text-nfcblue transition whitespace-nowrap">{es?"Mi tarjeta":"My card"}</a><Link onClick={() => setOpen(false)} to="/#contact" className="hover:text-nfcblue transition">{texts.nav_contact}</Link></>;
  return <nav className={"w-full fixed top-0 left-0 z-50 transition-all duration-300 "+(scrolled||location.pathname!=="/"?"bg-black/90 backdrop-blur-md border-b border-white/10":"bg-transparent")}>
    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
      <Link to="/#hero" onClick={() => setOpen(false)} className="text-xl font-bold tracking-widest whitespace-nowrap">CABRÓN NFC</Link>
      <div className="hidden lg:flex items-center gap-3 xl:gap-5 text-sm">{renderLinks()}{language}{buy}</div>
      <button type="button" className="lg:hidden text-2xl" onClick={() => setOpen(v=>!v)} aria-expanded={open} aria-label={es?"Menú":"Menu"}>{open?"✕":"☰"}</button>
    </div>
    {open && <div className="lg:hidden bg-black/95 border-t border-white/10 py-6 px-6 flex flex-col items-center gap-5">{renderLinks()}{language}{buy}</div>}
  </nav>;
}
