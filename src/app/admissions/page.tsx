"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  FileText,
  BadgeCheck,
  IndianRupee,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function AdmissionsPage() {
  const cards = [
    {
      icon: FileText,
      title: "Admission Procedure",
      text: "Simple step-by-step admission process for parents.",
      link: "/admissions/procedure",
    },
    {
      icon: IndianRupee,
      title: "Fee Structure",
      text: "Transparent and affordable fee details.",
      link: "/admissions/fees",
    },
    {
      icon: BadgeCheck,
      title: "Scholarships",
      text: "Merit-based opportunities for deserving students.",
      link: "/admissions/scholarships",
    },
    {
      icon: MessageCircle,
      title: "Admission Enquiry",
      text: "Speak with our admission team today.",
      link: "/admissions/enquiry",
    },
  ];

  const steps = [
    "Submit Enquiry Form",
    "Campus Visit / Counseling",
    "Application Submission",
    "Assessment / Interaction",
    "Admission Confirmation",
  ];

  return (
    <>
      <main className="bg-white overflow-hidden">
        {/* HERO */}
        <section className="relative min-h-[78vh] flex items-center bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-900 text-white">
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
              Admissions Open
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              Join Udaan World School and give your child
              a future-ready education with values,
              confidence and excellence.
            </p>

            <a
              href="/admissions/enquiry"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold shadow-xl"
            >
              Apply Now
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* WHY JOIN */}
        <section className="py-24">
          <div className="containerx grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
                Why Choose Us
              </span>

              <h2 className="mt-4 text-5xl font-black text-slate-900">
                Build Strong Foundations
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                We nurture every child with modern
                academics, discipline, sports, creativity
                and a caring environment.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Experienced Faculty",
                  "Smart Classrooms",
                  "Sports & Activities",
                  "Safe Campus Environment",
                  "Holistic Development",
                ].map((item) => (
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
              alt="Admissions"
              className="rounded-[30px] shadow-2xl h-[460px] w-full object-cover"
            />
          </div>
        </section>

        {/* QUICK LINKS */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black">
                Admission Resources
              </h2>

              <p className="mt-5 text-white/75 max-w-2xl mx-auto">
                Everything you need to begin the admission
                journey.
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">
              {cards.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.title}
                    href={item.link}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -10 }}
                    className="rounded-[30px] bg-white/5 border border-white/10 p-8 backdrop-blur-xl block"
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

        {/* PROCESS */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16">
              <h2 className="text-5xl font-black text-slate-900 text-center">
                Admission Process
              </h2>

              <div className="grid md:grid-cols-5 gap-5 mt-12">
                {steps.map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="rounded-2xl bg-white p-6 shadow-lg text-center"
                  >
                    <div className="text-cyan-600 text-3xl font-black">
                      0{i + 1}
                    </div>

                    <p className="mt-3 font-semibold text-slate-800">
                      {step}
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
            <div className="rounded-[34px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white px-8 py-16 text-center shadow-2xl">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/15 flex items-center justify-center">
                <GraduationCap size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black">
                Limited Seats Available
              </h2>

              <p className="mt-5 text-white/90 max-w-2xl mx-auto">
                Secure your child’s place today and begin
                a bright educational journey.
              </p>

              <a
                href="/admissions/enquiry"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Apply For Admission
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