"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MdApartment, MdLocationCity, MdBusinessCenter } from "react-icons/md";
import { BsHouseDoor, BsBuilding } from "react-icons/bs";
import { FaHotel } from "react-icons/fa";

const DEFAULT_SERVICES = [
  {
    icon: <BsHouseDoor size={28} />,
    title: "Residential Sales",
    description:
      "Exclusive listings of luxury homes, villas, and apartments in the most sought-after neighborhoods.",
  },
  {
    icon: <MdBusinessCenter size={28} />,
    title: "Commercial Real Estate",
    description:
      "Prime commercial spaces, office buildings, and retail properties for your business needs.",
  },
  {
    icon: <FaHotel size={28} />,
    title: "Hospitality & Hotels",
    description:
      "World-class hospitality properties and hotel management solutions for discerning investors.",
  },
  {
    icon: <BsBuilding size={28} />,
    title: "Property Development",
    description:
      "End-to-end development services from land acquisition through construction to handover.",
  },
  {
    icon: <MdLocationCity size={28} />,
    title: "Urban Planning",
    description:
      "Strategic urban development solutions creating vibrant, sustainable communities of the future.",
  },
  {
    icon: <MdApartment size={28} />,
    title: "Property Management",
    description:
      "Comprehensive management of your real estate portfolio to maximise returns and value.",
  },
];

export default function Services({ services = DEFAULT_SERVICES }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="bg-[#0D0D0D] py-24 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="mb-16 relative">
          <span className="absolute -top-4 left-0 text-6xl lg:text-8xl font-black text-white/[0.025] uppercase tracking-widest select-none pointer-events-none">
            Services
          </span>
          <div className="flex items-end justify-between">
            <div>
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
                Our Services
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:block text-white/35 text-sm max-w-xs text-right"
            >
              Delivering excellence across every facet of real estate and hospitality.
            </motion.p>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 + 0.2 }}
              className="group bg-[#0D0D0D] p-10 hover:bg-[#111] transition-all duration-300 hover:-translate-y-2 cursor-default relative overflow-hidden shadow-none hover:shadow-2xl hover:shadow-[#C9A84C]/5"
            >
              {/* Gold corner accent on hover */}
              <div className="absolute top-0 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-500" />
              <div className="absolute top-0 left-0 w-px h-0 bg-[#C9A84C] group-hover:h-full transition-all duration-500 delay-100" />

              {/* Icon */}
              <div className="text-[#C9A84C]/60 group-hover:text-[#C9A84C] mb-6 origin-left transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 w-max">
                {service.icon}
              </div>

              {/* Number */}
              <div className="absolute top-8 right-8 font-mono text-white/[0.04] text-5xl font-black select-none">
                {String(i + 1).padStart(2, "0")}
              </div>

              <h3 className="text-white text-base font-semibold tracking-wide mb-4 group-hover:text-[#C9A84C] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{service.description}</p>

              {/* Arrow */}
              <div className="mt-8 flex items-center gap-2 text-[#C9A84C]/0 group-hover:text-[#C9A84C] text-xs tracking-widest uppercase transition-all duration-300 translate-x-0 group-hover:translate-x-2">
                <span>Learn more</span>
                <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
