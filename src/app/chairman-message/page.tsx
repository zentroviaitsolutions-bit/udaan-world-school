"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Quote,
  ArrowRight,
  ShieldCheck,
  Trophy,
  Lightbulb,
} from "lucide-react";

export default function ChairmanMessagePage() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Strong Values",
      text: "Education that builds ethics, respect and responsibility.",
    },
    {
      icon: Trophy,
      title: "High Standards",
      text: "A culture of excellence in academics and life skills.",
    },
    {
      icon: Lightbulb,
      title: "Future Ready",
      text: "Innovation-driven learning for tomorrow’s leaders.",
    },
  ];

  return (
    <main className="bg-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[68vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1800&auto=format&fit=crop)",
          }}
        />

        <div className="absolute inset-0 bg-slate-950/78" />

        <motion.div
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute top-10 right-10 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl"
        />

        <div className="containerx relative z-10 text-center text-white">
          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 text-cyan-300 font-semibold"
          >
            <Sparkles size={16} />
            Chairman's Desk
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 55 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-5xl md:text-7xl font-black"
          >
            Message From The <br />
            Chairman
          </motion.h1>

          <p className="mt-6 text-lg text-white/75 max-w-3xl mx-auto leading-8">
            Guiding the institution with vision, integrity
            and commitment to educational excellence.
          </p>
        </div>
      </section>

      {/* MESSAGE */}
      <section className="py-24">
        <div className="containerx grid lg:grid-cols-2 gap-14 items-center">
          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop"
              alt="Chairman"
              className="w-full h-[580px] object-cover rounded-[32px] shadow-2xl"
            />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -bottom-8 -right-8 w-36 h-36 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-2xl"
            >
              <Quote size={50} />
            </motion.div>
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-cyan-600 font-bold tracking-[3px] uppercase">
              Chairman's Message
            </span>

            <h2 className="mt-4 text-5xl font-black text-slate-900 leading-tight">
              Education With Vision & Responsibility
            </h2>

            <p className="mt-6 text-lg text-slate-600 leading-8">
              At Udaan World School, we believe education
              is the foundation of a progressive society.
              Our aim is to create learners who are
              knowledgeable, compassionate and courageous.
            </p>

            <p className="mt-5 text-lg text-slate-600 leading-8">
              We continuously invest in modern learning
              environments, experienced educators and
              holistic development programs so every child
              receives the best opportunities.
            </p>

            <p className="mt-5 text-lg text-slate-600 leading-8">
              I warmly invite families to become a part of
              this journey toward excellence and values.
            </p>

            <div className="mt-8">
              <h4 className="text-2xl font-black text-slate-900">
                — Chairman Name
              </h4>
              <p className="text-cyan-600 font-semibold">
                Chairman, Udaan World School
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="containerx text-center">
          <h2 className="text-5xl font-black">
            Our Leadership Focus
          </h2>

          <p className="mt-5 text-white/70 max-w-2xl mx-auto">
            Core principles that shape our educational
            direction and long-term vision.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {pillars.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.12,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  className="rounded-[30px] bg-white/5 border border-white/10 p-10 backdrop-blur-xl"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-3xl font-black">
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

      {/* CTA */}
      <section className="py-24 bg-cyan-50">
        <div className="containerx">
          <motion.div
            initial={{ opacity: 0, y: 55 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[34px] bg-gradient-to-r from-cyan-500 to-blue-700 text-white px-8 py-16 text-center shadow-2xl"
          >
            <h2 className="text-4xl md:text-6xl font-black">
              Join Our Educational Journey
            </h2>

            <p className="mt-5 text-white/85 max-w-2xl mx-auto text-lg">
              Build your child’s future in an institution
              driven by leadership and excellence.
            </p>

            <a
              href="/admissions/enquiry"
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-900 font-bold shadow-xl"
            >
              Apply Now
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}