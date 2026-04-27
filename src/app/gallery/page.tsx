"use client";

import { motion } from "framer-motion";
import {
  Images,
  Camera,
  Video,
  CalendarDays,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function GalleryPage() {
  const cards = [
    {
      icon: Camera,
      title: "Photo Gallery",
      text: "Campus life, classrooms, celebrations and memorable moments.",
      link: "/gallery/photos",
    },
    {
      icon: Video,
      title: "Video Gallery",
      text: "School highlights, events and activity showcases.",
      link: "/gallery/videos",
    },
    {
      icon: CalendarDays,
      title: "Events Gallery",
      text: "Annual functions, sports day and special programs.",
      link: "/gallery/events",
    },
  ];

  const previews = [
    "/hero.jpg",
    "/director.jpg",
    "/principal.jpg",
    "/hero.jpg",
    "/director.jpg",
    "/principal.jpg",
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
              Gallery
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Explore vibrant moments, campus memories and
              celebrations from Udaan World School.
            </p>

            <a
              href="/gallery/photos"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              View Gallery
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* PREVIEW GRID */}
        <section className="py-24">
          <div className="containerx">
            <div className="text-center">
              <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
                Highlights
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Moments That Matter
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-14">
              {previews.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -10 }}
                  className="rounded-[30px] overflow-hidden shadow-2xl"
                >
                  <img
                    src={img}
                    alt="Gallery"
                    className="w-full h-72 object-cover hover:scale-110 transition duration-700"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY TYPES */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Explore Collections
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-14">
              {cards.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.title}
                    href={item.link}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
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
                <Sparkles size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black text-slate-900">
                Every Picture Tells A Story
              </h2>

              <p className="mt-5 text-slate-600 max-w-2xl mx-auto leading-8">
                Discover the joy, achievements and memories
                created across our school campus.
              </p>

              <a
                href="/admissions/enquiry"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-bold"
              >
                Join Our School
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