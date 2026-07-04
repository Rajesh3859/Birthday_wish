"use client";
import React from "react";
import { motion } from "framer-motion";
import sfx from "../../../utils/soundEffects";

export default function Splash({ onEnter }) {
  const handleEnter = () => {
    sfx.playCameraShutter();
    onEnter();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 text-white p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center max-w-lg"
      >
        <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">
          Full-ah physics celebration playground!
        </span>
        <h1 className="mt-4 text-4xl sm:text-6xl font-black tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-rose-400 via-pink-500 to-indigo-400">
          SURPRISE, SUBASRI!
        </h1>
        <p className="mt-6 text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
          Rajesh unakaga oru sweet digital playground ready panniruken. Objects-ah drag pannu, scroll panni explore pannu, and full-ah enjoy pannu!
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEnter}
          className="mt-10 px-8 py-3.5 rounded-full bg-rose-500 text-white font-bold tracking-wider shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:bg-rose-600 transition-all cursor-pointer text-xs uppercase"
        >
          Ulla vaa!
        </motion.button>
      </motion.div>
    </div>
  );
}
