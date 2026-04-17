"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaInstagram, FaTwitter, FaFacebookF } from "react-icons/fa";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ brandName = "AGRESSOV" }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C9A84C]/10 py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            className="text-white font-bold tracking-[0.3em] text-sm uppercase"
            whileHover={{ letterSpacing: "0.4em" }}
            transition={{ duration: 0.3 }}
          >
            {brandName}
          </motion.a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(({ label, href }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.3, duration: 0.4 }}
              >
                <a
                  href={href}
                  className="relative text-white/60 hover:text-[#C9A84C] text-xs tracking-[0.2em] uppercase transition-colors duration-300 group"
                >
                  {label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
                </a>
              </motion.li>
            ))}
          </ul>

          {/* Socials & CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-4 border-r border-[#C9A84C]/20 pr-6">
              {[
                { icon: <FaInstagram size={14} />, label: "Instagram" },
                { icon: <FaTwitter size={14} />, label: "Twitter" },
                { icon: <FaFacebookF size={14} />, label: "Facebook" },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-white/40 hover:text-[#C9A84C] hover:-translate-y-1 transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#C9A84C]/60 text-[#C9A84C] px-5 py-2 text-xs tracking-[0.2em] uppercase hover:bg-[#C9A84C] hover:text-black transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Book Now
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white/80 hover:text-[#C9A84C] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-[#0A0A0A] flex flex-col items-center justify-center gap-10 md:hidden"
          >
            {NAV_LINKS.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i + 0.1 }}
                onClick={() => setMenuOpen(false)}
                className="text-white/70 hover:text-[#C9A84C] text-2xl font-light tracking-[0.3em] uppercase transition-colors"
              >
                {label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => setMenuOpen(false)}
              className="mt-4 border border-[#C9A84C]/60 text-[#C9A84C] px-8 py-3 text-xs tracking-[0.25em] uppercase"
            >
              Book Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
