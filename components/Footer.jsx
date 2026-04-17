"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const DEFAULT_FOOTER = {
  brandName: "Agressov",
  brandSub: "Group",
  tagline: "All Right Reserved 2026",
  links: [
    { label: "Site Map", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
  credit: "Designed & Developed by Qwantom Technologies",
};

export default function Footer({ data = DEFAULT_FOOTER }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="bg-[#080808] border-t border-white/5 py-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-6 lg:px-16"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <p className="text-white font-bold text-lg tracking-[0.15em] leading-tight">
              {data.brandName}
            </p>
            <p className="text-white font-bold text-lg tracking-[0.15em]">{data.brandSub}</p>
            <p className="text-white/25 text-[10px] tracking-wider mt-1">{data.tagline}</p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {data.links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-white/35 hover:text-[#C9A84C] text-xs tracking-[0.15em] transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Credit */}
          <p className="text-white/20 text-[10px] tracking-wide text-center sm:text-right">
            <span className="text-[#C9A84C]/50 mr-1">{"</>"}</span>
            {data.credit}
          </p>
        </div>

        {/* Bottom gold line */}
        <div className="mt-8 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />
      </motion.div>
    </footer>
  );
}
