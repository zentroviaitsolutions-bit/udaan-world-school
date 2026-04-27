"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  Menu,
  X,
  ChevronDown,
  MapPin,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

/*
Dynamic Notice:
Later admin panel can update:
localStorage.setItem("school_notice","Your new notice text")
*/

const defaultNotice =
  "Admissions Open 2026 • Limited Seats Available • Smart Classes • Hostel Facility • Apply Now";

const menus = [
  {
    name: "About Us",
    slug: "/about",
    items: [
      {
        label: "About School",
        href: "/about",
      },
      {
        label: "Founders",
        href: "/founders",
      },
      {
        label: "Chairman Message",
        href: "/chairman-message",
      },
      {
        label: "Principal Desk",
        href: "/principal-desk",
      },
      {
        label: "Senior Leader Team",
        href: "/leader-team",
      },
      {
        label: "Mandatory Public Disclosure",
        href: "/mandatory-disclosure",
      },
      {
        label: "Events",
        href: "/events",
      },
    ],
  },
  {
    name: "Admissions",
    slug: "/admissions",
    items: [
      {
        label: "Admission Procedure",
        href: "/admissions/admission-procedure",
      },
      {
        label: "Fee Structure",
        href: "/admissions/fees",
      },
      {
        label: "Scholarships",
        href: "/admissions/scholarships",
      },
      {
        label: "Admission Enquiry",
        href: "/admissions/enquiry",
      },
    ],
  },
  {
    name: "Academics",
    slug: "/academics",
    items: [
      {
        label: "Curriculum",
        href: "/academics/curriculum",
      },
      {
        label: "Results",
        href: "/academics/results",
      },
      {
        label: "Smart Classes",
        href: "/academics/smart-classes",
      },
      {
        label: "Labs",
        href: "/academics/labs",
      },
    ],
  },
  {
    name: "Facilities",
    slug: "/facilities",
    items: [
      {
        label: "Sports Facilities",
        href: "/facilities/sports",
      },
      {
        label: "Library",
        href: "/facilities/library",
      },
      {
        label: "Swimming Pool",
        href: "/facilities/swimming",
      },
      {
        label: "Transport",
        href: "/facilities/transport",
      },
      {
        label: "Hostel",
        href: "/facilities/hostel",
      },
      {
        label: "Cafeteria",
        href: "/facilities/cafeteria",
      },
    ],
  },
  {
    name: "Gallery",
    slug: "/gallery",
    items: [
      {
        label: "Photo Gallery",
        href: "/gallery/photos",
      },
      {
        label: "Video Gallery",
        href: "/gallery/videos",
      },
      {
        label: "Events Gallery",
        href: "/gallery/events",
      },
    ],
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] =
    useState<string | null>(null);
  const [notice, setNotice] =
    useState(defaultNotice);

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);

    const saved =
      typeof window !== "undefined"
        ? localStorage.getItem(
            "school_notice"
          )
        : null;

    if (saved) setNotice(saved);

    return () =>
      window.removeEventListener(
        "scroll",
        onScroll
      );
  }, []);

  return (
    <>
      {/* NOTICE BAR */}
      <div className="relative overflow-hidden bg-gradient-to-r from-cyan-600 via-blue-700 to-cyan-600 text-white h-10 flex items-center border-b border-white/10">
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="whitespace-nowrap font-semibold text-sm flex"
        >
          <span className="px-8">
            {notice}
          </span>
          <span className="px-8">
            {notice}
          </span>
          <span className="px-8">
            {notice}
          </span>
          <span className="px-8">
            {notice}
          </span>
        </motion.div>
      </div>

      {/* TOP BAR */}
      <section className="hidden md:block bg-slate-950 text-white border-b border-white/10">
        <div className="containerx py-3 flex justify-between items-center text-sm">
          <div className="flex gap-6 items-center">
            <a
              href="tel:+918650105946"
              className="flex gap-2 items-center hover:text-cyan-300"
            >
              <Phone
                size={15}
                className="text-cyan-400"
              />
              +91 86501 05946
            </a>

            <a
              href="mailto:info@udaanworldschool.com"
              className="flex gap-2 items-center hover:text-cyan-300"
            >
              <Mail
                size={15}
                className="text-cyan-400"
              />
              info@udaanworldschool.com
            </a>

            <div className="hidden xl:flex gap-2 items-center text-white/70">
              <MapPin
                size={15}
                className="text-cyan-400"
              />
              Baheri Bareilly, UP
            </div>
          </div>

          <div className="flex gap-2">
            {[
              FaFacebookF,
              FaInstagram,
              FaLinkedinIn,
              FaYoutube,
            ].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{
                  y: -3,
                  scale: 1.08,
                }}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyan-500"
              >
                <Icon size={13} />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* NAVBAR */}
      <header className="sticky top-0 z-[999]">
        <div
          className={`transition-all duration-300 ${
            scrolled
              ? "backdrop-blur-xl shadow-2xl"
              : ""
          }`}
        >
          <div className="containerx py-3">
            <div className="rounded-2xl border border-white/20 bg-gradient-to-r from-slate-50 via-cyan-50 to-blue-100 shadow-xl px-5 py-3">
              <div className="flex items-center justify-between gap-5">
                {/* Logo */}
                <a
                  href="/"
                  className="flex items-center gap-3"
                >
                  <div className="w-14 h-14 rounded-xl bg-white p-1 shadow-lg overflow-hidden">
                    <img
                      src="/logo.jpg"
                      alt="logo"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div>
                    <h1 className="text-xl md:text-2xl font-black text-slate-900">
                      UDAAN
                    </h1>
                    <p className="text-[11px] tracking-[2px] font-bold text-cyan-700">
                      WORLD SCHOOL
                    </p>
                  </div>
                </a>

                {/* DESKTOP */}
                <nav className="hidden xl:flex items-center gap-7 font-semibold text-slate-700">
                  <a href="/">
                    Home
                  </a>

                  {menus.map(
                    (menu) => (
                      <div
                        key={menu.name}
                        className="relative"
                        onMouseEnter={() =>
                          setActiveMenu(
                            menu.name
                          )
                        }
                        onMouseLeave={() =>
                          setActiveMenu(
                            null
                          )
                        }
                      >
                        <button className="flex items-center gap-1 hover:text-cyan-600">
                          {menu.name}
                          <ChevronDown
                            size={16}
                          />
                        </button>

                        <AnimatePresence>
                          {activeMenu ===
                            menu.name && (
                            <motion.div
                              initial={{
                                opacity: 0,
                                y: 10,
                              }}
                              animate={{
                                opacity: 1,
                                y: 0,
                              }}
                              exit={{
                                opacity: 0,
                                y: 10,
                              }}
                              className="absolute left-0 top-full mt-5 w-80 rounded-3xl bg-white shadow-2xl p-6 border"
                            >
                              <div className="space-y-4">
                                {menu.items.map(
                                  (
                                    item
                                  ) => (
                                    <a
                                      key={
                                        item.label
                                      }
                                      href={
                                        item.href
                                      }
                                      className="block text-lg font-semibold text-slate-700 hover:text-cyan-600"
                                    >
                                      {
                                        item.label
                                      }
                                    </a>
                                  )
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  )}

                  <a href="/careers">
                    Careers
                  </a>
                  <a href="/blogs">
                    Blogs
                  </a>
                  <a href="/contact">
                    Contact
                  </a>
                </nav>

                {/* CTA */}
                <a
                  href="/admissions/enquiry"
                  className="hidden md:inline-flex px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl hover:-translate-y-1 transition"
                >
                  Apply Now
                </a>

                {/* MOBILE BTN */}
                <button
                  onClick={() =>
                    setOpen(!open)
                  }
                  className="xl:hidden text-slate-900"
                >
                  {open ? (
                    <X size={28} />
                  ) : (
                    <Menu size={28} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{
                opacity: 0,
                x: 80,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: 80,
              }}
              transition={{
                duration: 0.3,
              }}
              className="xl:hidden fixed inset-0 z-[999] bg-black/50"
            >
              <div className="ml-auto h-full w-[88%] max-w-sm bg-white shadow-2xl overflow-y-auto p-5">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-slate-900">
                    Menu
                  </h3>

                  <button
                    onClick={() =>
                      setOpen(false)
                    }
                  >
                    <X size={28} />
                  </button>
                </div>

                <div className="space-y-4 text-slate-900">
                  <a
                    href="/"
                    className="block font-semibold"
                  >
                    Home
                  </a>

                  {menus.map(
                    (menu) => (
                      <details
                        key={
                          menu.name
                        }
                      >
                        <summary className="cursor-pointer font-semibold py-2">
                          {
                            menu.name
                          }
                        </summary>

                        <div className="pl-3 pt-2 pb-2 space-y-3 text-slate-600">
                          {menu.items.map(
                            (
                              item
                            ) => (
                              <a
                                key={
                                  item.label
                                }
                                href={
                                  item.href
                                }
                                className="block"
                              >
                                {
                                  item.label
                                }
                              </a>
                            )
                          )}
                        </div>
                      </details>
                    )
                  )}

                  <a
                    href="/careers"
                    className="block font-semibold"
                  >
                    Careers
                  </a>

                  <a
                    href="/blogs"
                    className="block font-semibold"
                  >
                    Blogs
                  </a>

                  <a
                    href="/contact"
                    className="block font-semibold"
                  >
                    Contact
                  </a>

                  <a
                    href="/admissions/enquiry"
                    className="block text-center mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold"
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}