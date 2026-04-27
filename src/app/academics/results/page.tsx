"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Star,
  GraduationCap,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function ResultsPage() {
  const toppers = [
    {
      name: "Aarav Sharma",
      class: "Class X",
      marks: "97.8%",
      image: "/hero.jpg",
    },
    {
      name: "Ananya Singh",
      class: "Class XII Science",
      marks: "96.4%",
      image: "/director.jpg",
    },
    {
      name: "Rohan Verma",
      class: "Class XII Commerce",
      marks: "95.9%",
      image: "/principal.jpg",
    },
  ];

  const stats = [
    {
      title: "Board Result",
      value: "98%",
    },
    {
      title: "First Division",
      value: "92%",
    },
    {
      title: "Top Score",
      value: "97.8%",
    },
    {
      title: "University Selections",
      value: "40+",
    },
  ];

  const yearly = [
    ["2026", "98% Overall Result"],
    ["2025", "96% Overall Result"],
    ["2024", "95% Overall Result"],
    ["2023", "94% Overall Result"],
  ];

  return (
    <>
      <main className="bg-white overflow-hidden">
        {/* HERO */}
        <section className="relative min-h-[74vh] flex items-center bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-900 text-white">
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
              Academic Results
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Celebrating academic excellence, student success
              and consistent outstanding performance.
            </p>

            <a
              href="/admissions/enquiry"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Join Our Success Story
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* STATS */}
        <section className="py-24">
          <div className="containerx grid sm:grid-cols-2 xl:grid-cols-4 gap-8">
            {stats.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="rounded-[30px] bg-white shadow-2xl border border-slate-100 p-8 text-center"
              >
                <div className="text-5xl font-black text-cyan-600">
                  {item.value}
                </div>

                <p className="mt-3 text-slate-700 font-semibold">
                  {item.title}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TOPPERS */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Star Performers
              </h2>

              <p className="mt-5 text-white/75">
                Proud achievers of Udaan World School.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-14">
              {toppers.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -10 }}
                  className="rounded-[30px] overflow-hidden bg-white/5 border border-white/10"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-72 object-cover"
                  />

                  <div className="p-7">
                    <div className="flex items-center gap-2 text-cyan-300 font-bold">
                      <Trophy size={18} />
                      Topper
                    </div>

                    <h3 className="mt-4 text-3xl font-black">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-white/70">
                      {item.class}
                    </p>

                    <div className="mt-4 text-2xl font-black text-cyan-300">
                      {item.marks}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* YEARLY PERFORMANCE */}
        <section className="py-24">
          <div className="containerx grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black text-slate-900">
                Yearly Growth
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Our consistent performance reflects strong
                teaching systems, student dedication and
                focused academic mentoring.
              </p>

              <div className="mt-10 space-y-5">
                {yearly.map((item, i) => (
                  <motion.div
                    key={item[0]}
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-2xl bg-cyan-50 p-5 flex justify-between items-center"
                  >
                    <span className="font-black text-slate-900 text-xl">
                      {item[0]}
                    </span>

                    <span className="font-semibold text-cyan-700">
                      {item[1]}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="rounded-[34px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white p-12 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center">
                <TrendingUp size={28} />
              </div>

              <h3 className="mt-6 text-4xl font-black">
                Excellence Continues
              </h3>

              <p className="mt-5 text-white/85 leading-8">
                We prepare students for boards, competitive
                exams and future careers with confidence.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-slate-950 text-white px-8 py-16 text-center shadow-2xl">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center">
                <GraduationCap size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black">
                Be Our Next Topper
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto">
                Join a school where performance meets purpose.
              </p>

              <a
                href="/admissions/enquiry"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Apply Now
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