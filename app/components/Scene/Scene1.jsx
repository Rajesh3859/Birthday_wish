"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import sfx from "../../../utils/soundEffects";
import useSwipe from "../../../hooks/useSwipe";

export default function Scene1({ onNext, onPrev }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [dismissedCards, setDismissedCards] = useState([false, false, false]);

  const galleryItems = [
    { src: "/images/1.webp", quote: "“Life is better with friends like you.”" },
    { src: "/images/3.webp", quote: "“Making memories that last forever.”" },
    { src: "/images/5.webp", quote: "“Cheers to more laughter & fun!”" },
  ];

  const swipeLeft = () => {
    if (currentIdx < 2) {
      sfx.playPop();
      setDismissedCards((prev) => {
        const next = [...prev];
        next[currentIdx] = true;
        return next;
      });
      setCurrentIdx(currentIdx + 1);
    } else {
      sfx.playZoom();
      onNext?.();
    }
  };

  const swipeRight = () => {
    if (currentIdx > 0) {
      sfx.playPop();
      setDismissedCards((prev) => {
        const next = [...prev];
        next[currentIdx - 1] = false;
        return next;
      });
      setCurrentIdx(currentIdx - 1);
    } else {
      sfx.playZoom();
      onPrev?.();
    }
  };

  useSwipe({
    onSwipeLeft: swipeLeft,
    onSwipeRight: swipeRight,
  });

  return (
    <div id="memories" className="w-full min-h-screen flex items-center justify-center pt-24 pb-8 px-6 sm:px-12 md:py-24">
      {/* Decorative vertical stacked indicator */}
      <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4 select-none">
        <span className="text-[10px] tracking-[0.3em] font-semibold text-zinc-500 uppercase rotate-90 origin-left">
          02 // NAMA MEMORIES
        </span>
        <div className="w-[1px] h-20 bg-zinc-500/20 mt-16" />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12 items-center relative z-10">
        <span className="absolute -top-24 -left-12 text-[12rem] sm:text-[16rem] font-extrabold text-black/[0.02] select-none pointer-events-none">
          02
        </span>

        {/* Left narrative */}
        <div className="flex flex-col items-start text-left md:col-span-5">
          <span className="text-xs sm:text-sm font-bold tracking-[0.3em] text-rose-500 uppercase">
            Chapter One
          </span>
          <h2 className="mt-2 md:mt-6 text-4xl sm:text-7xl font-black tracking-tighter leading-none text-zinc-900">
            NAMA GALLERY.
          </h2>
          <p className="mt-2 md:mt-6 text-xs sm:text-sm text-zinc-500 font-light leading-relaxed max-w-xs animate-pulse">
            Swipe left to cycle through pictures ({currentIdx + 1}/3).
          </p>
        </div>

        {/* Right overlapping gallery stack */}
        <div className="relative flex justify-center items-center h-[280px] sm:h-[350px] md:h-[420px] w-full md:col-span-7 mt-4 md:mt-0">
          {galleryItems.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            const isDismissed = dismissedCards[idx];
            const isTopCard = idx === currentIdx;
            const depth = idx - currentIdx;

            return (
              <motion.div
                key={idx}
                onMouseEnter={() => isTopCard && setHoveredIdx(idx)}
                onMouseLeave={() => isTopCard && setHoveredIdx(null)}
                onTouchStart={() => isTopCard && setHoveredIdx(idx)}
                onPointerDown={() => isTopCard && sfx.playCameraShutter()}
                animate={{
                  x: isDismissed ? -400 : 0,
                  opacity: isDismissed ? 0 : 1,
                  scale: isDismissed ? 0.9 : isTopCard ? (isHovered ? 1.06 : 1.0) : 1 - depth * 0.05,
                  rotate: isDismissed
                    ? -25
                    : isTopCard
                    ? (isHovered ? 0 : idx === 0 ? 3 : idx === 1 ? -3 : 2)
                    : (idx % 2 === 0 ? 4 : -4),
                  y: isDismissed ? 0 : isTopCard ? (isHovered ? -15 : 0) : depth * 12,
                  zIndex: isDismissed ? 0 : 30 - idx,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="absolute p-3 pb-6 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-black/5 cursor-pointer max-w-[200px] sm:max-w-[240px] md:max-w-[280px] w-[60%] sm:w-[75%] flex flex-col select-none"
                style={{
                  transformOrigin: "center center",
                }}
              >
                {/* Visual wrapper */}
                <div className="w-full aspect-[1/1] md:aspect-[4/5] bg-zinc-150 rounded-lg overflow-hidden relative">
                  <img
                    src={item.src}
                    alt={`Memory ${idx}`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                </div>

                {/* Hand-written quote block underneath */}
                <div className="mt-3 text-center">
                  <p className="font-serif text-[10px] md:text-xs font-semibold italic text-zinc-500 tracking-wide">
                    {item.quote}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
