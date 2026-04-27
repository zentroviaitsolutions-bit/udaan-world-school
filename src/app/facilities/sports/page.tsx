"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Dumbbell,
  Goal,
  Medal,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function SportsPage() {
  const sports = [
    "Cricket",
    "Football",
    "Basketball",
    "Badminton",
    "Volleyball",
    "Athletics",
    "Yoga",
    "Indoor Games",
  ];

  const benefits = [
    {
      title: "Fitness",
      text: "Regular sports improve stamina, strength and health.",
    },
    {
      title: "Leadership",
      text: "Team games develop responsibility and confidence.",
    },
    {
      title: "Discipline",
      text: "Sports teach consistency, patience and focus.",
    },
    {
      title: "Teamwork",
      text: "Students learn cooperation and communication.",
    },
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
              Sports Facilities
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Building champions through sportsmanship,
              fitness, teamwork and discipline.
            </p>

            <a
              href="/contact"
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
                Active Campus
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Play, Perform & Progress
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Our sports programs encourage physical
                fitness, confidence and a winning mindset.
                Students enjoy guided training and regular competitions.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {sports.map((item) => (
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
              alt="Sports"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* BENEFITS */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Why Sports Matter
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">
              {benefits.map((item, i) => {
                const icons = [Dumbbell, Trophy, Medal, Users];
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

        {/* CTA */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                <Goal size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black text-slate-900">
                Train Like A Champion
              </h2>

              <p className="mt-5 text-slate-600 max-w-2xl mx-auto leading-8">
                Encourage your child to stay active,
                healthy and confident through sports.
              </p>

              <a
                href="/admissions/enquiry"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-bold"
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