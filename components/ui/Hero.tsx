"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-yellow-400/10 blur-[120px] rounded-full top-20"></div>

      {/* Main Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-bold z-10 backdrop-blur-xl border border-yellow-400/30 shadow-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(250,204,21,0.25), rgba(255,255,255,0.05))",
        }}
      >
        AN
      </motion.div>

      {/* Subtitle */}
      <p className="mt-8 uppercase tracking-[8px] text-yellow-400 text-sm z-10">
        Data Science • ML • AI
      </p>

      {/* Name */}
      <h1 className="text-5xl md:text-6xl font-bold text-yellow-100 mt-6 z-10 leading-tight">
        Anuganti Nandhana
      </h1>

      {/* Degree */}
      <p className="mt-6 text-xl text-gray-300 font-semibold z-10">
        B.Tech — Computer Science & Engineering (Data Science)
      </p>

      {/* College */}
      <p className="mt-3 text-base text-gray-400 z-10">
        G. Narayanamma Institute of Technology • 2022–2026
      </p>

      {/* Buttons */}
      <div className="flex gap-5 mt-10 flex-wrap justify-center z-10">

        <Button
          variant="outline"
          className="rounded-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black bg-transparent"
        >
          Email Me
        </Button>

        <Button
          variant="outline"
          className="rounded-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black bg-transparent"
        >
          GitHub
        </Button>

        <Button
          variant="outline"
          className="rounded-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black bg-transparent"
        >
          LinkedIn
        </Button>

      </div>

    </section>
  );
}