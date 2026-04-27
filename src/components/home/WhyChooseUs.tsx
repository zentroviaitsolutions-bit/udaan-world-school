"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Trophy,
  BookOpen,
  HeartHandshake,
} from "lucide-react";

const cards = [
  {
    title: "Academic Excellence",
    icon: Trophy,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    text: "Strong academics with modern teaching methods and outstanding results.",
  },
  {
    title: "Safe Campus",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop",
    text: "Secure environment with discipline, care and student wellbeing.",
  },
  {
    title: "Smart Learning",
    icon: BookOpen,
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
    text: "Technology-enabled classrooms and practical learning exposure.",
  },
  {
    title: "Holistic Growth",
    icon: HeartHandshake,
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop",
    text: "Sports, arts, values and leadership development together.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-28 bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.12),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.12),transparent_26%)]" />

      {/* Glow Balls */}
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-10 right-10 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl"
      />

      <motion.div
        animate={{ y: [0, 25, 0], x: [0, -20, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl"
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
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 text-cyan-300 text-sm font-semibold">
            <Sparkles size={16} />
            Why Choose Us
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-black text-white leading-tight">
            A School Built For <br />
            <span className="text-cyan-300">
              Future Leaders
            </span>
          </h2>

          <p className="mt-6 text-lg text-white/70 leading-8">
            Premium education, discipline and innovation
            in a nurturing environment.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {cards.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                }}
                className="group relative rounded-[30px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl"
              >
                {/* Image */}
                <div className="relative h-[320px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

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
                    className="absolute top-0 right-0 w-32 h-32 rounded-full bg-cyan-400 blur-3xl"
                  />
                </div>

                {/* Content */}
                <div className="p-7">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center shadow-xl -mt-14 relative z-10">
                    <Icon className="text-white" size={28} />
                  </div>

                  <h3 className="mt-5 text-3xl font-black text-white">
                    {item.title}
                  </h3>

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 90 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.2 + i * 0.1,
                      duration: 0.7,
                    }}
                    className="h-[3px] bg-cyan-400 rounded-full mt-3"
                  />

                  <p className="mt-5 text-white/70 leading-7">
                    {item.text}
                  </p>

                  <motion.a
                    whileHover={{ x: 6 }}
                    href="#"
                    className="mt-6 inline-flex items-center gap-2 text-cyan-300 font-semibold"
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </motion.a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 rounded-3xl bg-white/5 border border-white/10 p-8 text-center backdrop-blur-xl"
        >
          <p className="text-xl md:text-2xl font-semibold text-white">
            Empowering students to dream bigger,
            achieve higher and lead better.
          </p>
        </motion.div>
      </div>
    </section>
  );
}