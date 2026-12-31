import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { policies, supportEmail, policyDraft, resetCookieNotice } from "../legal/policies";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stripeLinks = [
  { url: "https://stripe.com/privacy", title: ["Privacidad de Stripe", "Stripe privacy policy"] },
  { url: "https://stripe.com/legal/cookies-policy", title: ["Cookies de Stripe", "Stripe cookie policy"] },
];

export default function LegalPage({ policy }) {
  const { lang, setLang } = useLanguage();
  const { search, pathname } = useLocation();
  const es = lang === "ES";
  const i = es ? 0 : 1;
  useEffect(() => {
    const requested = new URLSearchParams(search).get("lang");
    if (requested === "ES" || requested === "EN") setLang(requested);
  }, [search, setLang, pathname]);
  useEffect(() => {
    const previous = document.title;
    document.title = policy.title[i] + " | CABRÓN NFC";
    return () => { document.title = previous; };
  }, [policy, i]);
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Link to="/#hero" className="text-sm text-blue-300 inline-block mb-8 hover:underline">{es ? "← Volver al inicio" : "← Back to home"}</Link>
          <header className="max-w-3xl mb-10">
            <p className="text-sm text-white/55 mb-4">{es ? (policyDraft ? "Última revisión: 31 de diciembre de 2026" : "Vigente desde el 31 de diciembre de 2026") : (policyDraft ? "Last reviewed: December 31, 2026" : "Effective December 31, 2026")}</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">{policy.title[i]}</h1>
            <p className="mt-5 text-lg text-white/70 leading-relaxed">{policy.intro[i]}</p>
            {policyDraft && <p role="status" className="mt-5 rounded-xl px-4 py-3 bg-amber-400/10 border border-amber-300/30 text-amber-200 text-sm">{es ? "Borrador para revisión del comercio. No es una política vigente hasta su aprobación." : "Draft for merchant review. Not an effective policy until approved."}</p>}
          </header>
          <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] items-start">
            <nav aria-label={es ? "Páginas legales" : "Legal pages"} className="border border-white/10 rounded-2xl p-4 lg:sticky lg:top-24 bg-[#08090b]">
              <ul className="space-y-1">
                {policies.map(item => <li key={item.path}><Link to={item.path} aria-current={item.path === policy.path ? "page" : undefined} className={"block rounded-lg px-4 py-3 text-sm " + (item.path === policy.path ? "bg-blue-500/15 text-blue-200 font-semibold" : "text-white/70 hover:text-white hover:bg-white/5")}>{item.title[i]}</Link></li>)}
              </ul>
            </nav>
            <article className="rounded-2xl border border-white/10 bg-[#08090b] p-6 sm:p-10">
              {policy.sections.map(([heading, body], index) => <section key={heading[0]} className={index === 0 ? "" : "mt-8 pt-8 border-t border-white/10"}>
                <h2 className="font-semibold text-xl mb-3">{heading[i]}</h2>
                <p className="text-white/75 leading-relaxed">{body[i]}</p>
              </section>)}
              {(policy.path === "/privacidad" || policy.path === "/cookies") && <section className="mt-8 pt-8 border-t border-white/10">
                <h2 className="font-semibold text-xl mb-3">{es ? "Políticas de proveedores" : "Provider policies"}</h2>
                <ul className="space-y-2">{stripeLinks.map(link => <li key={link.url}><a href={link.url} target="_blank" rel="noopener noreferrer" className="text-blue-300 underline underline-offset-4">{link.title[i]}</a></li>)}</ul>
              </section>}
              {policy.path === "/cookies" && <button type="button" className="nfc-secondary mt-8 text-sm" onClick={resetCookieNotice}>{es ? "Restablecer aviso de cookies" : "Reset cookie notice"}</button>}
              <div className="mt-8 pt-8 border-t border-white/10">
                <h2 className="font-semibold text-xl mb-3">{es ? "¿Tienes dudas?" : "Questions?"}</h2>
                <a href={"mailto:" + supportEmail} className="text-blue-300 underline underline-offset-4 break-all">{supportEmail}</a>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
