"use client";

import { motion } from "framer-motion";
import {
  MonitorSmartphone,
  Wifi,
  PlayCircle,
  Brain,
  CheckCircle2,
  ArrowRight,
  Laptop,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function SmartClassesPage() {
  const features = [
    {
      icon: MonitorSmartphone,
      title: "Interactive Boards",
      text: "Modern digital boards for visual and engaging lessons.",
    },
    {
      icon: PlayCircle,
      title: "Audio Visual Learning",
      text: "Videos, animations and simulations for better understanding.",
    },
    {
      icon: Wifi,
      title: "Connected Classrooms",
      text: "Technology-enabled learning environment for every student.",
    },
    {
      icon: Brain,
      title: "Better Retention",
      text: "Students understand faster through visual teaching methods.",
    },
  ];

  const benefits = [
    "Improves concentration",
    "Makes concepts easier",
    "Encourages participation",
    "Modern learning environment",
    "Faster understanding",
    "Future-ready students",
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
              Smart Classes
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Digital classrooms designed to make learning
              interactive, effective and exciting.
            </p>

            <a
              href="/admissions/enquiry"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Book Campus Visit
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
                Modern Education
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Technology Meets Teaching
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Our smart classrooms transform traditional
                lectures into visual, engaging and concept-based
                experiences that students enjoy.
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
              alt="Smart Classes"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Smart Learning Features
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

        {/* DIGITAL EXPERIENCE */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-5xl font-black text-slate-900">
                  Future Ready Students
                </h2>

                <p className="mt-6 text-lg text-slate-600 leading-8">
                  We prepare students to confidently use
                  technology, think critically and adapt to
                  modern academic environments.
                </p>

                <a
                  href="/academics"
                  className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-bold"
                >
                  Explore Academics
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="rounded-[30px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white p-12 shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center">
                  <Laptop size={28} />
                </div>

                <h3 className="mt-6 text-4xl font-black">
                  Digital Edge
                </h3>

                <p className="mt-5 text-white/85 leading-8">
                  Better visuals, stronger memory, higher
                  engagement and improved outcomes.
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