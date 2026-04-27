"use client";

import { motion } from "framer-motion";
import {
  Award,
  Trophy,
  Star,
  ArrowRight,
  CheckCircle2,
  BadgePercent,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function ScholarshipsPage() {
  const plans = [
    {
      icon: Trophy,
      title: "Merit Scholarship",
      percent: "Up to 50%",
      text: "For students with excellent academic performance and strong records.",
    },
    {
      icon: Star,
      title: "Sports Scholarship",
      percent: "Up to 40%",
      text: "For talented students showing achievement in sports and athletics.",
    },
    {
      icon: Award,
      title: "Special Talent",
      percent: "Up to 35%",
      text: "For arts, music, leadership and outstanding extracurricular talent.",
    },
  ];

  const rules = [
    "Scholarships are subject to management approval.",
    "Students must maintain discipline and attendance.",
    "Academic performance review may happen yearly.",
    "Documents and proofs may be required.",
    "Decision of school management will be final.",
  ];

  return (
    <>
      <main className="bg-white overflow-hidden">
        {/* HERO */}
        <section className="relative min-h-[75vh] flex items-center bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-900 text-white">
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
              Scholarships
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Rewarding talent, excellence and bright futures
              through special scholarship opportunities.
            </p>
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
                Opportunity
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Supporting Brilliant Students
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Udaan World School believes every deserving
                child should get access to quality education.
                Scholarships are offered to motivate excellence.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Academic achievers",
                  "Sports performers",
                  "Creative talents",
                  "Leadership potential",
                ].map((item) => (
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
              alt="Scholarship"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* CARDS */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Scholarship Categories
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-14">
              {plans.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -10 }}
                    className="rounded-[30px] bg-white/5 border border-white/10 p-8 backdrop-blur-xl"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 flex items-center justify-center">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-6 text-3xl font-black">
                      {item.title}
                    </h3>

                    <div className="mt-4 text-cyan-300 text-2xl font-black">
                      {item.percent}
                    </div>

                    <p className="mt-4 text-white/70 leading-8">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* RULES */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16">
              <div className="flex items-center gap-4">
                <BadgePercent className="text-cyan-600" size={34} />
                <h2 className="text-5xl font-black text-slate-900">
                  Terms & Eligibility
                </h2>
              </div>

              <div className="mt-10 grid md:grid-cols-2 gap-5">
                {rules.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl bg-white shadow-lg p-6"
                  >
                    <div className="flex gap-3">
                      <CheckCircle2
                        className="text-cyan-600 mt-1"
                        size={18}
                      />
                      <p className="text-slate-700 font-medium">
                        {item}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white px-8 py-16 text-center shadow-2xl">
              <h2 className="text-4xl md:text-6xl font-black">
                Apply For Scholarship
              </h2>

              <p className="mt-5 text-white/90 max-w-2xl mx-auto">
                Contact our admission office and check your
                eligibility today.
              </p>

              <a
                href="/admissions/enquiry"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Enquire Now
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