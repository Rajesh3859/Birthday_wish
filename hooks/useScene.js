import { useState } from "react";

export const SCENES = {
  SPLASH: 0,
  HERO: 1,
  SCENE1: 2,
  SCENE2: 3,
  SCENE3: 4,
  SCENE4: 5,
  FINAL: 6,
};

export default function useScene() {
  const [currentScene, setCurrentScene] = useState(SCENES.SPLASH);
  const [effects, setEffects] = useState({
    particles: true,
    fireworks: false,
    confetti: false,
    hearts: false,
  });

  const updateEffectsForScene = (scene) => {
    setEffects({
      particles: scene >= SCENES.HERO,
      fireworks: scene === SCENES.FINAL,
      confetti: scene === SCENES.FINAL || scene === SCENES.SCENE4,
      hearts: scene === SCENES.SCENE2 || scene === SCENES.SCENE3,
    });
  };

  const nextScene = () => {
    setCurrentScene((prev) => {
      const next = Math.min(prev + 1, SCENES.FINAL);
      updateEffectsForScene(next);
      return next;
    });
  };

  const prevScene = () => {
    setCurrentScene((prev) => {
      const next = Math.max(prev - 1, SCENES.SPLASH);
      updateEffectsForScene(next);
      return next;
    });
  };

  const goToScene = (scene) => {
    if (scene >= SCENES.SPLASH && scene <= SCENES.FINAL) {
      setCurrentScene(scene);
      updateEffectsForScene(scene);
    }
  };

  return {
    currentScene,
    nextScene,
    prevScene,
    goToScene,
    effects,
    setEffects,
  };
}
