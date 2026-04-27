"use client";

import { motion } from "framer-motion";
import {
  School,
  MapPin,
  Phone,
  Mail,
  Download,
  FileText,
} from "lucide-react";

import Footer from "@/components/footer/Footer";

export default function MandatoryDisclosurePage() {
  const documents = [
    "Recognition Certificate",
    "NOC Certificate",
    "Building Safety Certificate",
    "Fire Safety Certificate",
    "Water & Sanitation Certificate",
    "Trust Registration Certificate",
    "Affiliation Documents",
    "Staff Details",
    "Academic Calendar",
    "Transfer Certificate Format",
  ];

  const fees = [
    ["Form Fees", "₹600"],
    ["Admission Fee", "₹5000"],
    ["Annual Charges", "₹2600"],
    ["Exam Fee", "₹2000"],
    ["Nursery", "₹1300"],
    ["LKG", "₹1400"],
    ["UKG", "₹1450"],
    ["Class I", "₹1550"],
    ["Class II", "₹1650"],
    ["Class III", "₹1700"],
    ["Class IV", "₹1750"],
    ["Class V", "₹1850"],
    ["Class VI", "₹1900"],
    ["Class VII", "₹1980"],
    ["Class VIII", "₹2030"],
    ["Class IX", "₹2500"],
    ["Class X", "₹2500"],
    ["XI Commerce", "₹3100"],
    ["XI Science", "₹3300"],
    ["XII Commerce", "₹3500"],
    ["XII Science", "₹3700"],
  ];

  return (
    <>
      <main className="bg-[#f8fafc] min-h-screen text-slate-900">
        {/* HERO */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-900 text-white">
          <div
            className="absolute inset-0 opacity-15 bg-cover bg-center"
            style={{ backgroundImage: "url('/hero.jpg')" }}
          />

          <div className="containerx relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black"
            >
              Mandatory Public Disclosure
            </motion.h1>

            <p className="mt-5 max-w-3xl mx-auto text-white/90 text-lg">
              Official school records, certificates, fee structure,
              admission process and public information.
            </p>
          </div>
        </section>

        {/* GENERAL INFO */}
        <section className="py-16">
          <div className="containerx">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white text-slate-900">
              <div className="bg-blue-700 text-white px-6 py-4 font-bold text-xl">
                A : GENERAL INFORMATION
              </div>

              <div className="grid lg:grid-cols-2 gap-8 p-8">
                <div className="space-y-5 text-lg">
                  <div className="flex gap-3">
                    <School className="text-blue-700 mt-1" size={20} />
                    <span>Udaan World School</span>
                  </div>

                  <div className="flex gap-3">
                    <MapPin className="text-blue-700 mt-1" size={20} />
                    <span>
                      Tewari's Richolla Farm, Baheri,
                      Bareilly, Uttar Pradesh - 243201
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="text-blue-700 mt-1" size={20} />
                    <span>
                      +91 8650105946, +91 7351171361
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Mail className="text-blue-700 mt-1" size={20} />
                    <span>
                      udaanworldschool@gmail.com
                    </span>
                  </div>

                  <p>
                    <strong>Principal:</strong> Mr. Balwant Singh
                  </p>

                  <p>
                    <strong>Director:</strong> Mrs. Naina Tewari
                  </p>
                </div>

                <img
                  src="/hero.jpg"
                  alt="School"
                  className="w-full h-80 rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* DOCUMENTS */}
        <section className="pb-16">
          <div className="containerx">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white text-slate-900">
              <div className="bg-blue-700 text-white px-6 py-4 font-bold text-xl">
                B : DOCUMENTS AND INFORMATION
              </div>

              <table className="w-full">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-4 text-left text-slate-900 font-bold">
                      S.No
                    </th>
                    <th className="p-4 text-left text-slate-900 font-bold">
                      Document Name
                    </th>
                    <th className="p-4 text-left text-slate-900 font-bold">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {documents.map((doc, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-blue-50 text-slate-800"
                    >
                      <td className="p-4">{i + 1}</td>

                      <td className="p-4 font-medium">
                        {doc}
                      </td>

                      <td className="p-4">
                        <a
                          href="#"
                          className="inline-flex items-center gap-2 text-blue-700 font-semibold"
                        >
                          <Download size={16} />
                          View / Download
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FEE STRUCTURE */}
        <section className="pb-16">
          <div className="containerx">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white text-slate-900">
              <div className="bg-blue-700 text-white px-6 py-4 font-bold text-xl">
                C : FEE STRUCTURE
              </div>

              <table className="w-full">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-4 text-left font-bold">
                      Class / Charges
                    </th>
                    <th className="p-4 text-left font-bold">
                      Amount
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {fees.map((fee, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-cyan-50 text-slate-800"
                    >
                      <td className="p-4 font-medium">
                        {fee[0]}
                      </td>
                      <td className="p-4">{fee[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ADMISSION PROCESS */}
        <section className="pb-20">
          <div className="containerx">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white text-slate-900">
              <div className="bg-blue-700 text-white px-6 py-4 font-bold text-xl">
                D : ADMISSION PROCESS
              </div>

              <div className="p-8 space-y-5 text-lg text-slate-800">
                <p>1. Enquiry & Registration</p>
                <p>2. Application Form Submission</p>
                <p>3. Interaction / Assessment</p>
                <p>4. Confirmation of Admission</p>
                <p>5. Document Verification</p>
              </div>
            </div>
          </div>
        </section>

        {/* AGE CRITERIA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white text-slate-900">
              <div className="bg-blue-700 text-white px-6 py-4 font-bold text-xl">
                E : AGE CRITERIA
              </div>

              <div className="p-8 text-lg space-y-4">
                <p>Nursery – 3+ Years</p>
                <p>LKG – 4+ Years</p>
                <p>UKG – 5+ Years</p>
                <p>
                  Admission is granted according to class
                  eligibility.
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