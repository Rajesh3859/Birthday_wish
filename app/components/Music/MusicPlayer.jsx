"use client";
import React, { useEffect, useState } from "react";
import { IoPlay, IoPause, IoVolumeMedium, IoVolumeMute } from "react-icons/io5";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // Poll briefly to sync play state with window.globalAudio
    const interval = setInterval(() => {
      if (typeof window !== "undefined" && window.globalAudio) {
        setIsPlaying(!window.globalAudio.paused);
        setIsMuted(window.globalAudio.muted);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const togglePlay = () => {
    if (typeof window === "undefined" || !window.globalAudio) return;
    if (window.globalAudio.paused) {
      window.globalAudio.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Play failed:", err));
    } else {
      window.globalAudio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (typeof window === "undefined" || !window.globalAudio) return;
    window.globalAudio.muted = !window.globalAudio.muted;
    setIsMuted(window.globalAudio.muted);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-full shadow-lg transition-transform duration-300 hover:scale-105">
      <button
        onClick={togglePlay}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-rose-500 hover:bg-rose-600 text-white shadow-md transition-colors"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <IoPause size={20} /> : <IoPlay size={20} className="ml-0.5" />}
      </button>

      <button
        onClick={toggleMute}
        className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? <IoVolumeMute size={18} /> : <IoVolumeMedium size={18} />}
      </button>
    </div>
  );
}
