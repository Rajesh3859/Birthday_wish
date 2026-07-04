"use client";
import React, { useEffect, useRef } from "react";

export default function Hearts() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const hearts = [];
    const maxHearts = 35;

    class Heart {
      constructor() {
        this.reset();
        this.y = Math.random() * height; // Start at random Y initially
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 50 + 10;
        this.size = Math.random() * 8 + 6;
        this.speedY = -Math.random() * 1.5 - 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.alpha = Math.random() * 0.4 + 0.3;
        this.angle = Math.random() * Math.PI * 2;
        this.angleSpeed = (Math.random() - 0.5) * 0.02;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.angle) * 0.2;
        this.angle += this.angleSpeed;

        if (this.y < -20) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.beginPath();
        // Draw standard heart path
        const size = this.size;
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
        ctx.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
        ctx.fillStyle = "rgba(244, 63, 94, 0.85)"; // Rose red
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < maxHearts; i++) {
      hearts.push(new Heart());
    }

    const handleResize = () => {
      if (canvas) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      hearts.forEach((heart) => {
        heart.update();
        heart.draw();
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
    />
  );
}
