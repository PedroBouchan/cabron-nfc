import { useLanguage } from "../context/LanguageContext";
export default function Testimonials() {
  const { texts, lang } = useLanguage();
  const es = lang === "ES";
  return (
    <section className="nfc-section py-16 md:py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="nfc-heading text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{es ? "Experiencias de uso" : "Example experiences"}</h2>
          <p className="text-white/50 text-sm mt-3">{es ? "Testimonios ilustrativos, pendientes de opiniones verificadas." : "Illustrative testimonials, pending verified customer reviews."}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[1,2,3].map(i => <figure key={i} className="nfc-panel p-7 flex flex-col">
            <span aria-hidden="true" className="text-5xl text-nfcblue leading-none">“</span>
            <blockquote className="text-white/80 leading-relaxed flex-1">{texts["test_"+i+"_text"]}</blockquote>
            <figcaption className="mt-6 pt-5 border-t border-white/10 flex gap-3 items-center">
              <span aria-hidden="true" className="w-10 h-10 rounded-full flex items-center justify-center bg-nfcblue/10 text-nfcblue font-bold">NFC</span>
              <div><p className="font-semibold">{texts["test_"+i+"_role"]}</p><p className="text-sm text-white/[.45]">{es ? "Ejemplo" : "Example"}</p></div>
            </figcaption>
          </figure>)}
        </div>
      </div>
    </section>
  );
}
