"use client";

import { Fragment } from "react";

const partners = [
  "DELL",
  "HP",
  "ASUS",
  "MICROSOFT",
  "KINGSTON",
  "CANON",
  "EPSON",
  "LENOVO",
  "BENQ",
  "VMWARE",
  "KASPERSKY",
  "WD",
  "GIGABYTE",
  "CISCO",
  "ADOBE",
  "NOKIA",
  "LG",
  "ACER",
  "HUAWEI",
  "SAMSUNG",
  "GOOGLE CLOUD",
  "APPLE",
  "NVIDIA",
  "MSI",
  "HIKVISION",
  "EZVIZ",
  "AMAZON",
  "BASEUS",
  "ANKER",
  "XIAOMI",
  "TP-LINK",
];

function Half() {
  return (
    <div dir="ltr" className="flex mt-[-2] items-center gap-12 px-6">
      {partners.map((name, i) => (
        <Fragment key={name}>
          <span className="md:text-3xl  tracking-wide text-gray-400 whitespace-nowrap cursor-default transition-colors duration-200 hover:text-blue-500">
            {name}
          </span>
          {i < partners.length - 1 && (
            <span className="w-1 h-1 rounded-full bg-gray-200 shrink-0" />
          )}
        </Fragment>
      ))}
    </div>
  );
}

export default function PartnersSection() {
  return (
    <section
      dir="ltr"
      className="w-full py-10   dark:bg-gray-950 mt-[-2]   border-gray-100 overflow-hidden relative "
    >
      
      {/* <p className="text-center text-[22px] tracking-[0.3em] text-gray-400 font-medium mb-6">
        OUR TRUSTED PARTNERS
      </p> */}

      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-54 bg-linear-to-r from-white  to-transparent z-10 dark:bg-linear-to-r dark:from-[#020617]  dark:to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-54 bg-gradient-to-l from-white   to-transparent z-10 dark:bg-linear-to-r dark:from-[#020617]  dark:to-transparent" />

      {/* Marquee track — two identical halves, animation shifts by -50% then loops */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <Half />
        <Half />
      </div>
    </section>
  );
}
