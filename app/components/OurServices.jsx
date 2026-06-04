"use client";

import { useLanguage } from "../../context/LanguageContext";
import {
  FaNetworkWired,
  FaTools,
  FaCogs,
  FaShieldAlt,
  FaHeadset,
  FaBuilding,
  FaTruck,
  FaCode,
} from "react-icons/fa";

import { FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import { useState } from "react";

export default function OurServices() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const services = [
    {
      img: "/services/service 1.jpg",
      icon: <FaCode />,
      en: "Web & Software Development Solutions",
      ar: "تطوير المواقع والحلول البرمجية",
    },
    // {
    //   img: "/services/service 1.jpg",
    //   icon: <FaCode />,
    //   en: "Web & Software Development Solutions",
    //   ar: "تطوير المواقع والحلول البرمجية",
    // },
    // {
    //   img: "/services/service 3.jpg",
    //   icon: <FaCogs />,
    //   en: "Installation & Configuration of Networking Systems",
    //   ar: "تركيب وتهيئة أنظمة الشبكات",
    // },
    {
      img: "/services/service 2.jpg",
      icon: <FaNetworkWired />,
      en: "Technology & Networking Solutions Consulting",
      ar: "الاستشارات التقنية وحلول الشبكات",
    },
    // {
    //   img: "/services/service 4.jpg",
    //   icon: <FaShieldAlt />,
    //   en: "CCTV Installation & Security Solutions",
    //   ar: "تركيب أنظمة المراقبة والحلول الأمنية",
    // },

    // {
    //   img: "/services/service 6.jpg",
    //   icon: <FaBuilding />,
    //   en: "Customized Solutions for Enterprises & Hotels",
    //   ar: "حلول مخصصة للمؤسسات والفنادق",
    // },
    {
      img: "/services/service 7.png",
      icon: <FaTruck />,
      en: "Supply & Distribution & Wholesale Services",
      ar: "خدمات التوريد والتوزيع والبيع بالجملة",
    },
    {
      img: "/services/service 8.png",
      icon: <FaTools />,
      en: "Import & Export Services",
      ar: "خدمات الاستيراد والتصدير",
    },
    {
      img: "/services/service 5.jpg",
      icon: <FaHeadset />,
      en: "After-Sales Support & Technical Maintenance",
      ar: "خدمات ما بعد البيع والدعم الفني",
    },
  ];

  return (
    <section
      id="services"
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full py-20 px-4 bg-white dark:bg-[#020617]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 space-y-4">
          <span className="text-[16px] font-bold tracking-[0.2em] text-blue-300 uppercase block">
            {isArabic ? "مجالات الخبرة" : "Expertise"}
          </span>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white whitespace-pre-line">
            {isArabic
              ? "نبتكر حلولاً تقنية صممت خصيصاً \n لتطوير أعمالكم"
              : "Bespoke technical solutions \n crafted for your growth"}
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
              isArabic={isArabic}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== */
/* Card Component        */
/* ===================== */

function ServiceCard({ service, isArabic, index }) {
  const [loading, setLoading] = useState(true);

  return (
    <div className="group relative border rounded border-gray-100 dark:border-white/5 overflow-hidden">
      {/* Image Wrapper */}
      <div className="relative w-full h-44 overflow-hidden bg-gray-200 dark:bg-white/5">
        {/* Skeleton */}
        {loading && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-white/5 dark:via-white/10 dark:to-white/5" />
        )}

        <Image
          src={service.img}
          alt={isArabic ? service.ar : service.en}
          width={500}
          height={300}
          onLoadingComplete={() => setLoading(false)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            loading ? "opacity-0" : "opacity-100"
          } group-hover:scale-105 transition-transform duration-500`}
        />
      </div>

      {/* Content */}
      <div className="p-4 py-6">
        {/* Icon */}
        <div className="flex items-center justify-between mb-5 text-gray-300 dark:text-white group-hover:text-blue-400 transition-colors">
          <span className="text-3xl">{service.icon}</span>
          <FiArrowUpRight className="text-blue-400 text-xl" />
        </div>

        {/* Text */}
        <div className="space-y-3">
          <h3 className="text-[15px] font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-400 transition-colors">
            {isArabic ? service.ar : service.en}
          </h3>

          <p className="text-[12px] text-gray-500 max-w-[200px]">
            {isArabic
              ? "تقديم أفضل المعايير لضمان استمرارية العمل."
              : "Delivering top-tier standards to ensure business continuity."}
          </p>
        </div>

        {/* Number */}
        <span
          className={`absolute bottom-6 ${
            isArabic ? "left-6" : "right-6"
          } text-[15px] text-gray-300 dark:text-gray-800`}
        >
          0{index + 1}
        </span>
      </div>
    </div>
  );
}
