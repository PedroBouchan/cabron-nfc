import { useLanguage } from "../context/LanguageContext";
import NfcIcon from "./NfcIcon";

export default function Benefits() {
  const { texts, lang } = useLanguage();
  const items = [
    ["bolt", texts.benefit_1_title, texts.benefit_1_desc],
    ["shield", texts.benefit_2_title, texts.benefit_2_desc],
    ["globe", lang === "ES" ? "Compatible con NFC" : "NFC compatible", lang === "ES" ? "Funciona con teléfonos iPhone y Android compatibles con NFC. El receptor no necesita instalar una app." : "Works with NFC-compatible iPhone and Android devices. No app required for the recipient."]
  ];
  return (
    <section id="benefits" className="nfc-section relative px-6 py-16 md:py-24 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="nfc-heading text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{texts.benefits_title_1} <span className="text-nfcblue">{texts.benefits_title_2}</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {items.map(([icon, title, desc]) => (
            <article key={icon} className="nfc-panel p-7 md:p-8 flex flex-col items-start gap-5">
              <span className="nfc-icon"><NfcIcon name={icon}/></span>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="text-white/[.65] leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
