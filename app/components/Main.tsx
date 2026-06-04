"use client";

import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { motion } from "framer-motion";
import Stats from "./Stats";

export default function Main() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const title = isArabic ? "الراوترات التي تشعل " : "The Routers That Ignite ";

 const desc = isArabic
   ? "سكاي روكيت شركة متخصصة في حلول الاتصالات وتقنية المعلومات، تقدم مجموعة متكاملة من أجهزة الروترات المتنقلة والمنزلية، ومقويات الشبكات، وحلول الواي فاي والشبكات، إكسسوارات الجوالات والكمبيوتر، أنظمة المراقبة الأمنية، وأجهزة نقاط البيع بجودة عالية وأسعار تنافسية."
   : "SkyRocket is a specialized telecom and information technology company providing integrated solutions including mobile and home routers, network boosters, Wi-Fi and networking solutions, mobile and computer accessories, security surveillance systems, and SUNMI POS devices with high quality and competitive pricing.";

 const servicesText = isArabic ? "استكشف خدماتنا" : "Explore Services";
  const store = isArabic ? " متجرنا" : " our store";
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen mx-auto flex flex-col justify-center px-4 pt-20 md:pt-28 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/1 (6).mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 -mt-10 md:-mt-20">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            show: { transition: { staggerChildren: 0.2 } },
          }}
          className="flex flex-col md:flex-row gap-8 items-center min-h-[80vh] md:min-h-[40vh] justify-center max-w-7xl mx-auto"
        >
          {/* Text */}
          <div className="flex flex-col gap-6 items-center text-center ">
            {/* Title */}
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="text-3xl md:text-5xl font-bold text-white leading-snug"
            >
              {title}{" "}
              <span className="text-blue-400">
                {isArabic ? "الأنترنت لديك" : "Your Internet"}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="max-w-2xl text-center flex justify-center w-full  text-lg text-gray-200 leading-relaxed"
            >
              {desc}
            </motion.p>

            {/* Button */}
            <motion.div
              variants={fadeUp}
              className="mt-4 flex flex-col md:flex-row flex-wrap justify-center justify-center gap-4"
            >
              <a
                href="#services"
                className="px-8 py-3  border rounded-full  border-gray-100 text-white  text-[20px]
                hover:bg-blue-400 hover:text-white transition duration-200 shadow-sm"
              >
                {servicesText}
              </a>
              <Link
                href="https://store.skyrocgroup.com"
                className="px-8 py-3  border rounded-full  border-gray-100 text-white  text-[20px]
                hover:bg-blue-400 hover:text-white transition duration-200 shadow-sm"
              >
                {store}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
