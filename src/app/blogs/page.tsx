"use client";

import { motion } from "framer-motion";
import {
  Newspaper,
  BookOpen,
  CalendarDays,
  ArrowRight,
  Sparkles,
  UserRound,
} from "lucide-react";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function BlogsPage() {
  const blogs = [
    {
      title: "How To Choose The Right School For Your Child",
      date: "April 2026",
      author: "Admin",
      image: "/hero.jpg",
    },
    {
      title: "Benefits Of Smart Class Learning",
      date: "April 2026",
      author: "Academic Team",
      image: "/director.jpg",
    },
    {
      title: "Why Sports Matter In Student Growth",
      date: "March 2026",
      author: "Sports Dept.",
      image: "/principal.jpg",
    },
    {
      title: "Healthy Study Habits For Students",
      date: "March 2026",
      author: "Faculty Team",
      image: "/hero.jpg",
    },
    {
      title: "Importance Of Reading Books Daily",
      date: "February 2026",
      author: "Library Team",
      image: "/director.jpg",
    },
    {
      title: "Preparing Students For Future Careers",
      date: "February 2026",
      author: "Counsellor",
      image: "/principal.jpg",
    },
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
              Blogs & News
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Insights, educational tips, school updates and
              inspiring stories from Udaan World School.
            </p>

            <a
              href="#posts"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Read Articles
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* BLOG GRID */}
        <section id="posts" className="py-24">
          <div className="containerx">
            <div className="text-center">
              <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
                Latest Posts
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Learn & Stay Updated
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8 mt-14">
              {blogs.map((item, i) => (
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
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        {item.date}
                      </span>

                      <span className="flex items-center gap-2">
                        <UserRound size={15} />
                        {item.author}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-black text-slate-900 leading-snug">
                      {item.title}
                    </h3>

                    <a
                      href="#"
                      className="mt-6 inline-flex items-center gap-2 text-cyan-700 font-bold"
                    >
                      Read More
                      <ArrowRight size={16} />
                    </a>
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
                <Newspaper size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black">
                Stay Connected With Us
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto leading-8">
                Discover new updates, achievements and
                educational guidance regularly.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Contact Us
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
                <BookOpen size={28} />
              </div>

              <h2 className="mt-6 text-4xl font-black text-slate-900">
                Knowledge Never Stops
              </h2>

              <p className="mt-5 text-slate-600 max-w-2xl mx-auto leading-8">
                We share valuable content for students,
                parents and future learners.
              </p>

              <div className="mt-8 inline-flex items-center gap-2 text-cyan-700 font-bold">
                <Sparkles size={18} />
                More Articles Coming Soon
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}