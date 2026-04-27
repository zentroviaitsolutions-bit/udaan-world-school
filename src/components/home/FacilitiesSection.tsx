"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
} from "lucide-react";

const facilities = [
  {
    title: "Smart Classrooms",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Science Labs",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Library",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Sports Arena",
    image:
      "https://images.unsplash.com/photo-1547347298-4074fc3086f0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Computer Lab",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Transport",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function FacilitiesSection() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Soft Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.07),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.07),transparent_28%)]" />

      {/* Glow */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 16, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-10 right-10 w-72 h-72 rounded-full bg-cyan-300/20 blur-3xl"
      />

      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -16, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-blue-300/20 blur-3xl"
      />

      <div className="containerx relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-500/10 text-cyan-600 font-semibold text-sm">
            <Sparkles size={16} />
            Our Facilities
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-black text-slate-900 leading-tight">
            Premium Campus <br />
            <span className="text-cyan-600">
              World-Class Facilities
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Designed to inspire learning, creativity,
            safety and complete student growth.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-16">
          {facilities.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
              }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              className="group relative rounded-[30px] overflow-hidden shadow-2xl"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[360px] object-cover group-hover:scale-110 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Floating Glow */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.15, 0.28, 0.15],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="absolute top-0 right-0 w-32 h-32 rounded-full bg-cyan-400 blur-3xl"
              />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <h3 className="text-3xl font-black text-white">
                  {item.title}
                </h3>

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: 90 }}
                  transition={{
                    delay: 0.2 + i * 0.08,
                    duration: 0.7,
                  }}
                  className="h-[3px] bg-cyan-400 rounded-full mt-3"
                />

                <motion.a
                  whileHover={{ x: 6 }}
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-cyan-300 font-semibold"
                >
                  Explore
                  <ArrowRight size={18} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 rounded-3xl border border-slate-100 bg-slate-50 p-7 text-center shadow-xl"
        >
          <p className="text-lg md:text-xl font-semibold text-slate-700">
            A modern environment where students
            learn, grow and excel every day.
          </p>
        </motion.div>
      </div>
    </section>
  );
}