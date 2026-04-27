"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight, Sparkles } from "lucide-react";

const gallery = [
  {
    title: "Classrooms",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Library",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Labs",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Sports",
    image:
      "https://images.unsplash.com/photo-1547347298-4074fc3086f0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Campus Life",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Canteen",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function MediaShowcase() {
  return (
    <section className="relative bg-black overflow-hidden">
      {/* VIDEO HERO */}
      <div className="relative h-[760px] overflow-hidden">
        {/* Dummy Background */}
        <motion.div
          animate={{ scale: [1.05, 1.1, 1.05] }}
          transition={{
            duration: 18,
            repeat: Infinity,
          }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1800&auto=format&fit=crop)",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/75" />

        {/* Glow Effects */}
        <motion.div
          animate={{ y: [0, -25, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 right-10 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl"
        />

        <motion.div
          animate={{ y: [0, 25, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl"
        />

        {/* Content */}
        <div className="containerx relative z-10 h-full flex flex-col justify-center items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="px-5 py-2 rounded-full bg-white/10 border border-white/10 text-cyan-300 font-semibold"
          >
            <Sparkles className="inline mr-2" size={16} />
            Student Stories
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-5xl md:text-7xl font-black text-white leading-tight"
          >
            Hear It Straight <br />
            From Our Stars
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-white/70 max-w-2xl"
          >
            Explore real student journeys, success stories
            and campus life moments.
          </motion.p>

          {/* Video Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-14 w-full max-w-6xl">
            {[1, 2, 3].map((item, i) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.12,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="group relative rounded-[26px] overflow-hidden border border-white/10 shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop"
                  alt="video"
                  className="w-full h-[220px] object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-black/45" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-2xl"
                  >
                    <Play
                      className="text-white fill-white ml-1"
                      size={30}
                    />
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <motion.a
              whileHover={{ y: -5, scale: 1.03 }}
              href="#"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl"
            >
              New Admission
            </motion.a>

            <motion.a
              whileHover={{ y: -5, scale: 1.03 }}
              href="#"
              className="px-8 py-4 rounded-full bg-white text-slate-900 font-bold flex items-center gap-3 shadow-xl"
            >
              Prospectus
              <ArrowRight size={18} />
            </motion.a>
          </div>
        </div>
      </div>

      {/* SHORT IMAGE GRID */}
      <div className="grid md:grid-cols-3">
        {gallery.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.02 }}
            className="group relative h-[180px] md:h-[210px] overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/45 group-hover:bg-black/25 transition" />

            <h3 className="absolute bottom-5 left-5 text-white text-2xl md:text-3xl font-black">
              {item.title}
            </h3>
          </motion.div>
        ))}
      </div>

      {/* PREMIUM TRANSITION TO NEXT SECTION */}
      <div className="relative h-40 bg-gradient-to-b from-black via-slate-950 to-slate-900 overflow-hidden">
        {/* Glow Left */}
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute left-20 top-10 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"
        />

        {/* Glow Right */}
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute right-20 bottom-0 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"
        />

        {/* Wave Divider */}
        <svg
          viewBox="0 0 1440 320"
          className="absolute bottom-0 w-full"
        >
          <path
            fill="#0f172a"
            d="M0,224L80,218.7C160,213,320,203,480,197.3C640,192,800,192,960,208C1120,224,1280,256,1360,272L1440,288L1440,320L0,320Z"
          />
        </svg>
      </div>
    </section>
  );
}