"use client";

import { motion } from "framer-motion";
import {
  Bus,
  ShieldCheck,
  MapPinned,
  Clock3,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function TransportPage() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Safe Travel",
      text: "Well-maintained buses with safety-first operations.",
    },
    {
      icon: MapPinned,
      title: "Wide Routes",
      text: "Coverage across nearby towns and surrounding areas.",
    },
    {
      icon: Clock3,
      title: "On Time Service",
      text: "Reliable pickup and drop schedules for students.",
    },
    {
      icon: Users,
      title: "Trained Staff",
      text: "Responsible drivers and support staff for assistance.",
    },
  ];

  const benefits = [
    "GPS-ready route planning",
    "Comfortable seating",
    "Regular maintenance checks",
    "Student attendance support",
    "Safe boarding & drop points",
    "Parent convenience",
  ];

  const routes = [
    "Baheri Town",
    "Bareilly Road",
    "Nearby Villages",
    "Richolla Area",
    "Main Market Route",
    "Extended Local Routes",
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
              Transport Facility
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Safe, punctual and comfortable school transport
              for students and parents peace of mind.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Route Enquiry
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
                Reliable Commute
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Safe Journey Every Day
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Our transport system is designed to ensure
                timely arrival, secure travel and convenience
                for families across nearby areas.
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
              alt="Transport"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Transport Highlights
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

        {/* ROUTES */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16">
              <h2 className="text-5xl font-black text-slate-900 text-center">
                Popular Routes
              </h2>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
                {routes.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl bg-white shadow-lg p-6 text-center"
                  >
                    <p className="font-bold text-slate-800 text-lg">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-slate-950 text-white px-8 py-16 text-center shadow-2xl">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center">
                <Bus size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black">
                Need Route Details?
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto">
                Contact our office to know bus availability,
                route timing and transport charges.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Contact Office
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