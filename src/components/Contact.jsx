import { useLanguage } from "../context/LanguageContext";
import NfcIcon from "./NfcIcon";
import { supportEmail } from "../legal/policies";

export default function Contact() {
  const { texts, lang } = useLanguage();
  const es = lang === "ES";
  const email = supportEmail;
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [data.get("name"), data.get("email"), "", data.get("message")].join("\n");
    window.location.href = "mailto:"+email+"?subject="+encodeURIComponent("CABRÓN NFC — "+(es ? "Consulta" : "Inquiry"))+"&body="+encodeURIComponent(body);
  }
  return (
    <section id="contact" className="nfc-section py-16 md:py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto nfc-panel p-6 md:p-12 grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{texts.contact_title}<span className="text-nfcblue">.</span></h2>
          <p className="text-white/[.65] leading-relaxed">{texts.contact_desc}</p>
          <div className="flex gap-3 items-center text-white/80"><NfcIcon name="pin" className="w-5 h-5 text-nfcblue"/>{texts.contact_location}</div>
          <a href={"mailto:"+email} className="flex gap-3 items-center break-all text-white/[.85] hover:text-nfcblue"><NfcIcon name="mail" className="w-5 h-5 shrink-0 text-nfcblue"/>{email}</a>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm text-white/70">{texts.contact_name}<input name="name" autoComplete="name" required className="nfc-field mt-2"/></label>
          <label className="block text-sm text-white/70">{texts.contact_email_placeholder}<input name="email" type="email" autoComplete="email" required className="nfc-field mt-2"/></label>
          <label className="block text-sm text-white/70">{texts.contact_message}<textarea name="message" required rows={4} className="nfc-field mt-2"/></label>
          <button type="submit" className="nfc-primary w-full">{es ? "Preparar correo" : "Prepare email"}</button>
          <p className="text-xs text-white/50">{es ? "Se abrirá tu aplicación de correo con el mensaje listo para enviar." : "Opens your email app with your message ready to send."}</p>
        </form>
      </div>
    </section>
  );
}
