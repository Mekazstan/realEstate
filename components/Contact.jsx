"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaFacebookF, FaTwitter, FaTelegram, FaInstagram,
} from "react-icons/fa";
import { MdPhone, MdLocationOn } from "react-icons/md";
import { IoAt } from "react-icons/io5";

const DEFAULT_CONTACT = {
  phone: "000- XXX14120 / 000 - XXXX4144",
  address: "8th floor, The Affaires, XYZ Beach road, Dreamland, Fantasy Land, Unknown - 000 000.",
  socials: [
    { icon: <FaFacebookF size={14} />, href: "#", label: "Facebook" },
    { icon: <FaTwitter size={14} />, href: "#", label: "Twitter" },
    { icon: <FaTelegram size={14} />, href: "#", label: "Telegram" },
    { icon: <FaInstagram size={14} />, href: "#", label: "Instagram" },
    { icon: <IoAt size={14} />, href: "#", label: "Email" },
  ],
};

export default function Contact({ contact = DEFAULT_CONTACT }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState({ name: "", email: "", telephone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", telephone: "", message: "" });
  };

  const inputCls =
    "w-full bg-transparent border border-white/10 text-white/70 text-xs tracking-wide px-4 py-3 placeholder-white/25 focus:outline-none focus:border-[#C9A84C]/60 transition-colors duration-300";

  return (
    <section id="contact" ref={ref} className="bg-[#0A0A0A] py-24 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Section header */}
        <div className="mb-16 relative">
          <span className="absolute -top-4 left-0 text-6xl lg:text-8xl font-black text-white/[0.025] uppercase tracking-widest select-none pointer-events-none">
            Contacts
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="w-8 h-px bg-[#C9A84C] mb-6 origin-left"
          />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#C9A84C] text-3xl lg:text-4xl font-bold tracking-widest uppercase"
          >
            Contacts
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Form */}
          <motion.form
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
            }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <motion.div variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                name="name"
                placeholder="Name"
                value={formState.name}
                onChange={handleChange}
                required
                className={inputCls}
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={formState.email}
                onChange={handleChange}
                required
                className={inputCls}
              />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                name="telephone"
                placeholder="Telephone"
                value={formState.telephone}
                onChange={handleChange}
                className={inputCls}
              />
              <textarea
                name="message"
                placeholder="Message"
                value={formState.message}
                onChange={handleChange}
                rows={4}
                required
                className={`${inputCls} resize-none`}
              />
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className="flex items-center gap-6">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#C9A84C] text-black px-10 py-3 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-white transition-colors duration-300"
              >
                {submitted ? "Sent ✓" : "Send"}
              </motion.button>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[#C9A84C] text-xs tracking-wide"
                >
                  Message received. We'll be in touch soon.
                </motion.p>
              )}
            </motion.div>
          </motion.form>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="text-[#C9A84C] mt-1">
                <MdPhone size={18} />
              </div>
              <div>
                <p className="text-white/30 text-xs tracking-[0.2em] uppercase mb-2">Phone</p>
                <p className="text-white/70 text-sm">{contact.phone}</p>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-start gap-4">
              <div className="text-[#C9A84C] mt-1">
                <IoAt size={18} />
              </div>
              <div>
                <p className="text-white/30 text-xs tracking-[0.2em] uppercase mb-3">Follow Us</p>
                <div className="flex items-center gap-3">
                  {contact.socials.map(({ icon, href, label }, i) => (
                    <motion.a
                      key={label}
                      href={href}
                      aria-label={label}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 + i * 0.1, type: "spring" }}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors duration-300"
                    >
                      {icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="text-[#C9A84C] mt-1">
                <MdLocationOn size={18} />
              </div>
              <div>
                <p className="text-white/30 text-xs tracking-[0.2em] uppercase mb-2">Address</p>
                <p className="text-white/70 text-sm leading-relaxed">{contact.address}</p>
              </div>
            </div>

            {/* Decorative gold line */}
            <div className="h-px bg-gradient-to-r from-[#C9A84C]/40 via-[#C9A84C]/10 to-transparent mt-6" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
