"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
type Language = "en" | "fa";
const LanguageContext = createContext<{language:Language; toggleLanguage:()=>void; isFa:boolean}>({language:"en",toggleLanguage:()=>{},isFa:false});
export function LanguageProvider({children}:{children:React.ReactNode}) {
  const [language,setLanguage]=useState<Language>("en");
  useEffect(()=>{ const saved=window.localStorage.getItem("kasradev-language") as Language|null; if(saved==="fa"||saved==="en") setLanguage(saved); },[]);
  useEffect(()=>{ document.documentElement.lang=language; document.documentElement.dir=language==="fa"?"rtl":"ltr"; document.documentElement.dataset.language=language; window.localStorage.setItem("kasradev-language",language); },[language]);
  const value=useMemo(()=>({language,isFa:language==="fa",toggleLanguage:()=>setLanguage(v=>v==="en"?"fa":"en")}),[language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export const useLanguage=()=>useContext(LanguageContext);
