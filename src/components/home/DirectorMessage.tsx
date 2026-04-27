"use client";

import { motion } from "framer-motion";
import { Quote, ArrowRight, Sparkles } from "lucide-react";

export default function DirectorMessage() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.08),transparent_28%)]" />

      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-10 right-10 w-72 h-72 bg-cyan-300/20 blur-3xl rounded-full"
      />

      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute bottom-10 left-10 w-72 h-72 bg-blue-300/20 blur-3xl rounded-full"
      />

      <div className="containerx relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* IMAGE SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          {/* Outer Blue Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[470px] h-[470px] rounded-full border-2 border-blue-500/40"
          />

          {/* Dashed Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[520px] h-[520px] rounded-full border-2 border-dashed border-cyan-400/30"
          />

          {/* Orbit Dot */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[520px] h-[520px]"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-cyan-500 shadow-xl" />
          </motion.div>

          {/* Main Image */}
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            whileHover={{
              scale: 1.03,
              rotateY: 8,
              rotateX: -4,
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-[420px] h-[420px] rounded-full overflow-hidden border-[10px] border-blue-500 shadow-[0_35px_80px_rgba(0,0,0,0.22)]"
          >
            <img
              src="/director.jpg"
              alt="Director"
              className="w-full h-full object-cover scale-110 hover:scale-125 transition duration-700"
            />

            {/* Shine Sweep */}
            <motion.div
              animate={{ x: [-500, 500] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            />
          </motion.div>

          {/* Floating Label */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute bottom-8 -right-4 bg-white rounded-3xl shadow-2xl px-6 py-5"
          >
            <p className="text-sm text-slate-500">
              Excellence Since
            </p>
            <h4 className="text-3xl font-black text-blue-600">
              2012
            </h4>
          </motion.div>

          {/* Top Badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="absolute top-10 -left-4 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-xl font-bold"
          >
            Director
          </motion.div>
        </motion.div>

        {/* CONTENT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-50 text-blue-600 font-semibold text-sm">
            <Sparkles size={16} />
            Director's Message
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-black text-slate-900 leading-tight">
            Shaping Futures <br />
            <span className="text-blue-600">
              With Vision
            </span>
          </h2>

          <motion.div
            whileHover={{ y: -6 }}
            className="mt-8 bg-white rounded-[28px] border border-slate-100 shadow-xl p-8 relative"
          >
            <Quote
              className="absolute top-6 right-6 text-blue-100"
              size={60}
            />

            <p className="text-lg text-slate-600 leading-8 relative z-10">
              Every child carries limitless potential.
              Our mission is to create a nurturing,
              disciplined and inspiring environment
              where students rise with confidence,
              values and excellence.
            </p>

            <p className="mt-6 text-slate-900 font-black text-2xl">
              Mr. Director Name
            </p>

            <p className="text-blue-600 font-semibold">
              Director, Udaan World School
            </p>
          </motion.div>

          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="#"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold shadow-xl"
            >
              Read Full Message
            </motion.a>

            <motion.a
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="#"
              className="px-8 py-4 rounded-full border border-slate-300 text-slate-900 font-bold flex items-center gap-3"
            >
              Contact Us
              <ArrowRight size={18} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}