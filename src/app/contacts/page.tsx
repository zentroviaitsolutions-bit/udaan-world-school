"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  Send,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function ContactPage() {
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
              Contact Us
            </motion.h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-8">
              We’re here to help. Reach out for admissions,
              campus visits, careers or general enquiries.
            </p>

            <a
              href="#contact-form"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold"
            >
              Send Message
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="py-24">
          <div className="containerx grid lg:grid-cols-2 gap-10">
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-[34px] bg-slate-950 text-white p-10"
            >
              <span className="text-cyan-400 font-bold tracking-[3px] uppercase">
                Get In Touch
              </span>

              <h2 className="mt-4 text-5xl font-black">
                Contact Information
              </h2>

              <p className="mt-5 text-white/70 leading-8">
                Our team is ready to assist parents and students.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex gap-4">
                  <Phone className="text-cyan-400 mt-1" />
                  <div>
                    <p className="font-bold">Call Us</p>
                    <p className="text-white/70">+91 8650105946</p>
                    <p className="text-white/70">+91 7351171361</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="text-cyan-400 mt-1" />
                  <div>
                    <p className="font-bold">Email</p>
                    <p className="text-white/70">
                      udaanworldschool@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="text-cyan-400 mt-1" />
                  <div>
                    <p className="font-bold">Address</p>
                    <p className="text-white/70">
                      Tewari's Richolla Farm, Baheri,
                      Bareilly, Uttar Pradesh - 243201
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock3 className="text-cyan-400 mt-1" />
                  <div>
                    <p className="font-bold">Office Hours</p>
                    <p className="text-white/70">
                      Mon - Sat : 8:00 AM to 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT FORM */}
            <motion.div
              id="contact-form"
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-[34px] bg-white border border-slate-200 shadow-2xl p-10"
            >
              <h3 className="text-4xl font-black text-slate-900">
                Send A Message
              </h3>

              <p className="mt-4 text-slate-600">
                Fill the form and we will contact you soon.
              </p>

              <form className="mt-8 space-y-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full h-14 rounded-2xl border border-slate-200 px-5 outline-none"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full h-14 rounded-2xl border border-slate-200 px-5 outline-none"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full h-14 rounded-2xl border border-slate-200 px-5 outline-none"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full h-14 rounded-2xl border border-slate-200 px-5 outline-none"
                />

                <textarea
                  rows={5}
                  placeholder="Your Message"
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none"
                />

                <button
                  type="submit"
                  className="w-full h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white font-bold flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        </section>

        {/* MAP */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] overflow-hidden shadow-2xl">
              <iframe
                title="School Location"
                src="https://www.google.com/maps?q=Baheri%20Bareilly%20UP&output=embed"
                className="w-full h-[500px] border-0"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="containerx">
            <div className="rounded-[34px] bg-cyan-50 p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white flex items-center justify-center">
                <MessageCircle size={28} />
              </div>

              <h2 className="mt-6 text-4xl md:text-6xl font-black text-slate-900">
                Let’s Build Your Child’s Future
              </h2>

              <p className="mt-5 text-slate-600 max-w-2xl mx-auto leading-8">
                Connect with our team and start the admission journey today.
              </p>

              <a
                href="tel:+918650105946"
                className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-bold"
              >
                Call Now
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