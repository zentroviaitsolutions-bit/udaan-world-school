"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Brain,
  MonitorSmartphone,
  PenTool,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function CurriculumPage() {
  const stages = [
    {
      title: "Pre Primary",
      classes: "Nursery • LKG • UKG",
      text: "Play-based learning focused on language, numbers, creativity and confidence.",
    },
    {
      title: "Primary Wing",
      classes: "Class I - V",
      text: "Strong fundamentals in English, Maths, EVS, Computer and co-curricular growth.",
    },
    {
      title: "Middle Wing",
      classes: "Class VI - VIII",
      text: "Concept clarity, practical learning, discipline and analytical thinking.",
    },
    {
      title: "Senior Wing",
      classes: "Class IX - XII",
      text: "Board preparation, career focus, advanced academics and leadership skills.",
    },
  ];

  const strengths = [
    "NCERT / Board aligned syllabus",
    "Concept based teaching",
    "Regular tests & assessments",
    "Activity based learning",
    "Smart classroom integration",
    "Personal attention to students",
  ];

  const subjects = [
    "English",
    "Hindi",
    "Mathematics",
    "Science",
    "Social Science",
    "Computer Science",
    "General Knowledge",
    "Art & Craft",
    "Physical Education",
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
              Curriculum
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              A balanced curriculum that blends academics,
              creativity, discipline and future skills.
            </p>

            <a
              href="/admissions/enquiry"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Enquire Now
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
                Academic Vision
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Learning Beyond Books
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Our curriculum focuses on concept clarity,
                communication, confidence, discipline and
                problem solving from early years to senior grades.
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
              alt="Curriculum"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* SCHOOL STAGES */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Academic Stages
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-14">
              {stages.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="rounded-[30px] bg-white/5 border border-white/10 p-8"
                >
                  <h3 className="text-3xl font-black">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-cyan-300 font-bold">
                    {item.classes}
                  </p>

                  <p className="mt-4 text-white/70 leading-8">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SUBJECTS */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16">
              <h2 className="text-5xl font-black text-slate-900 text-center">
                Core Subjects
              </h2>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
                {subjects.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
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

        {/* METHODS */}
        <section className="pb-24">
          <div className="containerx grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {[
              {
                icon: Brain,
                title: "Critical Thinking",
              },
              {
                icon: MonitorSmartphone,
                title: "Digital Learning",
              },
              {
                icon: PenTool,
                title: "Creative Skills",
              },
              {
                icon: Users,
                title: "Team Building",
              },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="rounded-[30px] border border-slate-200 shadow-xl p-8 bg-white"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-2xl font-black text-slate-900">
                    {item.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}