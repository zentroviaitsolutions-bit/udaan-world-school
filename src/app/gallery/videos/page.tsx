"use client";

import { motion } from "framer-motion";
import {
  Video,
  PlayCircle,
  Sparkles,
  ArrowRight,
  Clapperboard,
} from "lucide-react";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function VideoGalleryPage() {
  const videos = [
    {
      title: "Campus Tour",
      thumb: "/hero.jpg",
    },
    {
      title: "Annual Function Highlights",
      thumb: "/director.jpg",
    },
    {
      title: "Sports Day Moments",
      thumb: "/principal.jpg",
    },
    {
      title: "Classroom Activities",
      thumb: "/hero.jpg",
    },
    {
      title: "Student Achievements",
      thumb: "/director.jpg",
    },
    {
      title: "School Celebration",
      thumb: "/principal.jpg",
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
              Video Gallery
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Watch campus life, events and exciting school
              moments through our video showcase.
            </p>
          </div>
        </section>

        {/* VIDEO GRID */}
        <section className="py-24">
          <div className="containerx">
            <div className="text-center">
              <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
                Watch Highlights
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Stories In Motion
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8 mt-14">
              {videos.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -10 }}
                  className="rounded-[30px] overflow-hidden shadow-2xl bg-white"
                >
                  <div className="relative group">
                    <img
                      src={item.thumb}
                      alt={item.title}
                      className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                    />

                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center">
                        <PlayCircle
                          size={36}
                          className="text-cyan-700"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-7">
                    <h3 className="text-2xl font-black text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-slate-600">
                      Video showcase from Udaan World School.
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-slate-950 text-white p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center">
                <Video size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black">
                Experience Our Campus
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto leading-8">
                See learning, celebrations and achievements
                come alive through our videos.
              </p>

              <a
                href="/gallery/events"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                View Events
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* EXTRA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                <Clapperboard size={28} />
              </div>

              <h2 className="mt-6 text-4xl font-black text-slate-900">
                More Videos Coming Soon
              </h2>

              <p className="mt-5 text-slate-600 max-w-2xl mx-auto leading-8">
                New events, classroom moments and success
                stories are added regularly.
              </p>

              <div className="mt-8 inline-flex items-center gap-2 text-cyan-700 font-bold">
                <Sparkles size={18} />
                Stay Updated
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}