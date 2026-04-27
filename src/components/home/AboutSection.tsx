"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const points = [
  "Modern academics with future-ready curriculum",
  "Smart classrooms, labs & activity learning",
  "Discipline, values and leadership building",
  "Sports, arts and personality development",
];

export default function AboutSection() {
  return (
    <section className="relative py-28 bg-white text-slate-900 overflow-hidden">
      {/* Soft Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.08),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(6,182,212,0.08),transparent_30%)]" />

      <div className="containerx relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE - LIKE REFERENCE SITE */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          {/* Main Big Image */}
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-[32px] overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1400&auto=format&fit=crop"
              alt="students"
              className="w-full h-[560px] object-cover"
            />
          </motion.div>

          {/* Small Top Image */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-10 -right-10 w-56 h-72 rounded-[28px] overflow-hidden shadow-2xl border-8 border-white"
          >
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop"
              alt="campus"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Bottom Blue Card */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute -bottom-8 left-8 blue-gradient text-white rounded-3xl p-6 shadow-2xl w-64"
          >
            <GraduationCap />

            <h4 className="mt-3 text-2xl font-black">
              Admissions Open
            </h4>

            <p className="mt-2 text-white/80 text-sm">
              Session 2026 Now Live
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          {/* Label */}
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-500/10 text-cyan-600 font-semibold text-sm">
            <Sparkles size={16} />
            About Udaan World School
          </span>

          {/* Heading */}
          <h2 className="mt-6 text-5xl md:text-6xl font-black leading-tight">
            Learn Today <br />
            <span className="text-cyan-600">
              Lead Tomorrow
            </span>
          </h2>

          {/* Paragraph */}
          <p className="mt-7 text-lg text-slate-600 leading-8 max-w-xl">
            Udaan World School provides a premium learning
            environment focused on academics, discipline,
            innovation and all-round student success.
          </p>

          {/* Features */}
          <div className="mt-8 space-y-5">
            {points.map((item, i) => (
              <motion.div
                key={item}
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 6 }}
                className="flex gap-4 items-start"
              >
                <CheckCircle2
                  className="text-cyan-500 mt-1 shrink-0"
                  size={22}
                />

                <p className="text-slate-700 text-lg">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">
            <motion.a
              whileHover={{ y: -5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#"
              className="px-8 py-4 rounded-full blue-gradient text-white font-bold shadow-xl"
            >
              Know More
            </motion.a>

            <motion.a
              whileHover={{ y: -5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#"
              className="px-8 py-4 rounded-full border border-slate-300 font-bold text-slate-900 flex items-center gap-3"
            >
              Explore Campus
              <ArrowRight size={18} />
            </motion.a>
          </div>

          {/* Bottom Mini Boxes */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            {[
              ["15+", "Years"],
              ["50+", "Faculty"],
              ["100%", "Focus"],
            ].map(([num, txt], i) => (
              <motion.div
                key={txt}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-slate-50 border border-slate-100 p-5 text-center shadow-lg"
              >
                <h3 className="text-3xl font-black text-cyan-600">
                  {num}
                </h3>

                <p className="text-slate-500 mt-1">
                  {txt}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}