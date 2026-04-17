"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { HiOutlineEmojiHappy } from "react-icons/hi";
import { MdApartment } from "react-icons/md";

const DEFAULT_STATS = [
  { icon: <HiOutlineEmojiHappy size={32} />, value: "1000", label: "Room allotted" },
  { icon: <MdApartment size={32} />, value: "12", label: "Buildings" },
];

const DEFAULT_CONTENT = {
  title: "About Us",
  paragraphs: [
    "A Union of Agressov Group & Abbott Hotels. Both have been pioneers from almost 3 decades in Real Estate & Hospitality respectively. They have left a benchmark in their own fields & now have joined hands to make an alliance.",
    "United Emperors is a perfect consolidation of Real Estate & Hospitality industry.",
  ],
  image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80",
  tagline: "And your happiness. Priceless...",
};

export default function About({ stats = DEFAULT_STATS, content = DEFAULT_CONTENT }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  });

  const springUp = (delay = 0) => ({
    initial: { opacity: 0, y: 40, scale: 0.9 },
    animate: inView ? { opacity: 1, y: 0, scale: 1 } : {},
    transition: { type: "spring", stiffness: 100, damping: 15, delay },
  });

  return (
    <section id="about" ref={ref} className="bg-[#0D0D0D] py-24 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Top grid: text + image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left: text */}
          <div>
            {/* Ghost large title */}
            <div className="relative mb-8">
              <span className="absolute -top-6 left-0 text-6xl lg:text-8xl font-black text-white/[0.03] uppercase tracking-widest select-none pointer-events-none">
                {content.title}
              </span>
              <motion.h2
                {...fadeUp(0)}
                className="relative text-[#C9A84C] text-3xl lg:text-4xl font-bold tracking-widest uppercase"
              >
                {content.title}
              </motion.h2>
            </div>

            <div className="space-y-5 mb-10">
              {content.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  {...fadeUp(0.15 * i + 0.1)}
                  className="text-white/55 text-sm lg:text-base leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <motion.a
              {...fadeUp(0.4)}
              href="#projects"
              className="inline-flex items-center gap-3 text-[#C9A84C] text-sm tracking-widest uppercase group"
            >
              Learn more
              <BsArrowRight
                size={16}
                className="group-hover:translate-x-2 transition-transform duration-300"
              />
            </motion.a>
          </div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Gold border accent */}
            <div className="absolute -top-4 -right-4 w-full h-full border border-[#C9A84C]/20 z-0" />
            <div className="relative z-10 overflow-hidden">
              <motion.div
                initial={{ scale: 1.3 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-80 lg:h-[420px] relative"
              >
                <Image
                  src={content.image}
                  alt="About Us"
                  fill
                  className="object-cover"
                />
              </motion.div>
              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <div className="border-t border-white/10 pt-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 items-center">
            {stats.map(({ icon, value, label }, i) => (
              <motion.div
                key={label}
                {...springUp(0.1 * i + 0.3)}
                className="flex items-center gap-5 group"
              >
                <div className="text-white/70 group-hover:text-[#C9A84C] transition-colors duration-300">
                  {icon}
                </div>
                <div>
                  <div className="text-white text-3xl font-black tracking-tight">{value}</div>
                  <div className="text-white/40 text-xs tracking-[0.15em] uppercase mt-1">{label}</div>
                </div>
              </motion.div>
            ))}

            {/* Tagline */}
            <motion.div
              {...fadeUp(0.5)}
              className="sm:col-span-1 border-l border-white/10 pl-8 hidden sm:block"
            >
              <p className="text-white/70 text-lg lg:text-xl font-light italic leading-snug">
                {content.tagline}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
