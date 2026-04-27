"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import {
  MapPin,
  Mail,
  Phone,
  BookOpen,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const aboutLinks = [
  "About Us",
  "Founders",
  "Principal Desk",
  "Gallery",
  "Events",
];

const helpLinks = [
  "Admissions",
  "Fee Structure",
  "Scholarships",
  "Careers",
  "Blogs",
];

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-white overflow-hidden -mt-1">
      {/* TOP CONTINUATION FROM MEDIA SECTION */}
      <div className="relative h-28 bg-gradient-to-b from-slate-900 via-slate-950 to-black overflow-hidden">
        {/* Glow */}
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute left-20 top-6 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"
        />

        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute right-20 bottom-0 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"
        />

        {/* Curve */}
        <svg
          viewBox="0 0 1440 220"
          className="absolute bottom-0 w-full"
        >
          <path
            fill="#020617"
            d="M0,96L80,106.7C160,117,320,139,480,144C640,149,800,139,960,122.7C1120,107,1280,85,1360,74.7L1440,64L1440,220L0,220Z"
          />
        </svg>
      </div>

      {/* MAP */}
      <section className="relative bg-black">
        <div className="h-[420px] w-full">
          <iframe
            title="Udaan World School Map"
            src="https://www.google.com/maps?q=Baheri%20Bareilly%20UP%20243201&output=embed"
            className="w-full h-full grayscale-[0.15]"
            loading="lazy"
          />
        </div>

        {/* CONNECT BOX */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-20">
          <Reveal>
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-[#f8fafc]/95 backdrop-blur-xl rounded-2xl border-t-4 border-cyan-500 px-8 md:px-14 py-10 shadow-[0_35px_80px_rgba(0,0,0,0.28)] relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:14px_14px]" />

              <div className="relative flex flex-col lg:flex-row items-center gap-8 justify-between">
                <div className="flex items-center gap-6 w-full">
                  <h2 className="text-black text-3xl md:text-5xl font-light whitespace-nowrap">
                    Connect with{" "}
                    <span className="font-black">
                      social media
                    </span>
                  </h2>

                  <div className="hidden lg:block h-[1px] bg-black/20 w-full" />
                </div>

                <div className="flex gap-4">
                  {[FaFacebookF, FaInstagram, FaLinkedinIn].map(
                    (Icon, i) => (
                      <motion.a
                        key={i}
                        href="#"
                        whileHover={{
                          y: -6,
                          scale: 1.08,
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="w-14 h-14 rounded-full bg-cyan-500 text-white flex items-center justify-center shadow-xl"
                      >
                        <Icon size={20} />
                      </motion.a>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER BODY */}
      <section className="pt-36 pb-8 bg-slate-950 relative">
        {/* Glow */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
          }}
          className="absolute left-10 bottom-10 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full"
        />

        <div className="containerx relative z-10">
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-12">
            {/* LOGO */}
            <Reveal>
              <div>
                <div className="bg-white p-5 rounded-xl inline-block shadow-xl">
                  <h2 className="text-4xl font-black text-cyan-600">
                    UDAAN
                  </h2>
                  <p className="text-black font-bold text-lg">
                    WORLD SCHOOL
                  </p>
                </div>

                <p className="text-white/80 mt-6 leading-7">
                  Udaan World School delivers modern
                  education with discipline, values,
                  innovation and overall personality
                  growth for future leaders.
                </p>
              </div>
            </Reveal>

            {/* ABOUT */}
            <Reveal delay={0.1}>
              <div>
                <h3 className="text-2xl font-bold">
                  About Us
                </h3>
                <div className="w-14 h-[2px] bg-cyan-400 mt-4 mb-6" />

                <div className="space-y-4">
                  {aboutLinks.map((item) => (
                    <motion.a
                      key={item}
                      href="#"
                      whileHover={{ x: 8 }}
                      className="flex gap-3 text-white/80 hover:text-cyan-300"
                    >
                      <BookOpen
                        size={16}
                        className="text-cyan-400 mt-1"
                      />
                      {item}
                    </motion.a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* LINKS */}
            <Reveal delay={0.2}>
              <div>
                <h3 className="text-2xl font-bold">
                  Helpful Links
                </h3>
                <div className="w-14 h-[2px] bg-cyan-400 mt-4 mb-6" />

                <div className="space-y-4">
                  {helpLinks.map((item) => (
                    <motion.a
                      key={item}
                      href="#"
                      whileHover={{ x: 8 }}
                      className="flex gap-3 text-white/80 hover:text-cyan-300"
                    >
                      <BookOpen
                        size={16}
                        className="text-cyan-400 mt-1"
                      />
                      {item}
                    </motion.a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* CONTACT */}
            <Reveal delay={0.3}>
              <div>
                <h3 className="text-2xl font-bold">
                  Get in touch
                </h3>
                <div className="w-14 h-[2px] bg-cyan-400 mt-4 mb-6" />

                <div className="space-y-5 text-white/80">
                  <div className="flex gap-3">
                    <MapPin
                      size={18}
                      className="text-cyan-400 mt-1 shrink-0"
                    />
                    <p>
                      Tewari's Richolla Farm,
                      Baheri Bareilly,
                      UP 243201
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Mail
                      size={18}
                      className="text-cyan-400 mt-1 shrink-0"
                    />
                    <p>
                      info@udaanworldschool.com
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Phone
                      size={18}
                      className="text-cyan-400 mt-1 shrink-0"
                    />
                    <p>+91-8650105946</p>
                  </div>

                  <div className="flex gap-3">
                    <Phone
                      size={18}
                      className="text-cyan-400 mt-1 shrink-0"
                    />
                    <p>+91-7351171361</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* BOTTOM */}
          <Reveal delay={0.4}>
            <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row justify-between gap-4 text-sm text-white/60">
              <p>
                Copyright © 2026 Udaan World School.
                All rights reserved.
              </p>

              <div className="flex gap-5">
                <a href="#">Terms of Service</a>
                <a href="#">Privacy Policy</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </footer>
  );
}