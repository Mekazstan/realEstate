import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { HiOutlineEmojiHappy } from "react-icons/hi";
import { MdApartment } from "react-icons/md";
import { FaFacebookF, FaTwitter, FaTelegram, FaInstagram } from "react-icons/fa";
import { IoAt } from "react-icons/io5";

// ── Per-client config ──────────────────────────────────────────────────────
// Edit only this object when pitching to a new company.
// All components read from here — zero other changes needed.

const CLIENT = {
  brandName: "AGRESSOV",                     // shown in Navbar

  hero: {
    slides: [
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
    ],
    contactBar: {
      address: "Dreamland, Abc State.",
      phone: "000 - XX89G8XX / XXXX 21 9200",
      email: "info@mymail.com",
    },
  },

  about: {
    title: "About Us",
    paragraphs: [
      "A Union of Agressov Group & Abbott Hotels. Both have been pioneers from almost 3 decades in Real Estate & Hospitality respectively. They have left a benchmark in their own fields & now have joined hands to make an alliance.",
      "United Emperors is a perfect consolidation of Real Estate & Hospitality industry.",
    ],
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80",
    tagline: "And your happiness. Priceless...",
  },

  stats: [
    { icon: <HiOutlineEmojiHappy size={32} />, value: "1000", label: "Rooms Allotted" },
    { icon: <MdApartment size={32} />, value: "12", label: "Buildings" },
  ],

  projects: [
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
  ],

  contact: {
    phone: "000- XXX14120 / 000 - XXXX4144",
    address: "8th floor, The Affaires, XYZ Beach road, Dreamland, Fantasy Land, Unknown - 000 000.",
    socials: [
      { icon: <FaFacebookF size={14} />, label: "Facebook", href: "#" },
      { icon: <FaTwitter size={14} />, label: "Twitter", href: "#" },
      { icon: <FaTelegram size={14} />, label: "Telegram", href: "#" },
      { icon: <FaInstagram size={14} />, label: "Instagram", href: "#" },
      { icon: <IoAt size={14} />, label: "Email", href: "#" },
    ],
  },

  footer: {
    brandName: "Agressov",
    brandSub: "Group",
    tagline: "All Right Reserved 2026",
    links: [
      { label: "Site Map", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
    credit: "Designed & Developed by Your Agency",
  },
};
// ───────────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main className="bg-[#0A0A0A] min-h-screen">
      <Navbar brandName={CLIENT.brandName} />
      <Hero slides={CLIENT.hero.slides} contactBar={CLIENT.hero.contactBar} />
      <About content={CLIENT.about} stats={CLIENT.stats} />
      <Projects projects={CLIENT.projects} />
      <Services />
      <Contact contact={CLIENT.contact} />
      <Footer data={CLIENT.footer} />
    </main>
  );
}
