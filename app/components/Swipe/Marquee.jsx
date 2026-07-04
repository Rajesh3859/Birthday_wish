"use client";
import React from "react";

export default function Marquee({ text = "HAPPY BIRTHDAY ★ MAKE A WISH ★ CELEBRATE TODAY ★ ", speed = "80s", reverse = false }) {
  const repeatedText = Array(6).fill(text).join(" ");

  return (
    <div className="w-full overflow-hidden bg-black text-white border-y border-white/10 py-3.5 select-none flex relative z-10">
      <div 
        className={`whitespace-nowrap flex text-xs sm:text-sm font-black tracking-[0.25em] uppercase cursor-default ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } hover:[animation-play-state:paused]`}
        style={{ animationDuration: speed }}
      >
        <span className="px-4">{repeatedText}</span>
        <span className="px-4">{repeatedText}</span>
      </div>
    </div>
  );
}
