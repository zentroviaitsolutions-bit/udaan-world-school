"use client";

import { motion } from "framer-motion";
import {
  IndianRupee,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function FeeStructurePage() {
  const fees = [
    ["Admission Form", "₹600"],
    ["Admission Fee", "₹5000"],
    ["Annual Charges", "₹2600"],
    ["Exam Fee", "₹2000"],
    ["Nursery", "₹1300 / month"],
    ["LKG", "₹1400 / month"],
    ["UKG", "₹1450 / month"],
    ["Class I", "₹1550 / month"],
    ["Class II", "₹1650 / month"],
    ["Class III", "₹1700 / month"],
    ["Class IV", "₹1750 / month"],
    ["Class V", "₹1850 / month"],
    ["Class VI", "₹1900 / month"],
    ["Class VII", "₹1980 / month"],
    ["Class VIII", "₹2030 / month"],
    ["Class IX", "₹2500 / month"],
    ["Class X", "₹2500 / month"],
    ["XI Commerce", "₹3100 / month"],
    ["XI Science", "₹3300 / month"],
    ["XII Commerce", "₹3500 / month"],
    ["XII Science", "₹3700 / month"],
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
              Fee Structure
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90">
              Transparent and affordable fee plans for quality education.
            </p>
          </div>
        </section>

        {/* INTRO */}
        <section className="py-20">
          <div className="containerx grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-black text-slate-900">
                Affordable Excellence
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Udaan World School is committed to offering
                premium education at reasonable fees with
                complete transparency for parents.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "No hidden charges",
                  "Clear yearly structure",
                  "Value driven education",
                  "Quality campus & facilities",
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
              alt="Fees"
              className="rounded-[30px] shadow-2xl h-[420px] w-full object-cover"
            />
          </div>
        </section>

        {/* TABLE */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] overflow-hidden border border-slate-200 shadow-2xl">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-700 text-white px-8 py-5 text-2xl font-black">
                Current Fee Structure
              </div>

              <table className="w-full bg-white">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-5 text-left text-slate-900 font-bold">
                      Class / Charges
                    </th>
                    <th className="p-5 text-left text-slate-900 font-bold">
                      Amount
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {fees.map((item, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-cyan-50 transition"
                    >
                      <td className="p-5 text-slate-800 font-medium">
                        {item[0]}
                      </td>

                      <td className="p-5 text-slate-800">
                        {item[1]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* NOTE */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[30px] bg-slate-950 text-white p-10 md:p-14">
              <div className="flex gap-4 items-start">
                <ShieldCheck
                  className="text-cyan-400 mt-1"
                  size={28}
                />

                <div>
                  <h3 className="text-3xl font-black">
                    Important Note
                  </h3>

                  <p className="mt-4 text-white/75 leading-8 text-lg">
                    Fees may be revised by management from
                    time to time. Please contact the school
                    office for latest updates and transport
                    fee details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white px-8 py-16 text-center shadow-2xl">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/15 flex items-center justify-center">
                <IndianRupee size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black">
                Need Help With Fees?
              </h2>

              <p className="mt-5 text-white/90 max-w-2xl mx-auto">
                Contact our admission team for complete
                guidance and payment assistance.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
              >
                Contact Office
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