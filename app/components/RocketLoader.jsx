"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
          }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] bg-white flex items-center justify-center overflow-hidden"
        >
          {/* Soft Glow */}
          {/* <div className="absolute w-[350px] h-[350px] bg-blue-200/40 blur-3xl rounded-full" /> */}

          {/* Logo Animation */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.6,
              rotate: -180,
            }}
            animate={{
              opacity: 1,
              rotate: 0,
              scale: [1, 1.08, 1],
            }}
            transition={{
              rotate: {
                duration: 1,
                ease: "easeOut",
              },
              opacity: {
                duration: 0.5,
              },
              scale: {
                delay: 1,
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="relative z-10"
          >
            <Image
              src="/images/logo.png"
              alt="Sky Rocket Logo"
              width={250}
              height={250}
              priority
              className="object-contain drop-shadow-[0_0_35px_rgba(59,130,246,0.35)]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
