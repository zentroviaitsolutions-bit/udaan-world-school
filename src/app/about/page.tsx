"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Eye,
  Target,
  ArrowRight,
  Sparkles,
  Trophy,
  Users,
  BookOpen,
} from "lucide-react";

export default function AboutPage() {
  const stats = [
    {
      icon: Users,
      value: "2500+",
      label: "Students",
    },
    {
      icon: GraduationCap,
      value: "120+",
      label: "Faculty",
    },
    {
      icon: Trophy,
      value: "98%",
      label: "Results",
    },
    {
      icon: BookOpen,
      value: "30+",
      label: "Programs",
    },
  ];

  return (
    <main className="bg-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1800&auto=format&fit=crop)",
          }}
        />

        <div className="absolute inset-0 bg-slate-950/75" />

        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute top-10 right-10 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl"
        />

        <div className="containerx relative z-10 text-center text-white">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 text-cyan-300 font-semibold"
          >
            <Sparkles size={16} />
            About Udaan World School
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-5xl md:text-7xl font-black leading-tight"
          >
            Shaping Bright <br />
            Futures Everyday
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-3xl mx-auto text-lg text-white/75 leading-8"
          >
            Udaan World School blends academic excellence,
            discipline, values and innovation to create
            confident future leaders.
          </motion.p>
        </div>
      </section>

      {/* ABOUT STORY */}
      <section className="py-24">
        <div className="containerx grid lg:grid-cols-2 gap-14 items-center">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop"
              className="rounded-[30px] shadow-2xl w-full h-[520px] object-cover"
              alt=""
            />

            <motion.img
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=900&auto=format&fit=crop"
              className="absolute -bottom-10 -right-10 w-64 h-52 object-cover rounded-3xl border-8 border-white shadow-2xl"
              alt=""
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-cyan-600 font-bold uppercase tracking-[3px]">
              Who We Are
            </span>

            <h2 className="mt-4 text-5xl font-black text-slate-900 leading-tight">
              A Premium Learning Space For Modern Students
            </h2>

            <p className="mt-6 text-slate-600 leading-8 text-lg">
              Our campus is designed to nurture curiosity,
              character, creativity and academic strength.
              We focus on complete child development with
              modern methods and strong moral values.
            </p>

            <p className="mt-5 text-slate-600 leading-8 text-lg">
              With dedicated teachers, smart learning
              systems and activity-rich programs, students
              receive the foundation needed for lifelong
              success.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl"
            >
              Contact Us
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* VISION MISSION */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="containerx grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Our Vision",
              icon: Eye,
              text:
                "To become a center of excellence that empowers every learner to lead with knowledge, integrity and innovation.",
            },
            {
              title: "Our Mission",
              icon: Target,
              text:
                "To provide world-class education through values, discipline, creativity and student-centered learning.",
            },
          ].map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.15,
                }}
                whileHover={{
                  y: -10,
                }}
                className="rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-3xl font-black">
                  {item.title}
                </h3>

                <p className="mt-5 text-white/75 leading-8">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 bg-cyan-50">
        <div className="containerx grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {stats.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.08,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="rounded-[28px] bg-white p-8 text-center shadow-xl"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center">
                  <Icon size={28} />
                </div>

                <h3 className="mt-5 text-5xl font-black text-slate-900">
                  {item.value}
                </h3>

                <p className="mt-2 text-slate-600 font-semibold">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="containerx">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[36px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white text-center px-8 py-16 shadow-2xl"
          >
            <h2 className="text-4xl md:text-6xl font-black">
              Join Udaan World School
            </h2>

            <p className="mt-5 text-white/85 text-lg max-w-2xl mx-auto">
              Give your child a future-ready education in
              a caring and inspiring environment.
            </p>

            <a
              href="/admissions/enquiry"
              className="mt-8 inline-flex px-8 py-4 rounded-full bg-white text-slate-900 font-bold shadow-xl"
            >
              Apply For Admission
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}