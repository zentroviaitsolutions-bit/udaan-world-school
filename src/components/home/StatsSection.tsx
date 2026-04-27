"use client";

import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  Trophy,
  BookOpen,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "2500+",
    label: "Students",
  },
  {
    icon: GraduationCap,
    number: "120+",
    label: "Expert Faculty",
  },
  {
    icon: Trophy,
    number: "98%",
    label: "Results",
  },
  {
    icon: BookOpen,
    number: "30+",
    label: "Programs",
  },
];

export default function StatsSection() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1800&auto=format&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Dark Blue Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#03152d]/95 via-[#083d8c]/85 to-[#02132a]/95" />

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:55px_55px]" />

      {/* Floating Glow */}
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, 18, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute top-10 left-10 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl"
      />

      <motion.div
        animate={{ y: [0, 25, 0], x: [0, -18, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl"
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
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/15 text-cyan-300 text-sm font-semibold">
            <Sparkles size={16} />
            Our Achievements
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-black text-white leading-tight">
            Excellence In <br />
            <span className="text-cyan-300">
              Every Direction
            </span>
          </h2>

          <p className="mt-6 text-lg text-white/70 leading-8">
            Creating bright futures through quality education,
            discipline and innovation.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                className="relative rounded-[28px] border border-white/10 bg-white/10 backdrop-blur-xl p-8 text-center overflow-hidden shadow-2xl"
              >
                {/* Card Glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.12, 1],
                    opacity: [0.2, 0.35, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.4,
                  }}
                  className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-cyan-400 blur-3xl"
                />

                <motion.div
                  animate={{
                    y: [0, -6, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                  className="relative w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center shadow-xl"
                >
                  <Icon className="text-white" size={28} />
                </motion.div>

                <motion.h3
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  transition={{
                    delay: i * 0.15,
                    duration: 0.5,
                  }}
                  className="mt-6 text-5xl font-black text-white"
                >
                  {item.number}
                </motion.h3>

                <p className="mt-3 text-white/75 text-lg font-medium">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Strip */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 rounded-3xl bg-white/10 border border-white/10 backdrop-blur-xl p-6 text-center"
        >
          <p className="text-white/80 text-lg md:text-xl font-semibold">
            Empowering students with knowledge,
            confidence and leadership skills.
          </p>
        </motion.div>
      </div>
    </section>
  );
}