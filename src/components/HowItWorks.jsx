import { useLanguage } from "../context/LanguageContext";
import NfcIcon from "./NfcIcon";

function DemoPhone({ step, es }) {
  return (
    <div className="nfc-demo relative h-52 flex justify-center items-center overflow-hidden" aria-hidden="true">
      <div className="absolute w-40 h-40 rounded-full border border-nfcblue/25 nfc-wave"/>
      <div className="absolute w-52 h-52 rounded-full border border-nfcblue/15 nfc-wave [animation-delay:0.7s]"/>
      <div className="w-[92px] h-[160px] rounded-[18px] border-2 border-white/30 bg-[#101923] p-[6px] shadow-xl relative z-10">
        <div className="w-7 h-1 bg-white/40 rounded-full mx-auto mt-1 mb-3"/>
        {step === 1 ? <div className="flex h-24 items-center justify-center text-nfcblue"><NfcIcon name="nfc" className="w-10 h-10"/></div> :
          <div className="space-y-2 text-center">
            <div className="w-8 h-8 rounded-full mx-auto bg-nfcblue/35 border border-nfcblue/70 flex items-center justify-center"><span className="text-[8px] font-bold">NFC</span></div>
            <div className="text-[7px] font-semibold">{es ? "Mi perfil" : "My profile"}</div>
            {[1,2,3].map((i) => <div key={i} className="h-3 rounded bg-white/10 border border-white/10 flex justify-center items-center"><div className="h-[2px] w-6 bg-white/50"/></div>)}
            {step === 3 && <span className="inline-flex text-nfcblue"><NfcIcon name="edit" className="w-4 h-4"/></span>}
          </div>}
      </div>
      {step === 1 && <img src="/tarjeta.png" alt="" className="absolute z-20 w-28 h-[70px] object-cover rounded-md shadow-xl nfc-tap translate-x-14 translate-y-9"/>}
    </div>
  );
}

export default function HowItWorks() {
  const { texts, lang } = useLanguage();
  const es = lang === "ES";
  return (
    <section id="how" className="nfc-section py-16 md:py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="nfc-heading text-center mb-10"><h2 className="text-3xl md:text-5xl font-bold tracking-tight">{texts.how_title}</h2></div>
        <div className="grid md:grid-cols-3 gap-5">
          {[1,2,3].map(step => <article key={step} className="nfc-panel overflow-hidden">
            <DemoPhone step={step} es={es}/>
            <div className="p-6 space-y-3"><h3 className="text-xl font-bold">{texts["how_"+step+"_title"]}</h3><p className="text-white/[.65] leading-relaxed">{texts["how_"+step+"_desc"]}</p></div>
          </article>)}
        </div>
        <p className="text-center text-xs text-white/[.45] mt-4">{es ? "Demostración ilustrativa de la experiencia NFC." : "Illustrative demo of the NFC experience."}</p>
      </div>
    </section>
  );
}
