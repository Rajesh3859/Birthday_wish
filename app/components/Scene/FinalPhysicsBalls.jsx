"use client";
import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import sfx from "../../../utils/soundEffects";

const WISHES = [
  { text: "Happy Birthday", lang: "English", color: "#ec4899", size: 110 },
  { text: "Feliz Cumpleaños", lang: "Spanish", color: "#eab308", size: 120 },
  { text: "Joyeux Anniversaire", lang: "French", color: "#06b6d4", size: 130 },
  { text: "Alles Gute", lang: "German", color: "#f97316", size: 100 },
  { text: "Buon Compleanno", lang: "Italian", color: "#6366f1", size: 125 },
  { text: "Pirandhanaal Vaalthukkal", lang: "Tamil", color: "#f43f5e", size: 145 },
  { text: "Janmadin Mubarak", lang: "Urdu", color: "#10b981", size: 120 },
  { text: "Otanjoubi Omedetou", lang: "Japanese", color: "#64748b", size: 135 },
];

export default function FinalPhysicsBalls() {
  const containerRef = useRef(null);
  const engineRef = useRef(null);
  const bodiesRef = useRef([]);
  const [ballPositions, setBallPositions] = useState([]);
  const activeDragIdx = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const Engine = Matter.Engine;
    const World = Matter.World;
    const Bodies = Matter.Bodies;
    const Runner = Matter.Runner;

    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width || window.innerWidth;
    const height = rect.height || window.innerHeight;

    const engine = Engine.create({
      gravity: { y: 0.8 },
    });
    engineRef.current = engine;

    // Boundary walls relative to the container height
    const ground = Bodies.rectangle(width / 2, height + 20, width * 10, 40, { isStatic: true });
    const leftWall = Bodies.rectangle(-20, height / 2, 40, height * 10, { isStatic: true });
    const rightWall = Bodies.rectangle(width + 20, height / 2, 40, height * 10, { isStatic: true });

    const bodies = WISHES.map((w, index) => {
      const radius = w.size / 2;
      const x = Math.random() * (width - 150) + 75;
      const y = -100 - index * 80; // stagger fall
      const body = Bodies.circle(x, y, radius, {
        restitution: 0.6,
        friction: 0.2,
        frictionAir: 0.025,
      });
      return { body, data: w, radius };
    });

    bodiesRef.current = bodies;

    World.add(engine.world, [
      ground,
      leftWall,
      rightWall,
      ...bodies.map((b) => b.body),
    ]);

    const runner = Runner.create();
    Runner.run(runner, engine);

    setBallPositions(
      bodies.map((b) => ({
        x: b.body.position.x,
        y: b.body.position.y,
        angle: b.body.angle,
        data: b.data,
        radius: b.radius,
      }))
    );

    let animId;
    const updatePositions = () => {
      if (activeDragIdx.current !== null) {
        const activeBody = bodiesRef.current[activeDragIdx.current]?.body;
        if (activeBody) {
          const containerRect = containerRef.current.getBoundingClientRect();
          const relativeX = mousePos.current.x - containerRect.left;
          const relativeY = mousePos.current.y - containerRect.top;

          Matter.Body.setPosition(activeBody, {
            x: relativeX,
            y: relativeY,
          });
          Matter.Body.setVelocity(activeBody, { x: 0, y: 0 });
        }
      }

      setBallPositions(
        bodiesRef.current.map((b) => ({
          x: b.body.position.x,
          y: b.body.position.y,
          angle: b.body.angle,
          data: b.data,
          radius: b.radius,
        }))
      );
      animId = requestAnimationFrame(updatePositions);
    };
    updatePositions();

    const handleResize = () => {
      if (!containerRef.current) return;
      const r = containerRef.current.getBoundingClientRect();
      Matter.Body.setPosition(ground, { x: r.width / 2, y: r.height + 20 });
      Matter.Body.setPosition(rightWall, { x: r.width + 20, y: r.height / 2 });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      Runner.stop(runner);
      Engine.clear(engine);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handlePointerDown = (idx, e) => {
    e.preventDefault();
    activeDragIdx.current = idx;
    sfx.playPop();

    const handlePointerUp = () => {
      activeDragIdx.current = null;
      window.removeEventListener("pointerup", handlePointerUp);
    };
    window.addEventListener("pointerup", handlePointerUp);
  };

  const handlePointerMove = (e) => {
    mousePos.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-screen w-full"
      style={{ top: 0, bottom: 0 }}
    >
      {ballPositions.map((pos, idx) => {
        const size = pos.radius * 2;
        const left = pos.x - pos.radius;
        const top = pos.y - pos.radius;

        return (
          <div
            key={idx}
            onPointerDown={(e) => handlePointerDown(idx, e)}
            className="absolute pointer-events-auto cursor-grab active:cursor-grabbing select-none rounded-full flex flex-col items-center justify-center text-center shadow-lg leading-tight p-2 transform transition-transform"
            style={{
              width: size,
              height: size,
              left: left,
              top: top,
              transform: `rotate(${pos.angle}rad)`,
              backgroundColor: pos.data.color,
              touchAction: "none",
            }}
          >
            <span className="text-[9px] tracking-widest text-white/70 font-semibold uppercase block scale-75 select-none">
              {pos.data.lang}
            </span>
            <span className="text-xs sm:text-sm font-black text-white mt-1 block select-none">
              {pos.data.text}
            </span>
          </div>
        );
      })}
    </div>
  );
}
