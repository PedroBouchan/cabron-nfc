import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const KEY = "cabron-nfc-cookie-notice-v1";
function acknowledged() {
  try { return localStorage.getItem(KEY) === "1"; } catch { return false; }
}

export default function CookieNotice() {
  const { lang } = useLanguage();
  const location = useLocation();
  const es = lang === "ES";
  const [hidden, setHidden] = useState(acknowledged);
  useEffect(() => {
    function reset() { setHidden(false); }
    window.addEventListener("nfc-cookie-reset", reset);
    return () => window.removeEventListener("nfc-cookie-reset", reset);
  }, []);
  function dismiss() {
    try { localStorage.setItem(KEY, "1"); } catch { /* browser storage disabled */ }
    setHidden(true);
  }
  if (hidden || location.pathname.startsWith("/c/")) return null;
  return (
    <aside aria-label={es ? "Aviso de cookies" : "Cookie notice"} className="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-md z-[60] border border-white/15 bg-[#101318] text-white rounded-2xl shadow-2xl p-5">
      <h2 className="font-semibold text-base">{es ? "Cookies y privacidad" : "Cookies and privacy"}</h2>
      <p className="text-sm text-white/75 mt-2 leading-relaxed">{es ? "Usamos una cookie necesaria para iniciar sesión. No incorporamos cookies publicitarias ni de analítica opcional. Stripe puede usar sus propias cookies al tramitar el pago." : "We use an essential cookie for sign-in. We do not include optional advertising or analytics cookies. Stripe may use its own cookies during checkout."}</p>
      <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
        <Link to="/cookies" className="text-sm text-blue-300 underline underline-offset-4">{es ? "Política de cookies" : "Cookie policy"}</Link>
        <button type="button" className="nfc-primary text-sm" onClick={dismiss}>{es ? "Entendido" : "Got it"}</button>
      </div>
    </aside>
  );
}
