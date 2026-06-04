"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState("ar");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "ar";

    setLangState(savedLang);

    document.documentElement.lang = savedLang;

    document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";

    setMounted(true);
  }, []);

  const setLang = (newLang) => {
    setLangState(newLang);

    localStorage.setItem("lang", newLang);

    document.cookie = `lang=${newLang}; path=/; max-age=31536000`;

    document.documentElement.lang = newLang;

    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  if (!mounted) return null;

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
