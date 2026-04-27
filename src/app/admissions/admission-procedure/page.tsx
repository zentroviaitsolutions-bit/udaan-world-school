"use client";

import { motion } from "framer-motion";
import {
  FileText,
  UserCheck,
  BadgeCheck,
  CreditCard,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function AdmissionProcedurePage() {
  const steps = [
    {
      icon: FileText,
      title: "Enquiry & Registration",
      text: "Visit the campus or submit an online enquiry form to begin the admission process.",
    },
    {
      icon: UserCheck,
      title: "Form Submission",
      text: "Fill out the admission form and submit required student documents.",
    },
    {
      icon: BadgeCheck,
      title: "Interaction / Assessment",
      text: "Student interaction or basic academic assessment (if applicable).",
    },
    {
      icon: CreditCard,
      title: "Fee Submission",
      text: "Complete admission by depositing applicable fees after confirmation.",
    },
  ];

  const docs = [
    "Birth Certificate",
    "Aadhar Card Copy",
    "Previous School Report Card",
    "Transfer Certificate (if applicable)",
    "Passport Size Photographs",
    "Parent ID Proof",
  ];

  return (
    <>
      <main className="bg-white overflow-hidden">
        {/* HERO */}
        <section className="relative min-h-[72vh] flex items-center bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-900 text-white">
          <div className="absolute inset-0 opacity-10 bg-[url('/hero.jpg')] bg-cover bg-center" />

          <div className="containerx relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black"
            >
              Admission Procedure
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90">
              A smooth and transparent admission process
              designed for parents and students.
            </p>
          </div>
        </section>

        {/* STEPS */}
        <section className="py-24">
          <div className="containerx">
            <div className="text-center">
              <h2 className="text-5xl font-black text-slate-900">
                Simple 4 Step Process
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-14">
              {steps.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="rounded-[30px] bg-white shadow-2xl border border-slate-100 p-8"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-6 text-3xl font-black text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-slate-600 leading-8">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* REQUIRED DOCUMENTS */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="containerx">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-5xl font-black">
                  Required Documents
                </h2>

                <div className="mt-10 space-y-5">
                  {docs.map((doc, i) => (
                    <motion.div
                      key={doc}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      className="flex gap-3 items-center"
                    >
                      <CheckCircle2
                        className="text-cyan-400"
                        size={22}
                      />
                      <span className="text-lg">
                        {doc}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <img
                src="/hero.jpg"
                alt="Admission"
                className="rounded-[30px] shadow-2xl h-[420px] w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* AGE CRITERIA */}
        <section className="py-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16">
              <h2 className="text-5xl font-black text-slate-900">
                Age Criteria
              </h2>

              <div className="grid md:grid-cols-3 gap-6 mt-10">
                {[
                  ["Nursery", "3+ Years"],
                  ["LKG", "4+ Years"],
                  ["UKG", "5+ Years"],
                ].map((item) => (
                  <div
                    key={item[0]}
                    className="rounded-2xl bg-white shadow-lg p-6"
                  >
                    <h3 className="text-2xl font-black text-slate-900">
                      {item[0]}
                    </h3>
                    <p className="mt-2 text-cyan-700 font-semibold">
                      {item[1]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white px-8 py-16 text-center shadow-2xl">
              <h2 className="text-4xl md:text-6xl font-black">
                Start Admission Today
              </h2>

              <p className="mt-5 text-white/90 max-w-2xl mx-auto">
                Limited seats available. Secure your
                child’s bright future now.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Apply Now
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