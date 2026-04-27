"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  ArrowRight,
  FileText,
} from "lucide-react";

export default function PromoSplitSection() {
  const [showSticky, setShowSticky] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const lastScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > 120) setHasScrolled(true);
      else setHasScrolled(false);

      if (Math.abs(current - lastScroll.current) > 2) {
        setShowSticky(false);

        if (timerRef.current) clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
          setShowSticky(true);
        }, 420);
      }

      lastScroll.current = current;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* SECTION */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-br from-[#0a5cff] via-[#0b63ff] to-[#003fc7]">
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* Glow Balls */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            x: [0, 18, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
          }}
          className="absolute top-10 left-10 w-72 h-72 rounded-full bg-cyan-300/20 blur-3xl"
        />

        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, -18, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-white/10 blur-3xl"
        />

        <div className="containerx relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="text-white">
            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
              }}
              className="text-5xl md:text-7xl font-black leading-tight"
            >
              Udaan <br />
              World School
            </motion.h2>

            {/* Animated Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25,
                duration: 0.8,
              }}
              className="mt-6 overflow-hidden"
            >
              <motion.p
                animate={{
                  y: [0, -4, 0],
                  opacity: [0.9, 1, 0.9],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-2xl md:text-3xl font-semibold text-cyan-200 tracking-wide"
              >
                A Place For Growth
              </motion.p>
            </motion.div>

            {/* Line Animation */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 140 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.45,
                duration: 0.8,
              }}
              className="h-[3px] bg-white/80 rounded-full mt-5"
            />

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.55,
                duration: 0.8,
              }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <motion.a
                whileHover={{
                  y: -6,
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.96 }}
                href="#"
                className="px-7 py-4 rounded-full bg-white text-blue-700 font-bold flex items-center gap-3 shadow-2xl"
              >
                <GraduationCap size={18} />
                New Admission
              </motion.a>

              <motion.a
                whileHover={{
                  y: -6,
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.96 }}
                href="#"
                className="px-7 py-4 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white font-bold flex items-center gap-3"
              >
                Prospectus
                <ArrowRight size={18} />
              </motion.a>

              <motion.a
                whileHover={{
                  y: -6,
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.96 }}
                href="#"
                className="px-7 py-4 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white font-bold flex items-center gap-3"
              >
                <FileText size={18} />
                Disclosure
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 1, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="rounded-[28px] overflow-hidden border border-white/20 shadow-[0_35px_80px_rgba(0,0,0,0.28)]"
            >
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1400&auto=format&fit=crop"
                alt="students"
                className="w-full h-[520px] object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* STICKY BUTTON */}
      {hasScrolled && (
        <motion.a
          href="#"
          initial={{ x: 100, opacity: 0 }}
          animate={
            showSticky
              ? { x: 0, opacity: 1 }
              : { x: 90, opacity: 0 }
          }
          transition={{
            duration: 0.55,
            ease: "easeInOut",
          }}
          className="fixed right-0 top-1/2 -translate-y-1/2 z-[999]"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 0 rgba(0,0,0,0.2)",
                "0 0 24px rgba(6,182,212,0.45)",
                "0 0 0 rgba(0,0,0,0.2)",
              ],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
            }}
            whileHover={{ x: -6 }}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-7 rounded-l-2xl shadow-2xl"
          >
            <span
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
              className="text-sm md:text-base font-bold tracking-wide"
            >
              Mandatory Public Disclosure
            </span>
          </motion.div>
        </motion.a>
      )}
    </>
  );
}