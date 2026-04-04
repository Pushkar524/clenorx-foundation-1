"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Archivo_Black } from "next/font/google";
import { BlurredStagger } from "@/components/ui/blurred-stagger-text";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function HeroSection() {
  const companyName = "ClenorX Foundation";

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-transparent pt-4 lg:pt-8">

      {/* ── Main grid ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-5rem)] flex items-start">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full pt-6 lg:pt-12 pb-12 lg:pb-0">

          {/* LEFT: Text content */}
          <div className="order-1 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mb-6 mt-0"
            >
              <BlurredStagger
                text={companyName}
                className={`${archivoBlack.className} text-[clamp(1.1rem,5.5vw,3.75rem)] leading-tight tracking-tight text-slate-900 dark:text-slate-50 [text-shadow:0_2px_10px_rgba(15,23,42,0.14)] whitespace-nowrap`}
              />
              <div className="w-24 h-1 rounded-full bg-orange-500/80 mt-4" />
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4 max-w-lg font-medium">
                Empowering children and communities through practical financial literacy.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold mt-5 dark:bg-orange-950/20 dark:border-orange-900/40 dark:text-orange-300">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                Not-for-Profit &middot; Karnataka, India
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-500 max-w-md leading-relaxed mb-8"
            >
              Your donation can make a difference in a child&apos;s life. Together, we can provide hope and support to children in need.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-12"
            >
              <a href="#donate" className="btn-pill btn-primary inline-flex items-center">
                <span>Donate Now</span>
              </a>
              <a href="#about" className="btn-pill btn-secondary inline-flex items-center">
                <span>Explore Programs</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT: Children image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="order-2 lg:order-2 relative flex items-center justify-center"
          >
            {/* Main image container */}
            <div className="relative w-full max-w-lg">
              {/* Large rounded card */}
              <div
                className="relative overflow-hidden shadow-2xl"
                style={{ borderRadius: "40% 60% 60% 40% / 40% 40% 60% 60%", minHeight: 420 }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&q=85"
                  alt="Rural children in village"
                  width={600}
                  height={520}
                  className="w-full h-[420px] sm:h-[500px] object-cover object-center"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Warm overlay at bottom */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(245,158,11,0.15) 0%, transparent 50%)" }}
                />
              </div>


            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
}
