"use client";

import { motion } from "framer-motion";
import {
  BedDouble,
  ShieldCheck,
  UtensilsCrossed,
  Users,
  Clock3,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function HostelPage() {
  const features = [
    {
      icon: BedDouble,
      title: "Comfortable Rooms",
      text: "Clean, spacious and student-friendly living spaces.",
    },
    {
      icon: ShieldCheck,
      title: "24x7 Security",
      text: "Safe campus monitoring and supervised hostel environment.",
    },
    {
      icon: UtensilsCrossed,
      title: "Nutritious Meals",
      text: "Healthy hygienic meals served on a planned schedule.",
    },
    {
      icon: Users,
      title: "Caring Wardens",
      text: "Supportive wardens guiding students with discipline and care.",
    },
  ];

  const routines = [
    "Morning wake-up & fitness",
    "Study hours with supervision",
    "Balanced meal schedule",
    "Recreation & sports time",
    "Night attendance system",
    "Healthy daily routine",
  ];

  const benefits = [
    "Independent lifestyle",
    "Focused study environment",
    "Time management habits",
    "Friendship & teamwork",
    "Safe residential care",
    "Structured discipline",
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
              Hostel Facility
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              A secure, disciplined and caring residential
              environment that feels like home.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Hostel Enquiry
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
                Residential Care
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Home Away From Home
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Our hostel provides students with a safe,
                structured and supportive atmosphere where
                they can study, grow and thrive.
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
              alt="Hostel"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Hostel Highlights
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">
              {features.map((item, i) => {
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

        {/* DAILY ROUTINE */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-5xl font-black text-slate-900">
                  Healthy Daily Routine
                </h2>

                <div className="mt-8 space-y-4">
                  {routines.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex gap-3 items-center"
                    >
                      <Clock3
                        className="text-cyan-600"
                        size={18}
                      />
                      <span className="font-medium text-slate-700">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="rounded-[30px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white p-12 shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center">
                  <HeartHandshake size={28} />
                </div>

                <h3 className="mt-6 text-4xl font-black">
                  Care & Discipline
                </h3>

                <p className="mt-5 text-white/85 leading-8">
                  We ensure students receive emotional support,
                  proper guidance and responsible supervision.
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