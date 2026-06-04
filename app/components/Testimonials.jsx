"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useLanguage } from "../../context/LanguageContext";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const reviews = [
  {
    text: "تعامل راقي وسريع، ركّبوا الشبكة عندنا بكل احترافية واتقان.",
    name: "عبدالرحمن الشمري",
    location: "الرياض",
  },
  {
    text: "خدمتهم في الكاميرات ممتازة، وضوح عالي وتركيب نظيف جدًا.",
    name: "فهد القحطاني",
    location: "جدة",
  },
  {
    text: "طلبت موقع لشركتي وطلع أفضل مما توقعت، شغل احترافي.",
    name: "سلطان الدوسري",
    location: "الدمام",
  },
  {
    text: "الدعم الفني عندهم متجاوبين جدًا، أي مشكلة تنحل في وقت قياسي.",
    name: "تركي العتيبي",
    location: "مكة المكرمة",
  },
  {
    text: "وفّروا لنا حلول شبكة متكاملة للمكتب، شغل مرتب ومنظم.",
    name: "خالد المطيري",
    location: "المدينة المنورة",
  },
  {
    text: "أسعارهم منطقية والخدمة ممتازة، أنصح بالتعامل معهم وبقوة.",
    name: "عبدالله العنزي",
    location: "تبوك",
  },
  {
    text: "ركّبوا نظام كاميرات أمنية كامل، وكل شيء يعمل بكفاءة.",
    name: "ناصر الرشيدي",
    location: "بريدة",
  },
  {
    text: "التوريد كان سريعًا جداً والمنتجات أصلية، تجربة ممتازة.",
    name: "حمد البقمي",
    location: "الطائف",
  },
  {
    text: "صمموا لي متجر إلكتروني متكامل وبواجهة عصرية وسهلة.",
    name: "ماجد السبيعي",
    location: "الخبر",
  },
];

export default function Testimonials() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "rtl"}
      className="relative py-12 bg-white dark:bg-[#020617]/95"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-10">
          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-light leading-tight text-gray-900 dark:text-white max-w-2xl"
          >
            {isArabic ? (
              <>
                ثقة{" "}
                <span className="font-semibold text-blue-300">نفخر بها</span> من
                شركائنا
              </>
            ) : (
              <>
                Built on{" "}
                <span className="font-semibold text-blue-300">
                  trusted partnerships
                </span>
              </>
            )}
          </motion.h2>

          {/* Animated line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.6 }}
            className="h-[3px] bg-blue-300 mt-6 rounded-full"
          />
        </div>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1400: { slidesPerView: 4 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          pagination={{ clickable: true }}
          className="simple-swiper !pb-16"
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <ReviewCard review={review} isArabic={isArabic} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .simple-swiper .swiper-pagination-bullet {
          width: 4px;
          height: 4px;
          background: #cbd5e1;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .simple-swiper .swiper-pagination-bullet-active {
          width: 16px;
          border-radius: 2px;
          background: #334155;
        }
      `}</style>
    </section>
  );
}

function ReviewCard({ review, isArabic }) {
  return (
    <div className="flex flex-col h-55 p-8 rounded-xl bg-white dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 transition-all duration-500 hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)] group">
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            className="w-3 h-3  dark:text-gray-800 text-yellow-400 transition-colors duration-500"
          />
        ))}
      </div>

      {/* Testimonial Text */}
      <div className="flex-1">
        <p className="text-gray-600 dark:text-gray-400 text-sm ">
          "{review.text}"
        </p>
      </div>

      {/* User Info - تصميم بسيط بدون زخرفة */}
      <div className="mt-8 pt-6 border-t border-gray-50 dark:border-white/5 flex items-center justify-between">
        <div>
          <h4 className="text-[14px] font-bold text-gray-900 dark:text-gray-100 leading-none mb-1.5">
            {review.name}
          </h4>
        </div>
      </div>
    </div>
  );
}
