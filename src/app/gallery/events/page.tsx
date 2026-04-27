"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Trophy,
  Music4,
  PartyPopper,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function EventsGalleryPage() {
  const events = [
    {
      title: "Annual Function",
      icon: PartyPopper,
      image: "/hero.jpg",
      text: "A grand celebration of talent, creativity and performances.",
    },
    {
      title: "Sports Day",
      icon: Trophy,
      image: "/director.jpg",
      text: "Energy, teamwork and achievements on the field.",
    },
    {
      title: "Cultural Fest",
      icon: Music4,
      image: "/principal.jpg",
      text: "Music, dance and artistic expression by students.",
    },
    {
      title: "Science Exhibition",
      icon: Sparkles,
      image: "/hero.jpg",
      text: "Innovation, ideas and student-made projects.",
    },
    {
      title: "Independence Day",
      icon: CalendarDays,
      image: "/director.jpg",
      text: "Patriotic celebrations and school pride.",
    },
    {
      title: "Prize Distribution",
      icon: Trophy,
      image: "/principal.jpg",
      text: "Recognizing excellence and student success.",
    },
  ];

  return (
    <>
      <Header />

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
              Events Gallery
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Celebrating milestones, festivals, achievements
              and memorable school moments.
            </p>
          </div>
        </section>

        {/* EVENTS GRID */}
        <section className="py-24">
          <div className="containerx">
            <div className="text-center">
              <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
                Celebrations
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Moments To Remember
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8 mt-14">
              {events.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -10 }}
                    className="rounded-[30px] overflow-hidden shadow-2xl bg-white"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-72 object-cover hover:scale-110 transition duration-700"
                    />

                    <div className="p-7">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                        <Icon size={24} />
                      </div>

                      <h3 className="mt-5 text-2xl font-black text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-slate-600 leading-7">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-slate-950 text-white p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center">
                <CalendarDays size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black">
                Every Event Builds Memories
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto leading-8">
                Our campus celebrates learning, unity,
                talent and achievements all year round.
              </p>

              <a
                href="/gallery"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Back To Gallery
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