"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  House,
  Info,
  BriefcaseBusiness,
  ShoppingBag,
  Phone,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { FaTimes } from "react-icons/fa";
import { FaBars } from "react-icons/fa6";

export default function Navbar() {
  const { lang } = useLanguage();

  const isArabic = lang === "ar";

  const [scrolled, setScrolled] = useState(false);

  const Links = [
    {
      nameAr: "الرئيسية",
      nameEn: "Home",
      href: "/",
      icon: Info,
    },
    {
      nameAr: "عن الشركة",
      nameEn: "About Us",
      href: "#about",
      icon: Info,
    },
    {
      nameAr: "خدماتنا",
      nameEn: "Our Services",
      href: "#services",
      icon: BriefcaseBusiness,
    },
    {
      nameAr: "متجرنا",
      nameEn: "Our Store",
      href: "https://store.skyrocgroup.com",
      icon: ShoppingBag,
    },
    {
      nameAr: "تواصل معنا",
      nameEn: "Get in Touch",
      href: "#contact",
      icon: Phone,
    },
  ];
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={` shadow
        fixed top-0 left-0 w-full z-50 px-4 md:bg-white
        transition-all duration-300 py-1.5 md:py-2   md:text-black
        ${scrolled ? "bg-white py-1.5 dark:bg-[#020617]/90 text-gray-800 backdrop-blur-xl " : "text-white"}
      `}
    >
      <div className="max-w-7xl mx-auto ">
        <div className="flex items-center justify-between ">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="SkyRocket Logo"
              width={160}
              height={55}
              className="object-contain w-37 md:w-40"
              priority
            />
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-2 mt-2">
            {Links.map((link, i) => {
              const Icon = link.icon;

              return (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="
                      group relative
                      flex items-center gap-2
                      px-4 py-2
                      text-[18px] font-semibold
                              

                      hover:text-blue-400
                      transition-all duration-200
                    "
                  >
                    <span>{isArabic ? link.nameAr : link.nameEn}</span>

                    <span
                      className="
                        absolute left-1/2 -translate-x-1/2 bottom-1
                        h-[2px] w-0
                        bg-[#349bed]
                        transition-all duration-300
                        group-hover:w-8
                      "
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
              {/* <FaTimes size={18} />  */}
               {/* <FaBars size={23} /> */}
            <Link
              href="#contact"
              className=" 
              hidden md:block rounded-full
                px-8 py-3
                bg-[#1189fa]
                text-white
               text-sm text-[16px] font-semibold
                hover:scale-105 hover:bg-[#238ae0]
                transition-all duration-300
              "
            >
              {isArabic ? "اطلب خدمة" : "Get Service"}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
