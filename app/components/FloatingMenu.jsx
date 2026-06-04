"use client";

import {
  FaBars,
  FaTimes,
  FaHome,
  FaBox,
  FaPhone,
  FaServicestack,
  FaInfoCircle,
} from "react-icons/fa";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";

export default function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const items = [
    {
      key: "home",
      nameAr: "الرئيسية",
      nameEn: "Home",
      href: "/",
      icon: FaHome,
    },
    {
      key: "about",
      nameAr: "عن الشركة",
      nameEn: "About Company",
      href: "#about",
      icon: FaInfoCircle,
    },
    {
      key: "services",
      nameAr: "خدماتنا",
      nameEn: "Services",
      href: "#services",
      icon: FaServicestack,
    },
    {
      key: "store",
      nameAr: "متجرنا",
      nameEn: "Our Store",
      href: "https://store.skyrocgroup.com",
      external: true,
      icon: FaBox,
    },
    {
      key: "contact",
      nameAr: "تواصل معنا",
      nameEn: "Contact Us",
      href: "#contact",
      icon: FaPhone,
    },
  ];

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-40"
        />
      )}

      {/* Menu */}
      <div
        className={`fixed bottom-24 right-6 z-50 transition-all duration-300 ${
          open
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-5 scale-95 pointer-events-none"
        }`}
      >
        <div className="bg-white dark:bg-[#0f172a] shadow-2xl p-3 w-56 border border-gray-100 dark:border-gray-800 rounded-2xl">
          <ul className="flex flex-col gap-2">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl
                    hover:bg-gray-100 dark:hover:bg-gray-800
                    transition text-md font-medium"
                  >
                    <Icon className="text-[#349bed] text-base" />

                    {isArabic ? item.nameAr : item.nameEn}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        className="fixed md:hidden bottom-6 right-4 z-50
        w-14 h-14 rounded-full
        bg-gradient-to-r from-[#349bed] to-[#5fd0ff]
        text-white shadow-xl hover:scale-110 active:scale-95
        transition flex items-center justify-center"
      >
        {open ? <FaTimes size={18} /> : <FaBars size={18} />}
      </button>
    </>
  );
}
