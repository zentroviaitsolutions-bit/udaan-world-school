"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  Trophy,
  Music,
  GraduationCap,
  Camera,
} from "lucide-react";

export default function EventsPage() {
  const featured = [
    {
      title: "Annual Sports Day",
      date: "15 January 2026",
      icon: Trophy,
      image: "/hero.jpg",
      desc: "Track events, team games, prizes and student excellence.",
    },
    {
      title: "Cultural Fest",
      date: "10 February 2026",
      icon: Music,
      image: "/director.jpg",
      desc: "Dance, music, drama and creative performances.",
    },
    {
      title: "Graduation Ceremony",
      date: "25 March 2026",
      icon: GraduationCap,
      image: "/principal.jpg",
      desc: "Celebrating achievements of our graduating students.",
    },
  ];

  const gallery = [
    "/hero.jpg",
    "/director.jpg",
    "/principal.jpg",
    "/logo.jpg",
    "/hero.jpg",
    "/director.jpg",
  ];

  return (
    <main className="bg-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[72vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero.jpg')" }}
        />

        <div className="absolute inset-0 bg-slate-950/75" />

        <motion.div
          animate={{
            y: [0, -18, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute top-16 right-10 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl"
        />

        <div className="containerx relative z-10 text-center text-white">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 text-cyan-300 font-semibold"
          >
            <CalendarDays size={16} />
            School Activities
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-5xl md:text-7xl font-black"
          >
            Events & Celebrations
          </motion.h1>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-white/80 leading-8">
            Memorable moments, competitions, festivals and
            celebrations that build confidence, creativity
            and lifelong memories.
          </p>
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="py-24">
        <div className="containerx">
          <div className="text-center">
            <h2 className="text-5xl font-black text-slate-900">
              Upcoming Highlights
            </h2>

            <p className="mt-5 text-slate-600 max-w-2xl mx-auto">
              Exciting school events designed to inspire,
              engage and celebrate every student.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mt-14">
            {featured.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="rounded-[30px] overflow-hidden bg-white shadow-2xl"
                >
                  <div className="relative h-64">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-slate-950/30" />

                    <div className="absolute top-5 left-5 w-14 h-14 rounded-2xl bg-white/90 text-cyan-600 flex items-center justify-center">
                      <Icon size={26} />
                    </div>
                  </div>

                  <div className="p-7">
                    <div className="flex items-center gap-2 text-cyan-600 font-semibold">
                      <CalendarDays size={16} />
                      {item.date}
                    </div>

                    <h3 className="mt-4 text-3xl font-black text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-slate-600 leading-7">
                      {item.desc}
                    </p>

                    <a
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 text-cyan-600 font-bold"
                    >
                      Enquire Now
                      <ArrowRight size={18} />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EVENT TIMELINE */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="containerx">
          <h2 className="text-center text-5xl font-black">
            Annual Calendar
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mt-14">
            {[
              ["April", "New Session Begins"],
              ["August", "Independence Day Celebration"],
              ["October", "Science Exhibition"],
              ["December", "Winter Carnival"],
              ["January", "Sports Meet"],
              ["March", "Annual Day & Farewell"],
            ].map((item, i) => (
              <motion.div
                key={item[0]}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[26px] bg-white/5 border border-white/10 p-7"
              >
                <div className="text-cyan-300 text-sm font-bold tracking-[3px] uppercase">
                  {item[0]}
                </div>

                <h3 className="mt-3 text-2xl font-black">
                  {item[1]}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24">
        <div className="containerx">
          <div className="text-center">
            <h2 className="text-5xl font-black text-slate-900">
              Event Gallery
            </h2>

            <p className="mt-5 text-slate-600">
              A glimpse of celebrations and achievements.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {gallery.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-[26px] overflow-hidden shadow-xl"
              >
                <img
                  src={img}
                  alt="gallery"
                  className="w-full h-72 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-cyan-50">
        <div className="containerx">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[34px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white px-8 py-16 text-center shadow-2xl"
          >
            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/15 flex items-center justify-center">
              <Camera size={28} />
            </div>

            <h2 className="mt-6 text-4xl md:text-6xl font-black">
              Join Our Next Event
            </h2>

            <p className="mt-5 text-white/85 max-w-2xl mx-auto text-lg">
              Become part of a vibrant school community
              full of learning and celebration.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Contact School
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}