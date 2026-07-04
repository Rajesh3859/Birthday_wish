"use client";
import React, { useEffect } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

export default function SwipeEngine({ onNext, onPrev, hasPrev, hasNext }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight" && hasNext) {
        onNext();
      } else if (e.key === "ArrowLeft" && hasPrev) {
        onPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onNext, onPrev, hasPrev, hasNext]);

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-3">
      {hasPrev && (
        <button
          onClick={onPrev}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 shadow-lg transition-transform active:scale-95 cursor-pointer"
          aria-label="Previous page"
        >
          <IoChevronBack size={20} />
        </button>
      )}
      {hasNext && (
        <button
          onClick={onNext}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 shadow-lg transition-transform active:scale-95 cursor-pointer"
          aria-label="Next page"
        >
          <IoChevronForward size={20} />
        </button>
      )}
    </div>
  );
}
