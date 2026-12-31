import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { policies, supportEmail } from "../legal/policies";
export default function Footer() {
  const { texts, lang, setLang } = useLanguage();
  const es = lang === "ES";
  return <footer className="border-t border-white/10 bg-[#08090b]">
    <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
      <div className="space-y-4"><Link to="/#hero" className="text-xl font-bold tracking-widest">CABRÓN NFC</Link><p className="text-white/[.55] text-sm leading-relaxed max-w-xs">{es?"Tecnología premium para profesionales que quieren causar una impresión inmediata.":"Premium technology for professionals who want to make an instant impression."}</p><a href={"mailto:" + supportEmail} className="text-sm text-white/70 hover:text-nfcblue break-all">{supportEmail}</a></div>
      <div className="space-y-3"><h4 className="font-semibold">{texts.footer_nav}</h4><ul className="space-y-2 text-white/60 text-sm">{[["hero",texts.nav_home],["product",texts.nav_product],["benefits",texts.nav_benefits],["how",texts.how_title],["contact",texts.nav_contact]].map(([id,label])=><li key={id}><Link to={"/#"+id} className="hover:text-nfcblue">{label}</Link></li>)}<li><Link to="/personalizada" className="hover:text-nfcblue">{es?"Personalizada":"Custom"}</Link></li></ul></div>
      <div className="space-y-3"><h4 className="font-semibold">{texts.footer_legal}</h4><ul className="space-y-2 text-sm text-white/70">{policies.map(policy => <li key={policy.path}><Link to={policy.path} className="hover:text-nfcblue">{policy.title[es ? 0 : 1]}</Link></li>)}</ul><p className="font-semibold pt-3">{texts.footer_language}</p><div className="flex gap-4 text-sm">{["ES","EN"].map(l=><button key={l} aria-pressed={lang===l} onClick={()=>setLang(l)} className={lang===l?"text-nfcblue font-bold":"text-white/60"}>{l}</button>)}</div></div>
    </div>
    <div className="border-t border-white/10 py-5 px-6 text-white/[.55] text-sm">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <span>© {new Date().getFullYear()} CABRÓN NFC — {texts.footer_rights}</span>
        <span>{es ? "Diseño y desarrollo por" : "Designed and developed by"} <a href="https://bouchanstudio.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-nfcblue transition">Bouchan's Studio</a></span>
      </div>
    </div>
  </footer>;
}
