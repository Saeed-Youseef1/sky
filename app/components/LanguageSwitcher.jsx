"use client";

import { useLanguage } from "../../context/LanguageContext";

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  const toggleLanguage = () => {
    setLang(lang === "ar" ? "en" : "ar");
  };

  return (
    <button
      onClick={toggleLanguage}
      className="
        flex items-center gap-2 cursor-pointer
        px-2
        transition-all duration-200
        text-md font-semibold
      "
    >
      {lang === "ar" ? "English" : "العربية"}
    </button>
  );
};

export default LanguageSwitcher;
