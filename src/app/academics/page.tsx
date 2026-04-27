"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  MonitorSmartphone,
  FlaskConical,
  Trophy,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function AcademicsPage() {
  const cards = [
    {
      icon: BookOpen,
      title: "Curriculum",
      text: "Strong academic structure focused on concepts and future readiness.",
      link: "/academics/curriculum",
    },
    {
      icon: GraduationCap,
      title: "Results",
      text: "Excellent performance and consistent student achievements.",
      link: "/academics/results",
    },
    {
      icon: MonitorSmartphone,
      title: "Smart Classes",
      text: "Digital learning experience with interactive classrooms.",
      link: "/academics/smart-classes",
    },
    {
      icon: FlaskConical,
      title: "Labs",
      text: "Hands-on practical learning in modern laboratories.",
      link: "/academics/labs",
    },
  ];

  const highlights = [
    "Experienced Faculty",
    "Concept Based Learning",
    "Regular Assessments",
    "Activity Integrated Teaching",
    "Digital Classroom Tools",
    "Holistic Development",
  ];

  return (
    <>
      <main className="bg-white overflow-hidden">
        {/* HERO */}
        <section className="relative min-h-[78vh] flex items-center bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-900 text-white">
          <div
            className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{ backgroundImage: "url('/hero.jpg')" }}
          />

          <div className="containerx relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black"
            >
              Academics
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Excellence in education through modern teaching,
              discipline, innovation and student growth.
            </p>

            <a
              href="/academics/curriculum"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold shadow-xl"
            >
              Explore Academics
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* INTRO */}
        <section className="py-24">
          <div className="containerx grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
                Learning First
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Building Bright Futures
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Our academic system is designed to create
                confidence, curiosity and consistent results.
                We combine strong fundamentals with modern learning tools.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 items-center"
                  >
                    <CheckCircle2
                      className="text-cyan-600"
                      size={20}
                    />
                    <span className="font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <img
              src="/hero.jpg"
              alt="Academics"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Academic Resources
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto">
                Explore the systems and facilities that support learning.
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">
              {cards.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.title}
                    href={item.link}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -10 }}
                    className="rounded-[30px] bg-white/5 border border-white/10 p-8 backdrop-blur-xl block"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 flex items-center justify-center">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-6 text-3xl font-black">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-white/70 leading-8">
                      {item.text}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 text-cyan-300 font-bold">
                      Open
                      <ArrowRight size={18} />
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        {/* RESULTS CTA */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                <Trophy size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black text-slate-900">
                Performance With Purpose
              </h2>

              <p className="mt-5 text-slate-600 max-w-2xl mx-auto leading-8">
                Our students are guided not only for marks,
                but for confidence, leadership and lifelong success.
              </p>

              <a
                href="/academics/results"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-bold"
              >
                View Results
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}