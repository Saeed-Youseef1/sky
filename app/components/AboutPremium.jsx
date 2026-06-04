"use client";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { Eye, Target, Briefcase, Globe, ShieldCheck } from "lucide-react";

export default function AboutPremium() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const data = [
    {
      icon: <Eye size={26} />,
      title: isArabic ? "رؤيتنا" : "Our Vision",
      text: isArabic
        ? "أن نكون شركة رائدة وموثوقة في حلول التكنولوجيا على مستوى المنطقة."
        : "To become a leading and trusted technology solutions provider in the region.",
    },
    {
      icon: <Target size={26} />,
      title: isArabic ? "رسالتنا" : "Our Mission",
      text: isArabic
        ? "تقديم حلول تقنية عالية الجودة مع دعم موثوق وأسعار تنافسية."
        : "Deliver high-quality tech solutions with reliable support and competitive pricing.",
    },
    {
      icon: <Briefcase size={26} />,
      title: isArabic ? "خبراتنا" : "Our Experience",
      text: isArabic
        ? "خبرة في الشبكات، أجهزة 5G و Wi-Fi والعمل مع الشركات والفنادق."
        : "Expertise in networking, 5G & Wi-Fi devices, working with corporate clients.",
    },
    {
      icon: <Globe size={26} />,
      title: isArabic ? "أسواقنا" : "Our Market",
      text: isArabic
        ? "نخدم B2B و B2C عبر الإنترنت وقنوات البيع المباشر."
        : "Serving B2B & B2C markets through online and offline channels.",
    },
    {
      icon: <ShieldCheck size={26} />,
      title: isArabic ? "الشهادات" : "Certifications",
      text: isArabic
        ? "متوافق مع CE و FCC و RoHS لضمان الجودة والسلامة."
        : "Compliant with CE, FCC, and RoHS standards.",
    },
  ];

  return (
    <section
      id="about"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative md:-mt-20 mt-10 dark:bg-black overflow-visible"
    >
      <div className="max-w-7xl mx-auto relative z-10 px-4 md:px-0">
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 gap-y-8">
          {data.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: i * 0.12,
                duration: 0.6,
                ease: "easeOut",
              }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              {/* Card */}
              <div className="relative h-full rounded bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 pt-16 text-center overflow-visible shadow-sm hover:shadow-2xl transition-all duration-500">
                {/* Top Border Effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                {/* Icon Box */}
                <div className="absolute -top-7 left-1/2 border-8 border-white rounded-full -translate-x-1/2">
                  <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-xl group-hover:rotate-6 transition duration-500">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  {item.title}
                </h3>

                {/* Text */}
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {item.text}
                </p>

                {/* Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-b from-blue-500/5 to-cyan-400/5 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
