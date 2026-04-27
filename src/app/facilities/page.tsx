"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Trophy,
  BookOpen,
  Bus,
  UtensilsCrossed,
  BedDouble,
  Waves,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function FacilitiesPage() {
  const facilities = [
    {
      icon: Trophy,
      title: "Sports Arena",
      text: "Indoor and outdoor sports for fitness and teamwork.",
      link: "/facilities/sports",
    },
    {
      icon: BookOpen,
      title: "Library",
      text: "Rich collection of books, journals and learning resources.",
      link: "/facilities/library",
    },
    {
      icon: Bus,
      title: "Transport",
      text: "Safe and reliable transport with route coverage.",
      link: "/facilities/transport",
    },
    {
      icon: UtensilsCrossed,
      title: "Cafeteria",
      text: "Healthy meals and hygienic refreshment services.",
      link: "/facilities/cafeteria",
    },
    {
      icon: BedDouble,
      title: "Hostel",
      text: "Comfortable and secure residential facilities.",
      link: "/facilities/hostel",
    },
    {
      icon: Waves,
      title: "Swimming",
      text: "Swimming training and aquatic fitness programs.",
      link: "/facilities/swimming",
    },
  ];

  const strengths = [
    "Safe & secure campus",
    "Modern infrastructure",
    "Student comfort focused",
    "Activity rich environment",
    "Health & hygiene priority",
    "Balanced development",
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
              Facilities
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              World-class campus facilities that support
              learning, wellness, safety and growth.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Book Visit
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
                Premium Campus
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Built For Student Success
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Udaan World School offers a complete campus
                experience where academics, sports, safety
                and comfort work together.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {strengths.map((item) => (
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
              alt="Facilities"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* GRID */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Explore Facilities
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto">
                Every space designed to inspire learning and wellbeing.
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-14">
              {facilities.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.title}
                    href={item.link}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    whileHover={{ y: -10 }}
                    className="rounded-[30px] bg-white/5 border border-white/10 p-8 block"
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

        {/* CTA */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                <Building2 size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black text-slate-900">
                Visit Our Campus
              </h2>

              <p className="mt-5 text-slate-600 max-w-2xl mx-auto leading-8">
                Experience the environment where students
                learn, play and grow every day.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-bold"
              >
                Schedule Visit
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