"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MdZoomIn } from "react-icons/md";
import { BsArrowRight } from "react-icons/bs";

const DEFAULT_PROJECTS = [
  {
    id: "01",
    title: "Square Project",
    location: "Dreamland",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
  },
  {
    id: "02",
    title: "Square Project",
    location: "Dreamland",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
  },
  {
    id: "03",
    title: "Square Project",
    location: "Dreamland",
    category: "Luxury Villa",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: "04",
    title: "Square Project",
    location: "Dreamland",
    category: "Penthouse",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
];

const FILTERS = ["All", "Residential", "Commercial", "Luxury Villa", "Penthouse"];

export default function Projects({ projects = DEFAULT_PROJECTS }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [hovered, setHovered] = useState(null);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" ref={ref} className="bg-[#0A0A0A] py-24 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Section header */}
        <div className="text-center mb-16 relative">
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl lg:text-9xl font-black text-white/[0.025] uppercase tracking-widest whitespace-nowrap select-none pointer-events-none">
            Projects
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-8 h-px bg-[#C9A84C] mx-auto mb-6 origin-left"
          />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative text-[#C9A84C] text-3xl lg:text-4xl font-bold tracking-widest uppercase"
          >
            Projects
          </motion.h2>
        </div>

        {/* Filter pills */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: { staggerChildren: 0.1, delayChildren: 0.3 }
            }
          }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {FILTERS.map((f) => (
            <motion.button
              key={f}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-300 border ${
                activeFilter === f
                  ? "bg-[#C9A84C] text-black border-[#C9A84C]"
                  : "border-white/15 text-white/50 hover:border-[#C9A84C]/50 hover:text-[#C9A84C]"
              }`}
            >
              {f}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0"
        >
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, rotateX: -15, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                className="relative group overflow-hidden cursor-pointer rounded-sm"
                style={{ height: "480px", perspective: 1200 }}
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />

                {/* Default overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Hover overlay */}
                <motion.div
                  initial={false}
                  animate={{ opacity: hovered === project.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-black/60"
                />

                {/* Project number top */}
                <div className="absolute top-6 left-6 z-10">
                  <span className="text-[#C9A84C] text-sm font-mono tracking-wider">{project.id}</span>
                </div>

                {/* Content bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <h3 className="text-white text-lg font-semibold mb-1">{project.title}</h3>
                  <p className="text-white/50 text-xs tracking-[0.15em] uppercase">{project.category}</p>
                </div>

                {/* Hover: Location tag (vertical) */}
                <div
                  className="absolute right-4 bottom-0 z-10 text-white/30 text-[10px] tracking-[0.3em] uppercase"
                  style={{ writingMode: "vertical-rl", paddingBottom: "1.5rem" }}
                >
                  {project.location} —
                </div>

                {/* Hover: Zoom button */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: hovered === project.id ? 1 : 0,
                    scale: hovered === project.id ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex items-center justify-center z-20"
                >
                  <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center text-white backdrop-blur-sm bg-white/10">
                    <MdZoomIn size={22} />
                  </div>
                </motion.div>

                {/* Gold bottom border on hover */}
                <motion.div
                  initial={false}
                  animate={{ scaleX: hovered === project.id ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A84C] origin-left z-20"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-14"
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 text-[#C9A84C] text-xs tracking-[0.25em] uppercase group border border-[#C9A84C]/30 px-8 py-4 hover:bg-[#C9A84C] hover:text-black transition-all duration-300"
          >
            View All Projects
            <BsArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
