"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useLanguage } from "../../context/LanguageContext";

import "swiper/css";

const products = [
  {
    id: 1,
    nameAr:
      "V2 جهاز نقاط البيع المحمول مع طابعة إيصالات، سماعة، كاميرا وماسح باركود – جهاز PDA محمول وطابعة مدمجة الكل في واحد، شاشة لمس HD مقاس 5.45 بوصة، نظام أندرويد 7.1، يدعم 4G و WiFi و Bluetooth، موديل T5930، اللون برتقالي",
    nameEn:
      "V2 POS Terminal with Receipt Printer, Speaker, Camera and Barcode Scanner All in One Handheld PDA Printer / 5.45 HD Touchscreen - Android 7.1 System, Support 4G, WiFi and Bluetooth - T5930 orange",
    image: "/products/p (1).png",
    price: "425",
  },
  {
    id: 8,
    nameAr: "جهاز نقاط البيع المحمول SUNMI L2s Pro",
    nameEn: "SUNMI L2s Pro Smart Mobile Terminal",
    image: "/products/p (8).jpeg",
    price: "425",
  },
  {
    id: 2,
    nameAr:
      "جرين باكت 5G CPE E5 3600Mbps هوائي عالي الكسب 2.5Gbps منفذ إيثرنت يعمل مع جميع بطاقات SIM - E5-250MK",
    nameEn:
      "Greenpacket 5G CPE E5 - WiFi 6 - Up to 3600Mbps | High Gain Antenna 2.5Gbps Ethernet port | Support All Networks (STC,Mobily,Zain)-E5-250MK - Black",
    image: "/products/p (2).png",
    price: "225",
  },
  {
    id: 3,
    nameAr:
      "دي-لينك - إنترنت فائق السرعة عبر الألياف الضوئية | AX1800 واي فاي 6 يصل إلى ~574 ميجابت في الثانية على 2.4 جيجاهرتز + ~1200 ميجابت في الثانية على 5 جيجاهرتز | مودمات وأجهزة شبكة متوافقة مع VDSL2، الألعاب، DSL، NBN، أجهزة توجيه NBN للمنازل والمكاتب | DSL-X1852E",
    nameEn:
      "D-Link - Superfast Fiber Optic Internet | AX1800 Wi-Fi 6 up to ~574 Mbps on 2.4 GHz + ~1200 Mbps on 5 GHz | VDSL2, Gaming, DSL, NBN Compatible modems and Networking Devices, NBN routers for Home & Office | DSL-X1852E - Black",
    image: "/products/p (3).png",
    price: "165",
  },
  {
    id: 4,
    nameAr:
      "راوتر واي فاي CPE 5 H155 383 من زين، 3600 ميجابايت، يعمل على شبكة زين فقط احدث اصدار أبيض",
    nameEn:
      "Zowee Technology - CPE 5 Router 5G - UP to 3600Mbps Download/500Mbps Upload |WiFi 6 | High Gain Antenna 2.5Gbps Ethernet port | Supports Zain Network Only - H155-383 - White",
    image: "/products/p (4).png",
    price: "262",
  },
  {
    id: 5,
    nameAr:
      "نظام واي فاي ميس 3 AX3000 – نظام واي فاي 6 ميس لكامل المنزل، سرعة 3000 ميجابت في الثانية، تغطية 200م²، 6 منافذ جيجابت، تحكم أبوي - WS8100 V2 | أبيض",
    nameEn:
      "WiFi Mesh 3 AX3000 – Whole Home WiFi 6 Mesh System, 3000Mbps Speed, 200m² Coverage, 6 Gigabit Ports, Parental Control - WS8100 V2 | White",
    image: "/products/p (9).png",
    price: "285",
  },
  {
    id: 6,
    nameAr:
      "راوتر واي فاي ميني 4G مع بطارية 3000 مللي أمبير وعمر بطارية طويل | مع شاشة LCD | واي فاي 2.4GHz ، يصل إلى 150 ميجابت في الثانية - مايكرو USB | يدعم جميع الشبكات (STC، موبايلي، زين) | E5577s‑932 | أبيض",
    nameEn:
      "4G Mini Wifi Router With 3000 mAh battery and long battery life | With LCD screen | 2.4GHz Wi-Fi , Up to 150Mbps - Micro USB | Supports All Networks (STC, Mobily, Zain) | E5577s‑932 | White",
    image: "/products/p (6).png",
    price: "145",
  },
  {
    id: 7,
    nameAr:
      "جهاز توجيه 5G CPE 5 - أحدث إصدار من واي فاي 6 فائق السرعة من موبايلي - سرعة رفع تصل إلى 3600 ميجابت في الثانية يدعم شبكة موبايلي فقط - H155-383",
    nameEn:
      "5G CPE 5 Router - Latest Version of MOBILY SuperSpeed WiFi 6 - Upload Speed Up to 3600Mbps Supports MOBILY Network Only - H155-383 | White",
    image: "/products/p (7).png",
    price: "309",
  },
];
export default function ProductsSliderLight() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <section className="pt-0 pb-10  overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-blue-300 text-md tracking-widest font-medium">
              {isArabic ? "منتجات مميزة" : "Featured Products"}
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-2">
              {isArabic ? "أحدث المنتجات" : "Latest Products"}{" "}
            </h2>

            <div className="w-16 h-1 bg-blue-300 mt-2"></div>
          </div>

          {/* Button */}
          <a
            href="https://store.skyrocgroup.com/"
            className="
              px-6 py-2 rounded-2xl
              border border-gray-200
              text-gray-700
              hover:bg-gray-100
              transition
              text-md font-medium
            "
          >
            {isArabic ? "زور متجرنا" : "Visit Store"}
          </a>
        </div>

        {/* Slider */}
        <Swiper
          key={isArabic ? "rtl-session" : "ltr-session"}
          dir={isArabic ? "rtl" : "ltr"}
          onBeforeInit={(swiper) => {
            swiper.params.rtl = isArabic;
          }}
          modules={[Autoplay]}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          spaceBetween={10}
          breakpoints={{
            0: { slidesPerView: 1.2 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 5 },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="h-auto">
              <div
                className="
        bg-white
        border border-gray-100
        overflow-hidden
        flex flex-col
        hover:shadow-lg
        h-90
        transition
      "
              >
                {/* Image */}
                <div className="h-44 flex items-center justify-center bg-gray-50">
                  <Image
                    src={product.image}
                    alt={isArabic ? product.nameAr : product.nameEn}
                    width={300}
                    height={300}
                    className="object-contain h-40 w-full"
                  />
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1 justify-between text-right">
                  {/* Title */}
                  <h3 className="text-sm text-start text-gray-800 line-clamp-5 min-h-[40px]">
                    {isArabic ? product.nameAr : product.nameEn}
                  </h3>

                  <div className="flex items-center justify-between mt-4">
                    <span
                      dir={isArabic ? "rtl" : "ltr"}
                      className="text-md text-gray-900"
                    >
                      {isArabic ? "متوفر" : "In Stock"}
                    </span>

                    <a
                      href="https://store.skyrocgroup.com"
                      className="
              px-4 py-2
              rounded-full
              bg-black
              text-white
              text-md font-semibold
              hover:bg-black/80
              transition
            "
                    >
                      {isArabic ? "اشتري الآن" : "Buy Now"}
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
