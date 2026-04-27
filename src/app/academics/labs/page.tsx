"use client";

import { motion } from "framer-motion";
import {
  FlaskConical,
  Microscope,
  MonitorSmartphone,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Beaker,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function LabsPage() {
  const labs = [
    {
      icon: FlaskConical,
      title: "Science Lab",
      text: "Hands-on experiments for Physics, Chemistry and Biology learning.",
    },
    {
      icon: MonitorSmartphone,
      title: "Computer Lab",
      text: "Modern systems for coding, typing, digital skills and research.",
    },
    {
      icon: Microscope,
      title: "Biology Lab",
      text: "Microscope studies, models and practical observation learning.",
    },
    {
      icon: Cpu,
      title: "Innovation Zone",
      text: "Creative projects, robotics basics and problem-solving activities.",
    },
  ];

  const benefits = [
    "Practical concept understanding",
    "Scientific thinking development",
    "Technology exposure",
    "Confidence through experiments",
    "Skill based learning",
    "Future career readiness",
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
              Laboratories
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Advanced labs that transform theory into
              practical knowledge and real skills.
            </p>

            <a
              href="/admissions/enquiry"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Visit Campus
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
                Practical Learning
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Learn By Doing
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Our laboratories help students understand
                concepts deeply through observation,
                experimentation and exploration.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {benefits.map((item) => (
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
              alt="Labs"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* LAB TYPES */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Our Lab Facilities
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">
              {labs.map((item, i) => {
                const Icon = item.icon;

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

        {/* SCIENCE BLOCK */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-5xl font-black text-slate-900">
                  Explore & Discover
                </h2>

                <p className="mt-6 text-lg text-slate-600 leading-8">
                  Students build curiosity, logic and
                  confidence while performing supervised
                  practical activities.
                </p>

                <a
                  href="/academics"
                  className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-bold"
                >
                  Explore Academics
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="rounded-[30px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white p-12 shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center">
                  <Beaker size={28} />
                </div>

                <h3 className="mt-6 text-4xl font-black">
                  Innovation Starts Here
                </h3>

                <p className="mt-5 text-white/85 leading-8">
                  Practical education helps students remember,
                  apply and grow beyond textbooks.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}