"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Users,
  Award,
  GraduationCap,
  ArrowRight,
  Mail,
} from "lucide-react";

export default function LeaderTeamPage() {
  const leaders = [
    {
      name: "Dr. A. Sharma",
      role: "Chairman",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=900&auto=format&fit=crop",
    },
    {
      name: "Mrs. R. Verma",
      role: "Principal",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=900&auto=format&fit=crop",
    },
    {
      name: "Mr. S. Kapoor",
      role: "Vice Principal",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900&auto=format&fit=crop",
    },
    {
      name: "Ms. P. Singh",
      role: "Academic Head",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=900&auto=format&fit=crop",
    },
  ];

  const strengths = [
    {
      icon: Users,
      title: "Experienced Leadership",
      text: "A team committed to progress, discipline and student success.",
    },
    {
      icon: Award,
      title: "Quality Standards",
      text: "Maintaining excellence in teaching, systems and outcomes.",
    },
    {
      icon: GraduationCap,
      title: "Student First Approach",
      text: "Every decision is made for learner growth and wellbeing.",
    },
  ];

  return (
    <main className="bg-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[68vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1800&auto=format&fit=crop)",
          }}
        />

        <div className="absolute inset-0 bg-slate-950/80" />

        <motion.div
          animate={{
            x: [0, 18, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute top-10 right-10 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl"
        />

        <div className="containerx relative z-10 text-center text-white">
          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 text-cyan-300 font-semibold"
          >
            <Sparkles size={16} />
            Leadership Team
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 55 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-5xl md:text-7xl font-black"
          >
            Meet Our Senior <br />
            Leadership Team
          </motion.h1>

          <p className="mt-6 text-lg text-white/75 max-w-3xl mx-auto leading-8">
            Dedicated educators and visionary leaders
            guiding Udaan World School toward excellence.
          </p>
        </div>
      </section>

      {/* TEAM GRID */}
      <section className="py-24">
        <div className="containerx text-center">
          <h2 className="text-5xl font-black text-slate-900">
            Inspiring Leaders
          </h2>

          <p className="mt-5 text-slate-600 max-w-2xl mx-auto">
            A passionate leadership group focused on
            quality education and student development.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {leaders.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.1,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="rounded-[30px] bg-white shadow-2xl overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[320px] object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-black text-slate-900">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-cyan-600 font-semibold">
                    {item.role}
                  </p>

                  <a
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-2 text-slate-600 hover:text-cyan-600"
                  >
                    <Mail size={16} />
                    Contact
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STRENGTHS */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="containerx">
          <div className="grid md:grid-cols-3 gap-8">
            {strengths.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 55 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.12,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  className="rounded-[30px] bg-white/5 border border-white/10 p-10 backdrop-blur-xl text-center"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-3xl font-black">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-white/70 leading-8">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-cyan-50">
        <div className="containerx">
          <motion.div
            initial={{ opacity: 0, y: 55 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[34px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white px-8 py-16 text-center shadow-2xl"
          >
            <h2 className="text-4xl md:text-6xl font-black">
              Learn With Trusted Leaders
            </h2>

            <p className="mt-5 text-white/85 max-w-2xl mx-auto text-lg">
              Join a school led by experienced educators
              committed to your child’s future.
            </p>

            <a
              href="/admissions/enquiry"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold shadow-xl"
            >
              Apply Today
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}