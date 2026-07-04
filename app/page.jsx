"use client";
import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import sfx from "../utils/soundEffects";
import useSwipe from "../hooks/useSwipe";

// Layout Components
import Splash from "./components/Splash/Splash";
import Hero from "./components/Hero/Hero";
import Scene1 from "./components/Scene/Scene1";
import Scene2 from "./components/Scene/Scene2";
import Scene3 from "./components/Scene/Scene3";
import Scene4 from "./components/Scene/Scene4";
import FinalScene from "./components/Scene/FinalScene";

import ThreeScene from "./components/ThreeScene";

// Effects
import Particles from "./components/Effects/Particles";
import Fireworks from "./components/Effects/Fireworks";
import Confetti from "./components/Effects/Confetti";
import Hearts from "./components/Effects/Hearts";

// Music
import MusicPlayer from "./components/Music/MusicPlayer";

const SECTIONS = [
  { id: "hero", color: "#f4b8cd", name: "Intro", emoji: "🎂" },
  { id: "memories", color: "#fff460", name: "Memories", emoji: "📸" },
  { id: "wishes", color: "#9ef3f3", name: "Wishes", emoji: "❤️" },
  { id: "letter", color: "#ff6541", name: "Letter", emoji: "✉️" },
  { id: "gifts", color: "#ffffff", name: "Gifts", emoji: "🎁" },
  { id: "celebration", color: "#f4b8cd", name: "Party", emoji: "🥳" },
];

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [musicStarted, setMusicStarted] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeColor = SECTIONS.find((s) => s.id === activeSection)?.color || "#f4b8cd";

  const handleEnter = () => {
    if (typeof window !== "undefined") {
      try {
        const audio = new Audio("/music/music.mp3");
        audio.loop = true;
        audio.play().catch((err) => console.log("Direct play failed:", err));
        window.globalAudio = audio;
      } catch (err) {
        console.error("Audio init error:", err);
      }
    }
    setMusicStarted(true);
    setShowSplash(false);
  };

  const getSectionIndex = (id) => SECTIONS.findIndex((s) => s.id === id);

  const goToSectionIndex = (index) => {
    if (index >= 0 && index < SECTIONS.length) {
      sfx.playSwitch();
      setActiveSection(SECTIONS[index].id);
    }
  };

  const nextSection = () => {
    const currIdx = getSectionIndex(activeSection);
    goToSectionIndex(currIdx + 1);
  };

  const prevSection = () => {
    const currIdx = getSectionIndex(activeSection);
    goToSectionIndex(currIdx - 1);
  };

  // Bind horizontal swipes on mobile
  useSwipe({
    onSwipeLeft: () => {
      if (activeSection !== "memories" && activeSection !== "wishes") {
        nextSection();
      }
    },
    onSwipeRight: () => {
      if (activeSection !== "memories" && activeSection !== "wishes") {
        prevSection();
      }
    },
  });

  const renderSection = () => {
    switch (activeSection) {
      case "hero":
        return <Hero onNext={nextSection} />;
      case "memories":
        return <Scene1 onNext={nextSection} onPrev={prevSection} />;
      case "wishes":
        return <Scene2 onNext={nextSection} onPrev={prevSection} />;
      case "letter":
        return <Scene3 />;
      case "gifts":
        return <Scene4 />;
      case "celebration":
        return <FinalScene onRestart={() => goToSectionIndex(0)} />;
      default:
        return null;
    }
  };

  const showHearts = activeSection === "wishes" || activeSection === "letter";
  const showConfetti = activeSection === "celebration" || activeSection === "gifts";
  const showFireworks = activeSection === "celebration";

  return (
    <div 
      className="relative min-h-screen w-full transition-bg-color overflow-hidden select-none"
      style={{ backgroundColor: activeColor }}
    >
      <AnimatePresence>
        {showSplash && <Splash onEnter={handleEnter} />}
      </AnimatePresence>

      {!showSplash && (
        <>
          {/* Header Retro Floating Navbar */}
          <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40 bg-white/85 backdrop-blur-md border border-black/10 px-4 py-2 rounded-full shadow-lg flex items-center gap-1 sm:gap-3 select-none">
            {SECTIONS.map((sec, i) => (
              <button
                key={sec.id}
                onClick={() => goToSectionIndex(i)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase transition-all duration-300 cursor-pointer ${
                  activeSection === sec.id
                    ? "bg-rose-500 text-white shadow-md"
                    : "text-zinc-700 hover:bg-black/5 hover:text-black"
                }`}
              >
                <span>{sec.emoji}</span>
                <span className="hidden sm:inline">{sec.name}</span>
              </button>
            ))}
          </nav>

          {/* Interactive R3F 3D Scene Background */}
          {mounted && <ThreeScene activeSection={activeSection} />}

          {/* Background Visual Effects overlays */}
          <Particles />
          {showHearts && <Hearts />}
          {showConfetti && <Confetti />}
          {showFireworks && <Fireworks />}

          {/* Main Overlay Content */}
          <main className="relative z-20 w-full min-h-screen flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Swipe indicator hints for mobile navigation */}
          {activeSection !== "celebration" && (
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none text-[10px] tracking-widest text-zinc-500 uppercase select-none font-bold animate-pulse text-center">
              Swipe Left / Right to navigate
            </div>
          )}

          {/* Global Background Audio */}
          <MusicPlayer autoPlayTriggered={musicStarted} />
        </>
      )}
    </div>
  );
}
