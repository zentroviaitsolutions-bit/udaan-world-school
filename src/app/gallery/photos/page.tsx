"use client";

import { motion } from "framer-motion";
import {
  Camera,
  ImagePlus,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function PhotoGalleryPage() {
  const images = [
    "/hero.jpg",
    "/director.jpg",
    "/principal.jpg",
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
              Photo Gallery
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              A glimpse of campus life, celebrations,
              classrooms and unforgettable memories.
            </p>
          </div>
        </section>

        {/* GALLERY GRID */}
        <section className="py-24">
          <div className="containerx">
            <div className="text-center">
              <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
                Captured Moments
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Explore Memories
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8 mt-14">
              {images.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -10 }}
                  className="rounded-[30px] overflow-hidden shadow-2xl group"
                >
                  <img
                    src={img}
                    alt="Gallery"
                    className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                  />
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
                <Camera size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black">
                Memories In Every Frame
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto leading-8">
                Every photo reflects learning, joy and growth
                at Udaan World School.
              </p>

              <a
                href="/gallery/videos"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Watch Videos
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* EXTRA BLOCK */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                <ImagePlus size={28} />
              </div>

              <h2 className="mt-6 text-4xl font-black text-slate-900">
                More Photos Coming Soon
              </h2>

              <p className="mt-5 text-slate-600 max-w-2xl mx-auto leading-8">
                We regularly update new moments, events and
                student achievements.
              </p>

              <div className="mt-8 inline-flex items-center gap-2 text-cyan-700 font-bold">
                <Sparkles size={18} />
                Stay Tuned
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}