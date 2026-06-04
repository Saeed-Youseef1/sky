"use client";
import React from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import {
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from "react-icons/fi";

const Footer = () => {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const dir = isArabic ? "rtl" : "ltr";

  const socialLinks = [
    { icon: <FaFacebookF />, link: "https://facebook.com/..." },
    { icon: <FaWhatsapp />, link: "https://wa.me/..." },
    // { icon: <FaInstagram />, link: "https://instagram.com/..." },
    // { icon: <FaXTwitter />, link: "https://twitter.com/..." },
    { icon: <FaLinkedinIn />, link: "https://linkedin.com/..." },
    // { icon: <FaYoutube />, link: "https://youtube.com/..." },
  ];

  const quickLinks = [
    {
      key: "home",
      nameAr: "الرئيسية",
      nameEn: "Home",
      href: "/",
    },
    {
      key: "about",
      nameAr: "عن الشركة",
      nameEn: "About Us",
      href: "#about",
    },
    {
      key: "services",
      nameAr: "خدماتنا",
      nameEn: "Our Services",
      href: "#services",
    },
    {
      key: "store",
      nameAr: "متجرنا",
      nameEn: "Our Store",
      href: "https://store.skyrocgroup.com",
    },
    {
      key: "contact",
      nameAr: "تواصل معنا",
      nameEn: "Get in Touch",
      href: "#contact",
    },
  ];

  const servicesLinks = [
    {
      nameAr: "تطوير المواقع والحلول البرمجية",
      nameEn: "Web Development & Software Solutions",
      href: "/",
    },
    {
      nameAr: "الاستشارات التقنية وحلول الشبكات",
      nameEn: "IT Consulting & Network Solutions",
      href: "/",
    },
    // {
    //   nameAr: "تركيب وتهيئة أنظمة الشبكات",
    //   nameEn: "Network Installation & Configuration",
    //   href: "/",
    // },
    // {
    //   nameAr: "تركيب أنظمة المراقبة والحلول الأمنية",
    //   nameEn: "Surveillance & Security Systems",
    //   href: "/",
    // },

    // {
    //   nameAr: "حلول مخصصة للمؤسسات والفنادق",
    //   nameEn: "Custom Solutions for Enterprises & Hotels",
    //   href: "/",
    // },
    {
      nameAr: "خدمات التوريد والتوزيع والبيع بالجملة",
      nameEn: "Supply, Distribution & Wholesale Services",
      href: "/",
    },
    {
      nameAr: "خدمات الاستيراد والتصدير",
      nameEn: "Import & Export Services",
      href: "/",
    },
    {
      nameAr: "خدمات ما بعد البيع والدعم الفني",
      nameEn: "After-Sales & Technical Support",
      href: "/",
    },
  ];

  return (
    <footer
      id="contact"
      dir={dir}
      className="bg-[#020617] backdrop-blur dark:bg-gray-950 text-gray-100 pt-12 pb-5 border-t border-white/5 relative overflow-hidden"
    >
      {/* لمسة فنية في الخلفية - إضاءة ناعمة */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-blue-300/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & About */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black tracking-tight ">
              SKY<span className="text-blue-300"> ROCKET</span>
            </h3>

            <p className="text-gray-100 text-sm leading-7 font-light">
              {isArabic
                ? "شريككم الاستراتيجي في التحول الرقمي وحلول البنية التحتية المتطورة. نسخر الابتكار لتمكين أعمالكم من الوصول إلى آفاق جديدة."
                : "Your strategic partner in digital transformation and advanced infrastructure. We harness innovation to propel your business to new heights."}
            </p>

            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-white/10 text-black font-bold hover:bg-blue-600 hover:text-gray-100 hover:border-blue-600 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Mini Map */}
            <div className="overflow-hidden  border border-white/10 h-25 mt-5">
              <iframe
                src="https://www.google.com/maps?q=21.5252195,39.182283&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:ps-10">
            <h4 className="text-xl font-bold uppercase tracking-widest text-blue-300 mb-8">
              {isArabic ? "روابط سريعة" : "Quick Links"}
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-gray-100 text-sm  hover:text-blue-400  flex items-center group transition-colors"
                  >
                    <FiArrowUpRight
                      className={`opacity-100 transition-all ${isArabic ? "ml-2" : "mr-2"}`}
                    />
                    {isArabic ? link.nameAr : link.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-xl font-bold uppercase tracking-widest text-blue-300 mb-8">
              {isArabic ? "الخدمات" : "Services"}
            </h4>
            <ul className="space-y-4">
              {servicesLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-gray-100   text-sm hover:text-blue-400 transition-colors block"
                  >
                    {isArabic ? link.nameAr : link.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className=" rounded-2xl ">
            <h4 className="text-xl font-bold uppercase tracking-widest text-blue-300 mb-6">
              {isArabic ? "تواصل معنا" : "Contact Info"}
            </h4>
            <div className="space-y-5 ">
              <a
                href="https://maps.app.goo.gl/3C29eHt7GN1bQ3sJ7"
                className="flex items-start gap-4 text-sm text-gray-100 hover:text-blue-400 transition"
              >
                <FiMapPin className=" mt-1 shrink-0" />
                <span className="  leading-6">
                  {isArabic
                    ? "ﺟﺪة - ﺣﻲ اﻟﺸﺮﻓﻴﺔ - ﺷﺎرع ﺣﻤﺰة ﺑﻦ ﻋﺒﺪ اﻟﻤﻄﻠﺐ."
                    : "Jeddah – Al Sharafiyah Dist - Hamza Ibn Abdul Mutalib St."}
                </span>
              </a>
              <div className="flex items-start gap-4 text-sm text-gray-100 hover:text-blue-400 transition">
                <FiMapPin className=" mt-1 shrink-0" />
                <span className=" leading-6">
                  {isArabic
                    ? "اﻟﺮﻳﺎض - ﺣﻲ اﻟﻌﻤﻞ - ﺷﺎرع ﻋﺒﺪ اﻟﺤﻜﻴﻢ اﻟﺠﻤﺤﻲ."
                    : "Riyadh – Al Amal Dist - Abdulhakeem Al Jamhi St."}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-100 hover:text-blue-400 transition">
                <FiPhone className=" shrink-0" />
                <span className=" font-mono tracking-tighter" dir="ltr">
                  +966 56 700 0290
                </span>
              </div>
              <div className="flex items-center gap-4 text-gray-100 hover:text-blue-400 transition">
                <FiMail className=" shrink-0" />
                <span className="">info@skyrocgroup.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row justify-center items-center gap-6">
          <p className="text-md text-gray-100font-medium">
            <span className="text-blue-400"> © 2026 SKYROCKET. </span>
            {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
