"use client";

import { motion } from "framer-motion";
import {
  Quote,
  Star,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const testimonials = [
  {
    name: "Ritika Sharma",
    role: "Parent",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500&auto=format&fit=crop",
    text: "Udaan World School has transformed my child’s confidence and academic growth. The environment is caring and highly professional.",
  },
  {
    name: "Aman Verma",
    role: "Parent",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop",
    text: "Excellent teachers, modern facilities and discipline. One of the best decisions for our family.",
  },
  {
    name: "Neha Singh",
    role: "Parent",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=500&auto=format&fit=crop",
    text: "The school focuses on studies as well as values, creativity and personality development. Truly impressive.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.08),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.08),transparent_26%)]" />

      {/* Floating Glow */}
      <motion.div
        animate={{ y: [0, -22, 0], x: [0, 18, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-10 right-10 w-72 h-72 rounded-full bg-cyan-300/20 blur-3xl"
      />

      <motion.div
        animate={{ y: [0, 24, 0], x: [0, -18, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-blue-300/20 blur-3xl"
      />

      <div className="containerx relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-500/10 text-cyan-600 font-semibold text-sm">
            <Sparkles size={16} />
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-black text-slate-900 leading-tight">
            What Parents <br />
            <span className="text-cyan-600">
              Say About Us
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Trusted by families for excellence,
            discipline and all-round development.
          </p>
        </motion.div>

        {/* Sliding Testimonials */}
        <div className="mt-16 overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-7 w-max"
          >
            {[...testimonials, ...testimonials].map(
              (item, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -10,
                    scale: 1.02,
                  }}
                  className="w-[360px] md:w-[420px] rounded-[30px] bg-white border border-slate-100 shadow-2xl p-8 relative overflow-hidden"
                >
                  {/* Glow */}
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.15, 0.3, 0.15],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-cyan-300 blur-3xl"
                  />

                  {/* Quote */}
                  <Quote
                    size={52}
                    className="absolute top-6 right-6 text-cyan-100"
                  />

                  {/* Stars */}
                  <div className="flex gap-1 relative z-10">
                    {Array.from({ length: 5 }).map(
                      (_, idx) => (
                        <Star
                          key={idx}
                          size={18}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      )
                    )}
                  </div>

                  {/* Text */}
                  <p className="mt-6 text-slate-600 leading-8 relative z-10">
                    {item.text}
                  </p>

                  {/* User */}
                  <div className="mt-8 flex items-center gap-4 relative z-10">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-cyan-100"
                    />

                    <div>
                      <h4 className="text-xl font-black text-slate-900">
                        {item.name}
                      </h4>
                      <p className="text-cyan-600 font-medium">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            )}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 text-center"
        >
          <motion.a
            whileHover={{
              y: -5,
              scale: 1.03,
            }}
            whileTap={{ scale: 0.96 }}
            href="#"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl"
          >
            Join Our Family
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}