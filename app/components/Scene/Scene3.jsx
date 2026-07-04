"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import sfx from "../../../utils/soundEffects";

export default function Scene3() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleLetter = () => {
    sfx.playZoom();
    setIsOpen(!isOpen);
  };

  return (
    <div id="letter" className="relative w-full min-h-screen flex items-center justify-center py-20 px-6 sm:px-12 md:px-24">
      {/* Decorative vertical stacked indicator */}
      <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4 select-none">
        <span className="text-[10px] tracking-[0.3em] font-semibold text-zinc-500 uppercase rotate-90 origin-left">
          04 // LETTER
        </span>
        <div className="w-[1px] h-20 bg-zinc-500/20 mt-16" />
      </div>

      <div className="max-w-4xl w-full flex flex-col items-start text-left relative z-10">
        <span className="absolute -top-24 -left-12 text-[12rem] sm:text-[16rem] font-extrabold text-black/[0.02] select-none pointer-events-none">
          04
        </span>

        <span className="text-xs sm:text-sm font-bold tracking-[0.3em] text-rose-500 uppercase">
          Chapter Three
        </span>
        <h2 className="mt-6 text-5xl sm:text-7xl font-black tracking-tighter leading-none text-zinc-900">
          THE ENVELOPE.
        </h2>
        <p className="mt-8 text-sm text-zinc-500 font-light leading-relaxed max-w-xs">
          Keezha irukura envelope-ah click panni un letter-ah open pannu.
        </p>

        {/* Envelope */}
        <div className="mt-10 w-full flex justify-center">
          <div className="relative cursor-pointer max-w-md w-full" onClick={toggleLetter}>
            <motion.div
              animate={{ rotate: isOpen ? 0 : 2, scale: isOpen ? 1.02 : 1 }}
              className="p-8 bg-zinc-900 text-white rounded-2xl shadow-2xl border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-rose-500 to-transparent opacity-60" />

              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <span className="text-xs tracking-widest text-zinc-400 font-mono">FROM: RAJESH // TO: SUBASRI</span>
                <span className="text-xs tracking-widest text-rose-400 font-mono">{isOpen ? "OPENED" : "CLOSED"}</span>
              </div>

              <div className="mt-6 font-serif leading-relaxed text-zinc-300">
                <AnimatePresence mode="wait">
                  {!isOpen ? (
                    <motion.div
                      key="closed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-6 text-lg italic text-zinc-400"
                    >
                      ✉️ Open panni paaru...
                    </motion.div>
                  ) : (
                    <motion.div
                      key="open"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="text-sm sm:text-base space-y-4"
                    >
                      <p>
                        "Words vechu unna describe panna mudiyadhu, Subasri. Un kindness-um positivity-um elarkume unna romba pudika vekkum. Epome ipdiye super-ah iru!"
                      </p>
                      <p className="font-semibold text-rose-400 font-sans text-xs uppercase tracking-widest">
                        — Rajesh wishes unakku epome irukum!
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
