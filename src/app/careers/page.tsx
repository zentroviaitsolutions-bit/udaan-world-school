"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Users,
  GraduationCap,
  HeartHandshake,
  Send,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function CareersPage() {
  const openings = [
    "PGT Teachers",
    "TGT Teachers",
    "PRT Teachers",
    "Computer Teacher",
    "Sports Coach",
    "Reception Staff",
    "Accountant",
    "Transport Staff",
  ];

  const benefits = [
    {
      title: "Growth Opportunities",
      text: "Build a rewarding career in a progressive institution.",
    },
    {
      title: "Supportive Culture",
      text: "Work with passionate educators and professionals.",
    },
    {
      title: "Learning Environment",
      text: "Continuous development and modern teaching exposure.",
    },
    {
      title: "Respect & Purpose",
      text: "Contribute to shaping future generations.",
    },
  ];

  return (
    <>
      <Header />

      <main className="bg-white overflow-hidden">
        {/* HERO */}
        <section className="relative min-h-[76vh] flex items-center bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-900 text-white">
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
              Careers
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Join our passionate team and help shape the
              future through quality education.
            </p>

            <a
              href="#apply"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Apply Now
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* OPENINGS */}
        <section className="py-24">
          <div className="containerx grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
                Current Openings
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Grow With Us
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                We welcome talented professionals who are
                dedicated, student-focused and growth minded.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {openings.map((item) => (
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
              alt="Careers"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* WHY JOIN */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Why Join Udaan World School
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">
              {benefits.map((item, i) => {
                const icons = [
                  Briefcase,
                  Users,
                  GraduationCap,
                  HeartHandshake,
                ];
                const Icon = icons[i];

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -10 }}
                    className="rounded-[30px] bg-white/5 border border-white/10 p-8"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 flex items-center justify-center">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-6 text-2xl font-black">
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

        {/* APPLY FORM */}
        <section id="apply" className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16">
              <h2 className="text-5xl font-black text-slate-900 text-center">
                Apply For A Position
              </h2>

              <form className="grid md:grid-cols-2 gap-6 mt-12">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="h-14 rounded-2xl px-5 border border-slate-200 outline-none"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="h-14 rounded-2xl px-5 border border-slate-200 outline-none"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="h-14 rounded-2xl px-5 border border-slate-200 outline-none"
                />

                <input
                  type="text"
                  placeholder="Position Applying For"
                  className="h-14 rounded-2xl px-5 border border-slate-200 outline-none"
                />

                <textarea
                  rows={5}
                  placeholder="Tell us about yourself"
                  className="md:col-span-2 rounded-2xl px-5 py-4 border border-slate-200 outline-none"
                />

                <button
                  type="submit"
                  className="md:col-span-2 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white font-bold flex items-center justify-center gap-2"
                >
                  Submit Application
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}