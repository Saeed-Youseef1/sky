"use client";
import Image from "next/image";
import { useLanguage } from "../../context/LanguageContext";
import { motion } from "framer-motion";

export default function OurStores() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const title = isArabic
    ? "تسوق منتجاتنا عبر المنصات العالمية"
    : "Shop Our Products Across Leading Platforms";

  const subtitle = isArabic
    ? "تجد منتجاتنا على أشهر المتاجر الموثوقة عالميًا"
    : "Find our products on trusted global marketplaces";

  const stores = [
    {
      name: "Amazon",
      descAr: "تسوق عبر أمازون",
      descEn: "Browse on Amazon",
      href: "https://www.amazon.sa/s?me=A1N6L5ZWRC9J2P&language=en&marketplaceID=A17E79C6D8DWNP",
      img: "/images/amzon.webp",
      badge: null,
    },
    {
      name: "Amazon",
      descAr: "تسوق عبر أمازون",
      descEn: "Browse on Amazon",
      href: "https://sellercentral.amazon.sa/home",
      img: "/images/amzon.webp",
      badge: "Renewed",
    },
    {
      name: "Noon",
      descAr: "تسوق عبر نون",
      descEn: "Browse on Noon",
      href: "https://www.noon.com/saudi-en/p-23552/",
      img: "/images/noonicon.png",
      badge: null,
    },
    {
      name: "Noon",
      descAr: "تسوق عبر نون",
      descEn: "Browse on Noon",
      href: "https://www.noon.com/saudi-en/p-262513/",
      img: "/images/noonicon.png",
      badge: "Renewed",
    },
    {
      name: "Trendyol",
      descAr: "تسوق عبر ترنديول",
      descEn: "Browse on Trendyol",
      href: "https://www.trendyol.com/en/sr?mid=1191306",
      img: "",
      badge: null,
    },
  ];

  return (
    <section
      id="stores"
      className="  mx-auto mt-[-2]  py-10 md:py-20 dark:bg-gray-950"
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className=" max-w-7xl px-4 md:px-6  mx-auto mb-10 "
      >
        <h2 className="text-2xl  md:text-3xl font-semibold text-gray-900 dark:text-white">
          {title}
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          {subtitle}
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 max-w-7xl mx-auto  px-4 md:px-6">
        {stores.map((store, i) => (
          <motion.a
            key={i}
            href={store.href}
            target="_blank"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0, delay: i * 0.1 }}
            whileHover={{ scale: 1.08 }}
            className="relative group  rounded overflow-hidden bg-white dark:bg-gray-950
              border border-gray-200/70 dark:border-gray-800/60
              p-8 flex flex-col items-center justify-center text-center 
              transition"
          >
            {/* Badge */}
            {store.badge && (
              <span
                className="
    absolute
    top-4
    right-[-45px]
    rotate-45
    bg-gradient-to-r from-yellow-400 to-orange-500
    text-white
    text-[11px]
    font-bold
    px-12 py-1
    shadow-lg
  "
              >
                {store.badge}
              </span>
            )}

            {/* Logo */}
            {store.img ? (
              <motion.div
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="w-12 h-12 flex items-center justify-center mb-3"
              >
                <Image
                  src={store.img}
                  alt={store.name}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </motion.div>
            ) : (
              <h1 className="py-4.5 text-2xl font-bold text-orange-400">
                {store.name}
              </h1>
            )}

            {/* Name */}
            <h3 className="font-semibold text-gray-800 mt-2 dark:text-white">
              {store.name}
            </h3>

            {/* Description */}
            <p className="text-md text-gray-500 dark:text-gray-400 mt-1">
              {isArabic ? store.descAr : store.descEn}
            </p>

            {/* Glow Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-white/10 dark:from-white/5 to-transparent"
            />
          </motion.a>
        ))}
      </div>
    </section>
  );
}
