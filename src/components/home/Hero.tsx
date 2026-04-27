"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop",
    badge: "Admissions Open 2026",
    title1: "UDAAN",
    title2: "WORLD SCHOOL",
    sub: "Where Futures Rise",
  },
  {
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2000&auto=format&fit=crop",
    badge: "Modern Learning Campus",
    title1: "LEARN",
    title2: "LEAD • GROW",
    sub: "Excellence With Values",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000&auto=format&fit=crop",
    badge: "Premium Education",
    title1: "BUILD",
    title2: "BRIGHT FUTURES",
    sub: "Confidence • Creativity • Success",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const current = slides[index];

  return (
    <section className="relative h-screen min-h-[760px] overflow-hidden">
      {/* BG Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${current.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#03101f]/95 via-[#04284d]/75 to-[#03101f]/70" />

      {/* Lights */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl"
      />

      <motion.div
        animate={{ y: [0, 35, 0], x: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-20 right-10 w-52 h-52 bg-blue-500/20 rounded-full blur-3xl"
      />

      {/* Main */}
      <div className="relative z-10 containerx h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-14 items-center w-full">
          {/* LEFT */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={index + "txt"}
                initial={{ y: 35, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -35, opacity: 0 }}
                transition={{ duration: 0.7 }}
              >
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 text-cyan-200 text-sm font-semibold tracking-wide">
                  <Sparkles size={16} />
                  {current.badge}
                </span>

                <h1 className="mt-7 text-6xl md:text-8xl font-black text-white leading-none">
                  {current.title1}
                </h1>

                <h2 className="mt-2 text-4xl md:text-6xl font-black text-cyan-300 leading-tight">
                  {current.title2}
                </h2>

                <p className="mt-6 text-xl md:text-2xl text-white/75 font-light tracking-wide">
                  {current.sub}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Buttons */}
            <motion.div
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10 flex flex-wrap gap-5"
            >
              <a
                href="#"
                className="px-8 py-4 rounded-full blue-gradient text-white font-bold flex items-center gap-3 shadow-2xl hover:scale-105 transition"
              >
                <GraduationCap size={20} />
                New Admission
              </a>

              <a
                href="#"
                className="px-8 py-4 rounded-full bg-white text-slate-900 font-bold flex items-center gap-3 hover:scale-105 transition"
              >
                Explore Campus
                <ArrowRight size={18} />
              </a>
            </motion.div>

            {/* Dots */}
            <div className="flex gap-3 mt-10">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-12 h-3 bg-cyan-400"
                      : "w-3 h-3 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE WITH AMAZING MOTION */}
          <motion.div
            initial={{ x: 70, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:block"
          >
            <motion.div
              animate={{
                y: [0, -18, 0],
                rotateY: [0, 2, 0, -2, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative rounded-[32px] border border-white/10 bg-white/10 backdrop-blur-xl p-5 shadow-2xl"
            >
              {/* Glow Behind */}
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.35, 0.55, 0.35],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute -inset-4 bg-cyan-400/20 blur-3xl rounded-[40px]"
              />

              {/* Main Image */}
              <motion.img
                key={index + "img"}
                src={current.image}
                alt="campus"
                initial={{ scale: 1.08, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative w-full h-[470px] object-cover rounded-[24px]"
              />

              {/* Floating Mini Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -left-6 bg-white text-slate-900 px-5 py-4 rounded-2xl shadow-2xl"
              >
                <ShieldCheck className="text-cyan-500" />
                <p className="font-bold mt-2">Secure Campus</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 blue-gradient text-white px-5 py-4 rounded-2xl shadow-2xl"
              >
                <Sparkles />
                <p className="font-bold mt-2">Smart Learning</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}