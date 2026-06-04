"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const reviews = [
  {
    name: "أحمد علي",
    role: "عميل",
    rating: 5,
    comment:
      "المنتج ممتاز جدًا وجودة عالية والتوصيل كان سريع، تجربة مميزة فعلاً.",
  },
  {
    name: "سارة محمد",
    role: "عميلة موثقة",
    rating: 4,
    comment: "تجربة ممتازة جدًا لكن كنت أحتاج تفاصيل أكثر عن الاستخدام.",
  },
  {
    name: "عمر خالد",
    role: "عميل",
    rating: 5,
    comment: "أفضل منتج اشتريته، خامة قوية وأداء ممتاز جدًا.",
  },
  {
    name: "خالد محمود",
    role: "عميل",
    rating: 5,
    comment: "خدمة ممتازة وسرعة في التوصيل وتجربة احترافية.",
  },
];

function Stars({ count }) {
  return (
    <div className="flex justify-center gap-1 text-yellow-400 text-sm">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="drop-shadow-sm">
          {i < count ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

function UserIcon() {
  return (
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-2xl mx-auto shadow-lg">
      👤
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* background glow */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200 blur-3xl rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-200 blur-3xl rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Title */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-800">آراء عملائنا</h2>
          <p className="text-gray-500 mt-3">
            تجارب حقيقية تعكس جودة الخدمة والمنتجات
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={25}
          slidesPerView={3}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map((review, i) => (
            <SwiperSlide key={i}>
              <div className="group bg-white/70 backdrop-blur-xl border border-gray-100 rounded-3xl p-7 text-center shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full">
                {/* Avatar */}
                <UserIcon />

                {/* Name */}
                <h3 className="mt-5 font-bold text-lg text-gray-800">
                  {review.name}
                </h3>

                {/* Role */}
                <p className="text-sm text-gray-500">{review.role}</p>

                {/* Stars */}
                <div className="mt-3">
                  <Stars count={review.rating} />
                </div>

                {/* Comment */}
                <p className="mt-5 text-gray-600 text-sm leading-relaxed">
                  “{review.comment}”
                </p>

                {/* decorative line */}
                <div className="w-10 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-5 rounded-full"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* custom swiper style tweak */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #3b82f6;
        }

        .swiper-pagination-bullet {
          background: #cbd5e1;
          opacity: 1;
        }

        .swiper-pagination-bullet-active {
          background: #3b82f6;
        }
      `}</style>
    </section>
  );
}
