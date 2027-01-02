import { createContext, useContext, useState, useMemo, useEffect } from "react";
import es from "../languages/es.json";
import en from "../languages/en.json";

/**
 * @typedef {Object} LanguageContextType
 * @property {string} lang
 * @property {(value: "ES" | "EN") => void} setLang
 * @property {Object} texts
 */

/** @type {LanguageContextType} */
const defaultValue = {
  lang: "ES",
  setLang: () => {},
  texts: es,
};

const LanguageContext = createContext(defaultValue);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => { const query=new URLSearchParams(window.location.search).get("lang")?.toUpperCase(); if (["ES","EN"].includes(query)) return query; try { return localStorage.getItem("cabron-language")==="EN"?"EN":"ES"; } catch { return "ES"; } });

  useEffect(() => { document.documentElement.lang = lang.toLowerCase(); try { localStorage.setItem("cabron-language",lang); } catch { /* storage unavailable */ } }, [lang]);

  const texts = useMemo(() => (lang === "ES" ? es : en), [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      texts,
    }),
    [lang, texts]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// This module intentionally exports both its provider and context hook.
// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext);
}

