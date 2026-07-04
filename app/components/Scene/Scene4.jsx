"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import sfx from "../../../utils/soundEffects";

export default function Scene4() {
  const [giftsClaimed, setGiftsClaimed] = useState([false, false, false]);

  const claimGift = (idx) => {
    if (giftsClaimed[idx]) return;
    sfx.playPop();
    setGiftsClaimed((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  };

  const giftDetails = [
    { name: "Peace", icon: "🕊️", desc: "Life-la epome peaceful-ah, calm-ah iru, Subasri." },
    { name: "Joy", icon: "☀️", desc: "Life full-ah jolly-ah siri, Subasri." },
    { name: "Love", icon: "💖", desc: "Unna support panra nalla friends koodave irupanga." },
  ];

  return (
    <div id="gifts" className="relative w-full min-h-screen flex items-center justify-center py-20 px-6 sm:px-12 md:px-24">
      {/* Decorative vertical stacked indicator */}
      <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4 select-none">
        <span className="text-[10px] tracking-[0.3em] font-semibold text-zinc-500 uppercase rotate-90 origin-left">
          05 // GIFTS
        </span>
        <div className="w-[1px] h-20 bg-zinc-500/20 mt-16" />
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <span className="absolute -top-24 -left-12 text-[12rem] sm:text-[16rem] font-extrabold text-black/[0.02] select-none pointer-events-none">
          05
        </span>

        {/* Left Typography */}
        <div className="flex flex-col items-start text-left">
          <span className="text-xs sm:text-sm font-bold tracking-[0.3em] text-rose-500 uppercase">
            Chapter Four
          </span>
          <h2 className="mt-6 text-5xl sm:text-7xl font-black tracking-tighter leading-none text-zinc-900">
            GIFTS OPEN PANNU.
          </h2>
          <p className="mt-8 text-sm text-zinc-500 font-light leading-relaxed max-w-xs">
            Floating box-ah tap panni un surprises details open pannu.
          </p>
        </div>

        {/* Right Presents */}
        <div className="flex flex-col sm:flex-row md:flex-col gap-6 justify-center items-center w-full">
          {giftDetails.map((gift, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              onClick={() => claimGift(idx)}
              className="p-5 w-full max-w-xs rounded-2xl bg-white/20 border border-black/5 hover:border-rose-500/20 shadow-md cursor-pointer transition-all duration-300 flex items-center gap-4 select-none"
            >
              <motion.div
                animate={giftsClaimed[idx] ? { rotate: [0, 10, -10, 0] } : { y: [0, -6, 0] }}
                transition={giftsClaimed[idx] ? { duration: 0.5 } : { repeat: Infinity, duration: 2, ease: "easeInOut", delay: idx * 0.3 }}
                className="text-4xl shrink-0"
              >
                {giftsClaimed[idx] ? gift.icon : "🎁"}
              </motion.div>
              <div>
                <h4 className="text-sm font-bold text-zinc-800 uppercase tracking-wider">
                  {giftsClaimed[idx] ? gift.name : `Gift Box`}
                </h4>
                <p className="mt-1 text-xs text-zinc-500 font-light leading-normal">
                  {giftsClaimed[idx] ? gift.desc : "Unwrap panna click pannu..."}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
