"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { Users, Headset, Award, ShieldCheck } from "lucide-react";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function Stats() {
  const { lang } = useLanguage();

  const isArabic = lang === "ar";

  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.4,
  });

  const stats = [
    {
      icon: <Award size={30} />,
      value: 15,
      suffix: "+",
      labelAr: "سنوات خبرة",
      labelEn: "Years Experience",
    },

    {
      icon: <Headset size={30} />,
      value: 200,
      suffix: "+",
      labelAr: "عدد المنتجات",
      labelEn: "Products",
    },

    {
      icon: <ShieldCheck size={30} />,
      value: 24,
      suffix: "/7",
      labelAr: "دعم فني",
      labelEn: "Support",
    },

    {
      icon: <Users size={30} />,
      value: 200101,
      suffix: "+",
      labelAr: "عملاء",
      labelEn: "Clients",
    },
  ];

  return (
    <section id="about" dir={isArabic ? "rtl" : "ltr"} className=" py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div
          ref={ref}
          className="
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
            gap-5
          "
        >
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className=" 
                relative overflow-hidden
                  dark:border-gray-800
                 dark:bg-gray-900
                p-8
                transition-all duration-300
              "
            >
              {/* Number */}
              <h3
                dir="ltr"
                className="
                  text-4xl md:text-5xl
                  font-black text-center
                  text-blue-900 dark:text-white
                "
              >
                {inView && (
                  <CountUp
                    start={0}
                    end={item.value}
                    duration={2.5}
                    separator=","
                  />
                )}

                {item.suffix}
              </h3>

              {/* Label */}
              <p
                className="
                  mt-3
                  text-base text-center
                  font-semibold
                  text-gray-500 dark:text-gray-400
                "
              >
                {isArabic ? item.labelAr : item.labelEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
