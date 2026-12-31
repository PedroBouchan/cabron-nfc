import NfcIcon from "./NfcIcon";
export default function CustomCard({ label = "TU MARCA", color = "#20242c", accent = "#c8d9f0" }) {
  return (
    <div className="relative w-full max-w-[330px] aspect-[1.586] rounded-2xl p-6 overflow-hidden flex flex-col justify-between shadow-2xl text-left" style={{background: "linear-gradient(135deg, "+color+", #101010 150%)", color: accent, border: "1px solid "+accent+"55"}}>
      <div className="absolute inset-0 opacity-30 pointer-events-none" style={{background:"linear-gradient(120deg,transparent 30%,rgba(255,255,255,.12) 48%,transparent 68%)"}}/>
      <NfcIcon name="nfc" className="w-6 h-6 self-end"/>
      <div className="relative font-bold text-xl tracking-[.16em] break-words">{label}</div>
      <div className="h-px w-14 opacity-70" style={{background:accent}}/>
    </div>
  );
}
