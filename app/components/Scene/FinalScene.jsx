"use client";
import React from "react";
import { motion } from "framer-motion";
import sfx from "../../../utils/soundEffects";
import FinalPhysicsBalls from "./FinalPhysicsBalls";

export default function FinalScene({ onRestart }) {
  const handleRestart = () => {
    sfx.playCameraShutter();
    onRestart?.();
  };

  return (
    <div id="celebration" className="relative w-full min-h-screen flex items-center justify-center py-20 px-6 sm:px-12 md:px-24">
      {/* Decorative vertical stacked indicator */}
      <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4 select-none">
        <span className="text-[10px] tracking-[0.3em] font-semibold text-zinc-500 uppercase rotate-90 origin-left">
          06 // CELEBRATION
        </span>
        <div className="w-[1px] h-20 bg-zinc-500/20 mt-16" />
      </div>

      <div className="max-w-3xl w-full flex flex-col items-center text-center relative z-10">
        {/* Giant background watermark index */}
        <span className="absolute -top-24 text-[12rem] sm:text-[16rem] font-extrabold text-black/[0.02] select-none pointer-events-none">
          06
        </span>

        <span className="text-xs sm:text-sm font-bold tracking-[0.3em] text-rose-500 uppercase">
          Happy Birthday, Subasri!
        </span>
        <h2 className="mt-6 text-6xl sm:text-8xl font-black tracking-tighter leading-none text-zinc-900">
          Treat unda!
        </h2>
        <p className="mt-8 text-base sm:text-lg text-zinc-600 font-light leading-relaxed max-w-lg">
          Sky-la fireworks crack aagudhu, confetti track flying! Indha varusham geth-ah mass-ah iruka wishes, Subasri! Rajesh wishes unakku epome irukum. Thanks for exploring!
        </p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12"
        >
          <button
            onClick={handleRestart}
            className="group flex items-center gap-3 px-8 py-4 rounded-full bg-zinc-900 text-white font-bold tracking-widest hover:bg-rose-500 shadow-xl transition-all duration-300 cursor-pointer text-xs uppercase"
          >
            <span>Meendum modhala irundhu!</span>
            <span className="transition-transform duration-300 group-hover:-translate-y-1">↑</span>
          </button>
        </motion.div>
      </div>

      {/* Multilingual physics balls overlay at bottom */}
      <FinalPhysicsBalls />
    </div>
  );
}
