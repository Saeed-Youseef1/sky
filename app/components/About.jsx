"use client";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { Users, Headset, Award } from "lucide-react";

export default function About() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const title = isArabic ? "من نحن" : "About Us";

  const desc = isArabic
    ? "سكاي روكيت شركة تقنية متخصصة تقدم أجهزة الشبكات المتقدمة، والإلكترونيات، والإكسسوارات، وحلول الأمن للشركات والأفراد. نركز على تقديم منتجات عالية الجودة بأسعار تنافسية مع دعم فني موثوق، لنكون شريكك التقني الموثوق."
    : `SkyRocket is a professional technology company providing advanced networking devices, electronics, accessories, and security solutions for businesses and consumers. We focus on delivering high quality products, competitive pricing, and dependable after-sales support, making us a reliable partner in the technology sector.`;

  return (
    <section
      id="about"
      dir={isArabic ? "rtl" : "ltr"}
      className=" dark:bg-gray-950 py-4    dark:border-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        {/* <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-semibold  text-gray-900 dark:text-white mb-6"
        >
          {title}
        </motion.h2> */}

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-600 dark:text-gray-400 max-w-7xl mx-auto leading-relaxed mb-14"
        >
          {desc}
        </motion.p>
      </div>
    </section>
  );
}
