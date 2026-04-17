"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiArrowNarrowLeft, HiArrowNarrowRight } from "react-icons/hi";
import { MdLocationOn, MdPhone, MdEmail } from "react-icons/md";

const DEFAULT_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80",
    tagline: "WITH YOU.",
    tagline2: "ALWAYS",
    sub: "Premium Real Estate & Hospitality",
  },
  {
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80",
    tagline: "FIND YOUR",
    tagline2: "DREAM HOME",
    sub: "Luxury Properties in Prime Locations",
  },
  {
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80",
    tagline: "LIVE THE",
    tagline2: "LUXURY LIFE",
    sub: "Exclusive Developments Worldwide",
  },
];

const CONTACT_BAR = {
  address: "Dreamland, Abc State.",
  phone: "000 - XX89G8XX / XXXX 21 9200",
  email: "info@mymail.com",
};

export default function Hero({
  slides = DEFAULT_SLIDES,
  contactBar = CONTACT_BAR,
}) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const go = (dir) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + slides.length) % slides.length);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => go(1), 6000);
    return () => clearInterval(timerRef.current);
  }, [current]);

  const variants = {
    enter: (d) => ({ x: d > 0 ? "8%" : "-8%", opacity: 0, scale: 1.04 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d) => ({ x: d > 0 ? "-8%" : "8%", opacity: 0, scale: 0.97 }),
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-[#0A0A0A]">
      {/* Slide background */}
      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 10, ease: "linear" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 lg:px-24 xl:px-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            {/* Accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-12 h-px bg-[#C9A84C] mb-8 origin-left"
            />
            <p className="text-[#C9A84C] text-xs tracking-[0.35em] uppercase mb-4">
              {slides[current].sub}
            </p>
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
              className="text-white font-black leading-none tracking-tight"
            >
              <motion.span 
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="block text-5xl lg:text-7xl xl:text-8xl"
              >
                {slides[current].tagline}
              </motion.span>
              <motion.span 
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="block text-5xl lg:text-7xl xl:text-8xl text-[#C9A84C]"
              >
                {slides[current].tagline2}
              </motion.span>
            </motion.h1>

            <motion.a
              href="#contact"
              className="mt-10 inline-flex items-center gap-3 bg-[#C9A84C] text-black px-8 py-4 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-white transition-colors duration-300 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Book Now
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </motion.a>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-24 right-8 lg:right-16 z-20 flex items-center gap-4">
        <button
          onClick={() => go(-1)}
          className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
        >
          <HiArrowNarrowLeft size={16} />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`h-px transition-all duration-500 ${i === current ? "w-8 bg-[#C9A84C]" : "w-3 bg-white/30"}`}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
        >
          <HiArrowNarrowRight size={16} />
        </button>
      </div>

      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-black/60 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-3 flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-4 sm:gap-10">
          {[
            { icon: <MdLocationOn size={13} />, text: contactBar.address },
            { icon: <MdPhone size={13} />, text: contactBar.phone },
            { icon: <MdEmail size={13} />, text: contactBar.email },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-white/50 text-xs tracking-wide">
              <span className="text-[#C9A84C]">{icon}</span>
              {text}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
