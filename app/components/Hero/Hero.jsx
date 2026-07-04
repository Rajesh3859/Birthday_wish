"use client";
import React from "react";
import { motion } from "framer-motion";
import Marquee from "../Swipe/Marquee";

export default function Hero({ onNext }) {
  return (
    <div id="hero" className="w-full min-h-screen flex flex-col justify-between py-24 px-6 md:px-24">
      {/* Decorative vertical stacked indicator on the left */}
      <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4 select-none">
        <span className="text-[10px] tracking-[0.3em] font-semibold text-zinc-500 uppercase rotate-90 origin-left">
          01 // STARTING
        </span>
        <div className="w-[1px] h-20 bg-zinc-500/20 mt-16" />
      </div>

      {/* Rotating Star/Logo Badge on Top-Right */}
      <div className="absolute right-6 sm:right-16 top-16 z-10 w-24 h-24 sm:w-32 sm:h-32 select-none animate-spin-slow">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-rose-500">
          <path d="M50 0 L63 35 L100 35 L70 57 L81 95 L50 75 L19 95 L30 57 L0 35 L37 35 Z" />
        </svg>
      </div>

      <div className="flex-1 flex items-center max-w-5xl w-full mx-auto relative z-10">
        <div className="flex flex-col items-start text-left max-w-md">
          <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">
            Special Day, Subasri
          </span>
          <h2 className="mt-4 text-5xl sm:text-7xl font-black tracking-tighter leading-none text-zinc-900">
            SWIPE LEFT
          </h2>
          <p className="mt-6 text-sm text-zinc-600 font-light leading-relaxed">
            Rajesh unakaga a 3D digital playground design panniruken! Swipe panni explore pannu, full-ah jolly-ah iru!
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="mt-8 px-6 py-2.5 rounded-full bg-zinc-900 text-white font-bold tracking-widest hover:bg-rose-500 shadow-lg text-xs uppercase cursor-pointer"
          >
            Explore →
          </motion.button>
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto">
        <Marquee text="HAPPY BIRTHDAY SUBASRI LAKSHMI ★ WISH MAKE PANNU ★ CAKE SAPDU ★ CELEBRATE PANNU ★ " speed="80s" />
      </div>
    </div>
  );
}
